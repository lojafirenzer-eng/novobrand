// vtxpag API v1 adapter (https://vtxpag.com/api/v1 — cobranças Pix e split).
// Server-only module: authenticates via X-Api-Key from FLUXA_API_KEY, creates Pix charges,
// resolves account product code when needed, checks status via GET /transactions/{id}?pix=1,
// and verifies HMAC-SHA256 webhook signatures with replay protection and delivery idempotency.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { VtxPagConfig, VtxPagSplitConfig } from "@/lib/payment-config";
import type { ChargeInput, PricedOrder } from "@/lib/vizzionpay";
import type { NormalizedPixStatus } from "@/lib/liberpay";

const digits = (s: string) => s.replace(/\D/g, "");

export type VtxPagPixBody = {
  product: string;
  amount_cents: number;
  customer: {
    name: string;
    email: string;
    phone: string;
    document?: string;
  };
  external_id: string;
  tracking?: Record<string, string>;
  splits?: VtxPagSplitConfig[];
};

export function vtxPagAuthHeaders(cfg: VtxPagConfig): Record<string, string> {
  return {
    "X-Api-Key": cfg.apiKey,
    Accept: "application/json",
  };
}

export function vtxPagTransactionUrl(cfg: VtxPagConfig, transactionId: string, includePix = true): string {
  const safeId = encodeURIComponent(transactionId.trim());
  return `${cfg.apiBaseUrl}/transactions/${safeId}${includePix ? "?pix=1" : ""}`;
}

// Cache the resolved product code for 10 minutes per API base + key fingerprint so we only call GET /products
// when VTXPAG_PRODUCT_CODE is not explicitly provided in environment variables.
let cachedProduct: { cacheKey: string; code: string; expiresAt: number } | null = null;

function extractProductCodeFromItem(item: unknown): string | null {
  if (!item || typeof item !== "object") return null;
  const r = item as Record<string, unknown>;
  // Skip explicitly inactive / archived / recurring-only entries when flags are present.
  if (r["active"] === false || r["archived"] === true || r["is_subscription"] === true) return null;
  const billingType = String(r["billing_type"] ?? r["type"] ?? "").toLowerCase();
  if (billingType === "subscription" || billingType === "recurring") return null;

  for (const field of ["code", "slug", "short_code", "product_code", "id"]) {
    const val = r[field];
    if (typeof val === "string" && /^[A-Za-z0-9_-]{2,80}$/.test(val.trim())) {
      return val.trim();
    }
  }
  const checkoutUrl = typeof r["checkout_url"] === "string" ? r["checkout_url"] : typeof r["url"] === "string" ? r["url"] : "";
  const match = checkoutUrl.match(/\/c\/([A-Za-z0-9_-]{2,80})/);
  if (match?.[1]) return match[1];
  return null;
}

