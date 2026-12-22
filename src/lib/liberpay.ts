// LiberPay Pix v1 gateway adapter (official /payments/deposit request/response helpers,
// Bearer auth headers, webhook delivery deduplication, and server-side status store).
// Credentials are supplied exclusively from server-side payment-config.ts.

import { hmacSha256Hex, timingSafeEqualStrings } from "@/lib/recovery/edge-crypto";
import type { LiberPayConfig } from "@/lib/payment-config";
import { screenStatus, type ChargeInput, type PricedOrder } from "@/lib/vizzionpay";

const digits = (s: string) => s.replace(/\D/g, "");
const reais = (cents: number) => Math.round(cents) / 100;

export type LiberPayApiError = Error & {
  status?: number | undefined;
  code?: string | undefined;
  apiMessage?: string | undefined;
};

export function extractLiberPayErrorDetails(raw: unknown): { code: string; message: string } {
  if (!raw || typeof raw !== "object") return { code: "", message: "" };
  const r = raw as Record<string, unknown>;
  const nestedErr = r["error"] && typeof r["error"] === "object" ? (r["error"] as Record<string, unknown>) : null;
  const code =
    typeof nestedErr?.["code"] === "string"
      ? nestedErr["code"].trim().slice(0, 60)
      : typeof r["code"] === "string"
        ? r["code"].trim().slice(0, 60)
        : "";
  const rawMessage =
    typeof nestedErr?.["message"] === "string"
      ? nestedErr["message"]
      : typeof r["error"] === "string"
        ? r["error"]
        : typeof r["message"] === "string"
          ? r["message"]
          : typeof r["detail"] === "string"
            ? r["detail"]
            : "";
  const message = rawMessage
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 180);
  return { code, message };
}

export type NormalizedPixStatus = "PENDING" | "PAID" | "CANCELLED" | "FAILED";

export function liberPayHeaders(
  config: Pick<LiberPayConfig, "clientId" | "clientSecret" | "authMode">,
): Record<string, string> {
  if (config.authMode === "headers") {
    return {
      "x-public-key": config.clientId,
      "x-secret-key": config.clientSecret,
    };
  }
  if (config.authMode === "client-headers") {
    return {
      "x-client-id": config.clientId,
      "x-client-secret": config.clientSecret,
    };
  }
  if (config.authMode === "basic") {
    const rawCreds = `${config.clientId}:${config.clientSecret}`;
    const utf8 = new TextEncoder().encode(rawCreds);
    let binary = "";
    for (let i = 0; i < utf8.length; i++) {
      binary += String.fromCharCode(utf8[i]!);
    }
    const encoded = btoa(binary);
    return {
      Authorization: `Basic ${encoded}`,
    };
  }
  return {
    Authorization: `Bearer ${config.clientSecret}`,
  };
}

// LiberPay v1 uses OAuth2 client_credentials: POST /auth/token with client_id + client_secret returns a
// short-lived token (5 min), and the docs ask for a fresh token on every API call. Sending the raw secret
// as Bearer gets 401 "Token invalido ou expirado".
export async function getLiberPayToken(
  config: Pick<LiberPayConfig, "clientId" | "clientSecret" | "apiBaseUrl"> & { proxySecret?: string | undefined },
  fetchImpl: typeof fetch = fetch,
): Promise<string> {
  const res = await fetchImpl(`${config.apiBaseUrl}/auth/token`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
      ...(config.proxySecret ? { "x-proxy-secret": config.proxySecret } : {}),
    },
    body: JSON.stringify({ client_id: config.clientId, client_secret: config.clientSecret }),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  const token = typeof data["token"] === "string" ? data["token"] : typeof data["access_token"] === "string" ? data["access_token"] : "";
  if (!res.ok || !token) {
    const details = extractLiberPayErrorDetails(data);
    const err: LiberPayApiError = new Error(`LiberPay auth ${res.status}${details.message ? `: ${details.message}` : ""}`);
    err.status = res.status;
    if (details.code) err.code = details.code;
    if (details.message) err.apiMessage = details.message;
    throw err;
  }
  return token;
}