export async function resolveVtxPagProductCode(
  cfg: VtxPagConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<string | null> {
  if (cfg.productCode) return cfg.productCode;

  const keyHash = createHmac("sha256", "vtxpag-product-cache").update(`${cfg.apiBaseUrl}:${cfg.apiKey}`).digest("hex").slice(0, 16);
  const now = Date.now();
  if (cachedProduct && cachedProduct.cacheKey === keyHash && cachedProduct.expiresAt > now) {
    return cachedProduct.code;
  }

  const res = await fetchImpl(`${cfg.apiBaseUrl}/products`, {
    method: "GET",
    headers: vtxPagAuthHeaders(cfg),
  });
  if (!res.ok) {
    const err = new Error(`vtxpag products ${res.status}`);
    (err as { status?: number }).status = res.status;
    throw err;
  }
  const raw: unknown = await res.json().catch(() => null);
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === "object" && Array.isArray((raw as Record<string, unknown>)["data"])
      ? ((raw as Record<string, unknown>)["data"] as unknown[])
      : raw && typeof raw === "object" && Array.isArray((raw as Record<string, unknown>)["products"])
        ? ((raw as Record<string, unknown>)["products"] as unknown[])
        : [];

  for (const entry of list) {
    const found = extractProductCodeFromItem(entry);
    if (found) {
      cachedProduct = { cacheKey: keyHash, code: found, expiresAt: now + 10 * 60_000 };
      return found;
    }
  }
  return null;
}

export function clearVtxPagProductCacheForTests(): void {
  cachedProduct = null;
}

export function vtxPagPixBody(
  order: PricedOrder,
  input: ChargeInput,
  code: string,
  productCode: string,
  splits?: VtxPagSplitConfig[],
): VtxPagPixBody {
  const { customer, tracking = {}, buyer } = input;
  // vtxpag docs: amount_cents between 100 (R$ 1,00) and 10000000 (R$ 100.000,00).
  const amountCents = Math.min(10_000_000, Math.max(100, Math.round(order.totals.total)));

  const rawPhone = digits(customer.phone || "");
  const normalizedPhone = rawPhone.length > 11 && rawPhone.startsWith("55") ? rawPhone.slice(2) : rawPhone;
  const doc = digits(customer.document || "");

  const trackingPayload: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
    const v = typeof tracking[key] === "string" ? tracking[key].trim().slice(0, 200) : "";
    if (v) trackingPayload[key] = v;
  }
  const clickId =
    (typeof tracking["click_id"] === "string" && tracking["click_id"].trim()) ||
    buyer?.twclid?.trim() ||
    (typeof tracking["twclid"] === "string" && tracking["twclid"].trim()) ||
    (typeof tracking["fbclid"] === "string" && tracking["fbclid"].trim()) ||
    (typeof tracking["gclid"] === "string" && tracking["gclid"].trim()) ||
    (typeof tracking["ttclid"] === "string" && tracking["ttclid"].trim()) ||
    "";
  if (clickId) {
    trackingPayload["click_id"] = clickId.slice(0, 200);
  }

  return {
    product: productCode.trim(),
    amount_cents: amountCents,
    customer: {
      name: customer.name.trim().slice(0, 120),
      email: customer.email.trim().slice(0, 160),
      phone: normalizedPhone.slice(0, 15),
      ...(doc.length >= 11 && doc.length <= 14 ? { document: doc } : {}),
    },
    external_id: code.trim().slice(0, 100),
    ...(Object.keys(trackingPayload).length > 0 ? { tracking: trackingPayload } : {}),
    ...(splits && splits.length > 0 ? { splits } : {}),
  };
}

export type ParsedVtxPagTransaction = {
  transactionId: string;
  pixCode: string;
  status: NormalizedPixStatus;
  expiresAt: string | null;
  totalCents: number | null;
};

export function mapVtxPagStatus(raw: unknown): NormalizedPixStatus {
  const s = String(raw ?? "").trim().toLowerCase();
  if (s === "paid" || s === "approved" || s === "completed") return "PAID";
  if (s === "canceled" || s === "cancelled" || s === "expired" || s === "refunded") return "CANCELLED";
  if (s === "failed" || s === "refused") return "FAILED";
  return "PENDING";
}

export function mapVtxPagWebhookEventToStatus(
  eventType: string,
  rawStatus?: unknown,
): NormalizedPixStatus | null {
  const ev = eventType.trim().toLowerCase();
  if (ev === "sale.paid") return "PAID";
  if (ev === "sale.refunded" || ev === "sale.canceled" || ev === "sale.cancelled") return "CANCELLED";
  if (ev === "sale.pending") return "PENDING";
  if (rawStatus !== undefined && rawStatus !== null && String(rawStatus).trim()) {
    return mapVtxPagStatus(rawStatus);
  }
  return null;
}

export function parseVtxPagTransactionResponse(raw: unknown): ParsedVtxPagTransaction | null {
  if (!raw || typeof raw !== "object") return null;
  const root = raw as Record<string, unknown>;
  const r =
    root["data"] && typeof root["data"] === "object" && typeof root["id"] !== "string"
      ? (root["data"] as Record<string, unknown>)
      : root;
  const id = typeof r["id"] === "string" ? r["id"].trim() : "";
  const pixObj = r["pix"] && typeof r["pix"] === "object" ? (r["pix"] as Record<string, unknown>) : null;
  const pixCode = typeof pixObj?.["code"] === "string" ? pixObj["code"].trim() : "";
  if (!id || !/^[A-Za-z0-9_-]{4,120}$/.test(id) || !pixCode) return null;

  const expiresAt = typeof pixObj?.["expires_at"] === "string" ? pixObj["expires_at"].trim() || null : null;
  const totalRaw = Number(r["total_cents"] ?? r["amount_cents"]);
  return {
    transactionId: id,
    pixCode,
    status: mapVtxPagStatus(r["status"]),
    expiresAt,
    totalCents: Number.isFinite(totalRaw) && totalRaw > 0 ? totalRaw : null,
  };
}