// Headers for one LiberPay call. Default mode (bearer) exchanges the credentials for a token first
// when a client id is configured; the other modes keep sending the credentials directly.
export async function liberPayAuthHeaders(
  config: Pick<LiberPayConfig, "clientId" | "clientSecret" | "authMode" | "apiBaseUrl"> & { proxySecret?: string | undefined },
  fetchImpl: typeof fetch = fetch,
): Promise<Record<string, string>> {
  const relay: Record<string, string> = config.proxySecret ? { "x-proxy-secret": config.proxySecret } : {};
  if (config.authMode === "bearer" && config.clientId) {
    const token = await getLiberPayToken(config, fetchImpl);
    return { Authorization: `Bearer ${token}`, ...relay };
  }
  return { ...liberPayHeaders(config), ...relay };
}

function resolvePublicShopUrl(rawOrigin: string | undefined): string {
  const candidates = [rawOrigin];
  try {
    if (typeof process !== "undefined" && process.env?.["APP_URL"]) {
      candidates.push(process.env["APP_URL"]);
    }
  } catch {
    /* edge runtime */
  }
  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "https:" && !/^(localhost|127\.0\.0\.1)$/i.test(parsed.hostname)) {
        return parsed.origin;
      }
    } catch {
      /* ignore invalid */
    }
  }
  return "https://croca.com.br";
}

function normalizePhoneDigits(phone: string): string {
  let d = digits(phone);
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d;
}

/**
 * Builds the exact payload expected by LiberPay POST /payments/deposit:
 * - amount (reais)
 * - external_id (idempotency key)
 * - payment_method: "pix"
 * - payer: { name, document, email, phone }
 * - metadata: required { provider, user_email, order_id, checkout_url, shop_url } + UTMs
 */
export function liberPayPixBody(
  order: PricedOrder,
  input: ChargeInput,
  identifier: string,
  shopOrigin?: string,
) {
  const { customer, tracking = {} } = input;
  const shopUrl = resolvePublicShopUrl(shopOrigin);
  const checkoutUrl = `${shopUrl}/checkout`;
  const utm = Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .filter((k) => tracking[k])
      .map((k) => [k, tracking[k]]),
  );

  return {
    amount: reais(order.totals.total),
    external_id: identifier,
    payment_method: "pix" as const,
    payer: {
      name: customer.name.trim(),
      document: digits(customer.document),
      email: customer.email.trim(),
      phone: normalizePhoneDigits(customer.phone),
    },
    metadata: {
      provider: "Croca",
      user_email: customer.email.trim(),
      order_id: identifier,
      checkout_url: checkoutUrl,
      shop_url: shopUrl,
      ...utm,
    },
  };
}

export type ParsedLiberPayPix = {
  transactionId: string;
  pixCode: string;
  status: NormalizedPixStatus;
  expiresAt: string | null;
};

export function parseLiberPayPixResponse(raw: unknown): ParsedLiberPayPix | null {
  if (!raw || typeof raw !== "object") return null;
  const root = raw as Record<string, unknown>;
  const qrResp =
    root["qrCodeResponse"] && typeof root["qrCodeResponse"] === "object"
      ? (root["qrCodeResponse"] as Record<string, unknown>)
      : null;
  const data = (
    qrResp ??
    (root["data"] && typeof root["data"] === "object" ? root["data"] : root)
  ) as Record<string, unknown>;
  const pixObj = (data["pix"] && typeof data["pix"] === "object" ? data["pix"] : {}) as Record<string, unknown>;

  const transactionId = String(
    data["transactionId"] ??
      data["transaction_id"] ??
      data["id"] ??
      data["uuid"] ??
      data["reference"] ??
      root["transactionId"] ??
      root["transaction_id"] ??
      root["id"] ??
      "",
  ).trim();

  const pixCode = String(
    data["qrcode"] ??
      data["qr_code"] ??
      data["pixCode"] ??
      pixObj["qrcode"] ??
      pixObj["code"] ??
      pixObj["copyPaste"] ??
      pixObj["emv"] ??
      pixObj["payload"] ??
      "",
  ).trim();

  if (!transactionId || !pixCode) return null;

  const status = screenStatus(data["transactionStatus"] ?? data["status"] ?? root["status"]);
  const rawExp = data["expiresAt"] ?? data["expirationDate"] ?? pixObj["expirationDate"] ?? pixObj["expiresAt"];
  const expiresAt = typeof rawExp === "string" ? rawExp : null;

  return { transactionId, pixCode, status, expiresAt };
}

export function parseLiberPayStatusResponse(raw: unknown): NormalizedPixStatus {
  if (!raw || typeof raw !== "object") return "PENDING";
  const root = raw as Record<string, unknown>;
  const data = (
    root["qrCodeResponse"] && typeof root["qrCodeResponse"] === "object"
      ? root["qrCodeResponse"]
      : root["data"] && typeof root["data"] === "object"
        ? root["data"]
        : root["transaction"] && typeof root["transaction"] === "object"
          ? root["transaction"]
          : root
  ) as Record<string, unknown>;
  return screenStatus(data["transactionStatus"] ?? data["status"] ?? root["transactionStatus"] ?? root["status"]);
}

export function liberPayStatusUrl(config: LiberPayConfig, transactionId: string): string {
  const safeId = encodeURIComponent(transactionId);
  const path = config.statusPathTemplate.includes("{id}")
    ? config.statusPathTemplate.replace("{id}", safeId)
    : `${config.statusPathTemplate.replace(/\/+$/, "")}/${safeId}`;
  return `${config.apiBaseUrl}${path}`;
}

export function mapLiberPayWebhookEventToStatus(event: string, rawStatus?: unknown): NormalizedPixStatus | null {
  const ev = event.trim().toLowerCase();
  if (ev === "payment.paid" || ev === "deposit.paid" || ev === "transaction.paid") return "PAID";
  if (ev === "payment.cancelled" || ev === "payment.canceled" || ev === "payment.expired") return "CANCELLED";
  if (ev === "payment.failed" || ev === "payment.refunded" || ev === "payment.chargeback") return "FAILED";
  if (ev === "payment.created" || ev === "payment.pending") return "PENDING";
  if (rawStatus !== undefined && rawStatus !== null && String(rawStatus).trim()) {
    return screenStatus(rawStatus);
  }
  return null;
}

/**
 * Edge-safe HMAC-SHA256 webhook signature verification for LiberPay.
 * Supports raw hex or `sha256=<hex>` headers against `rawBody` or `${timestamp}.${rawBody}`.
 */
export function verifyLiberPayWebhookSignature(
  signatureHeader: string | null,
  timestampHeader: string | null,
  rawBody: string,
  secret: string,
  toleranceSec = 300,
  nowMs = Date.now(),
): boolean {
  if (!signatureHeader || !secret) return false;
  const sigRaw = signatureHeader.trim();
  const hex = sigRaw.toLowerCase().startsWith("sha256=")
    ? sigRaw.slice("sha256=".length).trim().toLowerCase()
    : sigRaw.toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(hex)) return false;

  if (timestampHeader && timestampHeader.trim()) {
    const tsRaw = timestampHeader.trim();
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
    const expectedTsHex = hmacSha256Hex(secret, `${tsRaw}.${rawBody}`).toLowerCase();
    if (timingSafeEqualStrings(expectedTsHex, hex)) return true;
  }

  const expectedBodyHex = hmacSha256Hex(secret, rawBody).toLowerCase();
  return timingSafeEqualStrings(expectedBodyHex, hex);
}