export function parseVtxPagStatusResponse(raw: unknown): NormalizedPixStatus {
  if (!raw || typeof raw !== "object") return "PENDING";
  const root = raw as Record<string, unknown>;
  const r =
    root["data"] && typeof root["data"] === "object" && typeof root["status"] !== "string"
      ? (root["data"] as Record<string, unknown>)
      : root;
  return mapVtxPagStatus(r["status"]);
}

/**
 * Verifies vtxpag webhook signature:
 *   Header `X-vtxpag-Signature`: `sha256=<hmac-sha256 hex>`
 *   Header `X-vtxpag-Timestamp`: `<unix seconds>` (or ISO/ms converted cleanly)
 *   Signed payload: `${timestamp}.${rawBody}`
 * Uses constant-time comparison and enforces a 300s replay-protection window.
 */
export function verifyVtxPagSignature(
  signatureHeader: string | null,
  timestampHeader: string | null,
  rawBody: string,
  secret: string,
  toleranceSec = 300,
  nowMs = Date.now(),
): boolean {
  if (!signatureHeader || !timestampHeader || !secret) return false;
  const tsRaw = timestampHeader.trim();
  const sigRaw = signatureHeader.trim();
  if (!tsRaw || !sigRaw.toLowerCase().startsWith("sha256=")) return false;

  const hex = sigRaw.slice("sha256=".length).trim();
  if (!/^[0-9a-f]{64}$/i.test(hex)) return false;

  const parsedNum = Number(tsRaw);
  let tsSec: number;
  if (Number.isFinite(parsedNum) && parsedNum > 0) {
    tsSec = parsedNum > 1e12 ? parsedNum / 1000 : parsedNum;
  } else {
    const parsedDate = Date.parse(tsRaw);
    if (!Number.isFinite(parsedDate)) return false;
    tsSec = parsedDate / 1000;
  }
  if (Math.abs(nowMs / 1000 - tsSec) > toleranceSec) return false;

  const expected = createHmac("sha256", secret).update(`${tsRaw}.${rawBody}`).digest();
  const given = Buffer.from(hex, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

// Bounded in-memory deduplication for X-vtxpag-Delivery headers.
const MAX_VTXPAG_DELIVERIES = 1000;
const processedVtxPagDeliveries = new Set<string>();

export function claimVtxPagDeliveryId(deliveryId: string | null): boolean {
  if (!deliveryId) return true;
  if (processedVtxPagDeliveries.has(deliveryId)) return false;
  if (processedVtxPagDeliveries.size >= MAX_VTXPAG_DELIVERIES) {
    const oldest = processedVtxPagDeliveries.values().next().value;
    if (oldest) processedVtxPagDeliveries.delete(oldest);
  }
  processedVtxPagDeliveries.add(deliveryId);
  return true;
}

export function clearVtxPagDeliveryCacheForTests(): void {
  processedVtxPagDeliveries.clear();
}

/**
 * Prevents out-of-order webhooks (e.g. a late `sale.pending`) from reverting a paid/final order.
 * Allows `sale.refunded` to move a `PAID` transaction to `CANCELLED`.
 */
export function shouldApplyVtxPagStatusTransition(
  current: NormalizedPixStatus | null,
  incoming: NormalizedPixStatus,
  eventType?: string,
): boolean {
  if (!current || current === "PENDING") return true;
  if (current === "PAID") {
    return eventType?.trim().toLowerCase() === "sale.refunded" && incoming === "CANCELLED";
  }
  if ((current === "CANCELLED" || current === "FAILED") && incoming === "PAID") {
    return true;
  }
  return false;
}