export function shouldApplyLiberPayStatusTransition(
  current: NormalizedPixStatus | null,
  incoming: NormalizedPixStatus,
  eventType?: string,
): boolean {
  if (!current || current === "PENDING") return true;
  if (current === "PAID") {
    const ev = (eventType || "").trim().toLowerCase();
    return (ev === "payment.refunded" || ev === "payment.chargeback") && incoming === "FAILED";
  }
  if ((current === "CANCELLED" || current === "FAILED") && incoming === "PAID") {
    return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Bounded server-side state for LiberPay transactions created by this server
// and webhook delivery idempotency (X-LiberPay-Delivery-Id).
// ---------------------------------------------------------------------------
const MAX_TRACKED_TX = 500;
const MAX_DELIVERY_IDS = 1000;

export type TrackedLiberPayOrder = {
  status: NormalizedPixStatus;
  provider?: "vtxpag" | "hidefy" | "liberpay" | "syncpay" | "vizzionpay" | undefined;
  code?: string | undefined;
  email?: string | undefined;
  name?: string | undefined;
  amount?: number | undefined;
  items?: { name: string; quantity: number; price: number }[] | undefined;
  sourceUrl?: string | undefined;
  twclid?: string | undefined;
};

const trackedLiberPayTx = new Map<string, TrackedLiberPayOrder>();
const processedDeliveryIds = new Set<string>();

export function registerLiberPayTransaction(
  transactionId: string,
  initialStatus: NormalizedPixStatus = "PENDING",
  details?: Omit<TrackedLiberPayOrder, "status">,
): void {
  if (!transactionId) return;
  const existing = trackedLiberPayTx.get(transactionId);
  if (trackedLiberPayTx.size >= MAX_TRACKED_TX && !existing) {
    const oldest = trackedLiberPayTx.keys().next().value;
    if (oldest) trackedLiberPayTx.delete(oldest);
  }
  trackedLiberPayTx.set(transactionId, {
    ...(existing ?? {}),
    ...(details ?? {}),
    status: initialStatus,
  });
}

export function getTrackedLiberPayStatus(transactionId: string): NormalizedPixStatus | null {
  return trackedLiberPayTx.get(transactionId)?.status ?? null;
}

export function getTrackedLiberPayOrder(transactionId: string): TrackedLiberPayOrder | null {
  return trackedLiberPayTx.get(transactionId) ?? null;
}

export function recordLiberPayWebhookDelivery(
  deliveryId: string | null,
  transactionId: string,
  status: NormalizedPixStatus,
): { duplicate: boolean; updated: boolean } {
  if (deliveryId) {
    if (processedDeliveryIds.has(deliveryId)) {
      return { duplicate: true, updated: false };
    }
    if (processedDeliveryIds.size >= MAX_DELIVERY_IDS) {
      const oldest = processedDeliveryIds.values().next().value;
      if (oldest) processedDeliveryIds.delete(oldest);
    }
    processedDeliveryIds.add(deliveryId);
  }

  // Only update transactions genuinely created by this server (prevents spoofed unknown IDs).
  const existing = trackedLiberPayTx.get(transactionId);
  if (!existing) {
    return { duplicate: false, updated: false };
  }
  trackedLiberPayTx.set(transactionId, { ...existing, status });
  return { duplicate: false, updated: true };
}

export function claimLiberPayDeliveryId(deliveryId: string | null): boolean {
  if (!deliveryId) return true;
  if (processedDeliveryIds.has(deliveryId)) return false;
  if (processedDeliveryIds.size >= MAX_DELIVERY_IDS) {
    const oldest = processedDeliveryIds.values().next().value;
    if (oldest) processedDeliveryIds.delete(oldest);
  }
  processedDeliveryIds.add(deliveryId);
  return true;
}

export function clearLiberPayStateForTests(): void {
  trackedLiberPayTx.clear();
  processedDeliveryIds.clear();
}
