import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_VTXPAG_API_BASE,
  getPaymentGatewayConfig,
  getPaymentGatewaysStatus,
  parseVtxPagSplitsEnv,
  setRuntimePaymentProviderOverride,
  validateVtxPagBaseUrl,
} from "@/lib/payment-config";
import {
  claimVtxPagDeliveryId,
  clearVtxPagDeliveryCacheForTests,
  clearVtxPagProductCacheForTests,
  formatVtxPagValidationError,
  mapVtxPagStatus,
  mapVtxPagWebhookEventToStatus,
  parseVtxPagStatusResponse,
  parseVtxPagTransactionResponse,
  resolveVtxPagProductCode,
  shouldApplyVtxPagStatusTransition,
  verifyVtxPagSignature,
  vtxPagAuthHeaders,
  vtxPagPixBody,
  vtxPagTransactionUrl,
} from "@/lib/vtxpag";
import { getTrackedLiberPayStatus, registerLiberPayTransaction } from "@/lib/liberpay";
import { clearPaidSideEffectsCacheForTests, handlePaymentRouter } from "@/lib/payment-router";
import { bindRuntimeEnv } from "@/lib/recovery/edge-crypto";
import type { ChargeInput, PricedOrder } from "@/lib/vizzionpay";

function signVtxPagPayload(rawBody: string, secret: string, ts = String(Math.floor(Date.now() / 1000))) {
  const sig = createHmac("sha256", secret).update(`${ts}.${rawBody}`).digest("hex");
  return { timestamp: ts, signature: `sha256=${sig}` };
}

describe("vtxpag payment-config", () => {
  afterEach(() => {
    setRuntimePaymentProviderOverride(null);
  });

  it("auto-selects vtxpag when FLUXA_API_KEY is set and never leaks secrets in status", () => {
    const env = {
      FLUXA_API_KEY: "sk_ultra_secret_vtxpag_key_123",
      VTXPAG_WEBHOOK_SECRET: "whsec_ultra_secret_vtxpag_456",
      VTXPAG_PRODUCT_CODE: "aB3dE9",
      VTXPAG_SPLITS_JSON: JSON.stringify([
        { account_id: "589753b3-7b6b-4343-8560-9ec0bb129450", amount_cents: 2000 },
        { account_id: "11111111-2222-3333-4444-555555555555", percent: 12.5 },
      ]),
    };

    const cfg = getPaymentGatewayConfig(env);
    expect(cfg).toEqual({
      provider: "vtxpag",
      apiKey: "sk_ultra_secret_vtxpag_key_123",
      apiBaseUrl: DEFAULT_VTXPAG_API_BASE,
      productCode: "aB3dE9",
      webhookSecret: "whsec_ultra_secret_vtxpag_456",
      splits: [
        { account_id: "589753b3-7b6b-4343-8560-9ec0bb129450", amount_cents: 2000 },
        { account_id: "11111111-2222-3333-4444-555555555555", percent: 12.5 },
      ],
    });

    const status = getPaymentGatewaysStatus(env, "vtxpag");
    expect(status.activeProvider).toBe("vtxpag");
    expect(status.providers.vtxpag).toEqual({
      configured: true,
      apiBaseUrl: DEFAULT_VTXPAG_API_BASE,
      productCodeConfigured: true,
      webhookSecretConfigured: true,
      splitsCount: 2,
      supportsPix: true,
      supportsCard: false,
    });

    const serialized = JSON.stringify(status);
    expect(serialized).not.toContain("sk_ultra_secret_vtxpag_key_123");
    expect(serialized).not.toContain("whsec_ultra_secret_vtxpag_456");
  });

  it("validates allowed vtxpag HTTPS hosts and blocks SSRF targets", () => {
    expect(validateVtxPagBaseUrl("https://vtxpag.com")).toBe("https://vtxpag.com/api/v1");
    expect(validateVtxPagBaseUrl("https://vtxpag.com/api/v1/")).toBe("https://vtxpag.com/api/v1");
    expect(validateVtxPagBaseUrl("https://api.vtxpag.com/api/v1")).toBe("https://api.vtxpag.com/api/v1");
    expect(() => validateVtxPagBaseUrl("http://vtxpag.com/api/v1")).toThrow();
    expect(() => validateVtxPagBaseUrl("https://127.0.0.1/api/v1")).toThrow();
    expect(() => validateVtxPagBaseUrl("https://169.254.169.254/latest")).toThrow();
    expect(() => validateVtxPagBaseUrl("https://evil.example.com/api/v1")).toThrow();
  });

  it("validates VTXPAG_SPLITS_JSON strictly according to vtxpag rules", () => {
    const uuid1 = "589753b3-7b6b-4343-8560-9ec0bb129450";
    const uuid2 = "11111111-2222-3333-4444-555555555555";
    expect(parseVtxPagSplitsEnv(undefined)).toBeUndefined();
    expect(parseVtxPagSplitsEnv(JSON.stringify([{ account_id: uuid1, percent: 15.25 }]))).toEqual([
      { account_id: uuid1, percent: 15.25 },
    ]);
    // Reject invalid JSON, duplicate account_id, both amount_cents & percent, >2 decimals, >5 splits
    expect(() => parseVtxPagSplitsEnv("{bad")).toThrow();
    expect(() => parseVtxPagSplitsEnv(JSON.stringify([{ account_id: "not-a-uuid", amount_cents: 100 }]))).toThrow();
    expect(() =>
      parseVtxPagSplitsEnv(
        JSON.stringify([
          { account_id: uuid1, amount_cents: 100 },
          { account_id: uuid1, amount_cents: 200 },
        ]),
      ),
    ).toThrow();
    expect(() =>
      parseVtxPagSplitsEnv(JSON.stringify([{ account_id: uuid1, amount_cents: 100, percent: 10 }])),
    ).toThrow();
    expect(() => parseVtxPagSplitsEnv(JSON.stringify([{ account_id: uuid2, percent: 10.123 }]))).toThrow();
  });

  it("keeps LiberPay as primary even when the vtxpag key exists, and uses vtxpag only as reserve", () => {
    const pollutedEnv = {
      PAYMENT_PROVIDER: "liberpay",
      LIBERPAY_CLIENT_ID: "lp_id",
      LIBERPAY_CLIENT_SECRET: "lp_secret",
      VIZZIONPAY_PUBLIC_KEY: "vizz_pub",
      VIZZIONPAY_SECRET_KEY: "vizz_sec",
      SYNCPAY_CLIENT_ID: "sp_id",
      SYNCPAY_CLIENT_SECRET: "sp_sec",
      HIDEFY_SECRET_KEY: "sk_live_hidefy",
    };

    // Sem as chaves da LiberPay, a VtxPag assume
    expect(getPaymentGatewayConfig({ FLUXA_API_KEY: "sk_live_vtxpag_only" })?.provider).toBe("vtxpag");
    expect(getPaymentGatewayConfig(pollutedEnv)?.provider).toBe("liberpay");

    // Com as duas chaves, sempre LiberPay
    const active = getPaymentGatewayConfig(
      { ...pollutedEnv, FLUXA_API_KEY: "sk_live_vtxpag_only" },
      { overrideProvider: "vtxpag" },
    );
    expect(active?.provider).toBe("liberpay");

    const status = getPaymentGatewaysStatus({ ...pollutedEnv, FLUXA_API_KEY: "sk_live_vtxpag_only" }, "vtxpag");
    expect(status.activeProvider).toBe("liberpay");
    expect(status.providers.vtxpag.configured).toBe(true);
    expect(status.providers.liberpay.configured).toBe(true);
    expect(status.providers.vizzionpay.configured).toBe(false);
    expect(status.providers.syncpay.configured).toBe(false);
    expect(status.providers.hidefy.configured).toBe(false);
  });

  it("supports Cloudflare Worker env bindings and common vtxpag secret key aliases", () => {
    const prev = process.env["FLUXA_API_KEY"];
    delete process.env["FLUXA_API_KEY"];
    try {
      bindRuntimeEnv({ VTXPAG_SECRET_KEY: "sk_worker_alias_123", VTXPAG_PRODUCT: "https://vtxpag.com/c/WkR42" });
      const cfg = getPaymentGatewayConfig();
      expect(cfg?.provider).toBe("vtxpag");
      if (cfg?.provider === "vtxpag") {
        expect(cfg.apiKey).toBe("sk_worker_alias_123");
        expect(cfg.productCode).toBe("WkR42");
      }
    } finally {
      bindRuntimeEnv({});
      if (prev !== undefined) process.env["FLUXA_API_KEY"] = prev;
    }

    // Case-insensitive env key matching + trims outer whitespace without mutating the credential value itself
    const fromCaseInsensitive = getPaymentGatewayConfig({
      " fluxa_api_key ": "  custom_vtxpag_key_999  ",
    });
    expect(fromCaseInsensitive?.provider === "vtxpag" && fromCaseInsensitive.apiKey).toBe("custom_vtxpag_key_999");

    // Public-key env names must NOT be treated as the secret API key
    expect(getPaymentGatewayConfig({ VTXPAG_PUBLIC_KEY: "pk_live_123" })).toBeNull();
  });
});

describe("vtxpag adapter", () => {
  const sampleOrder: PricedOrder = {
    products: [{ code: "croca-leite", name: "Crocá Ao Leite 250g", unit_price: 9700, quantity: 1 }],
    totals: { products: 9700, shipping: 0, discount: 0, total: 9700, currency: "BRL" },
  };

  const sampleInput: ChargeInput = {
    customer: {
      name: "Ana Souza",
      email: "ana@exemplo.com",
      document: "529.982.247-25",
      phone: "+55 (11) 91234-5678",
    },
    address: {
      zipcode: "01310-100",
      street: "Av. Paulista",
      number: "1000",
      complement: "",
      district: "Bela Vista",
      city: "São Paulo",
      state: "SP",
    },
    tracking: {
      utm_source: "x",
      utm_campaign: "natal",
      twclid: "tw_click_999",
    },
  };

  beforeEach(() => {
    clearVtxPagProductCacheForTests();
    clearVtxPagDeliveryCacheForTests();
  });

  it("builds POST /transactions body with cents, tracking click_id, and splits", () => {
    const body = vtxPagPixBody(sampleOrder, sampleInput, "PS1042", "aB3dE9", [
      { account_id: "589753b3-7b6b-4343-8560-9ec0bb129450", amount_cents: 2000 },
    ]);
    expect(body).toEqual({
      product: "aB3dE9",
      amount_cents: 9700,
      customer: {
        name: "Ana Souza",
        email: "ana@exemplo.com",
        phone: "11912345678",
        document: "52998224725",
      },
      external_id: "PS1042",
      tracking: {
        utm_source: "x",
        utm_campaign: "natal",
        click_id: "tw_click_999",
      },
      splits: [{ account_id: "589753b3-7b6b-4343-8560-9ec0bb129450", amount_cents: 2000 }],
    });
  });

  it("extracts /c/<code> from checkout_url instead of returning UUID id and normalizes full URLs", async () => {
    const cfg = {
      provider: "vtxpag" as const,
      apiKey: "sk_test_products",
      apiBaseUrl: DEFAULT_VTXPAG_API_BASE,
    };
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          products: [
            { id: "11111111-1111-1111-1111-111111111111", active: true, billing_type: "subscription", checkout_url: "https://vtxpag.com/c/sub99" },
            { id: "589753b3-7b6b-4343-8560-9ec0bb129450", active: true, name: "Crocá", checkout_url: "https://vtxpag.com/c/aB3dE9" },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      ),
    );
    // Must pick "aB3dE9" from checkout_url, NOT the UUID "589753b3-..."!
    expect(await resolveVtxPagProductCode(cfg, fetchMock as unknown as typeof fetch)).toBe("aB3dE9");
    // Second call hits cache
    expect(await resolveVtxPagProductCode(cfg, fetchMock as unknown as typeof fetch)).toBe("aB3dE9");
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Full URL in VTXPAG_PRODUCT_CODE is automatically normalized to the code after /c/
    const fromFullUrl = getPaymentGatewayConfig({
      FLUXA_API_KEY: "sk_live_test",
      VTXPAG_PRODUCT_CODE: "https://vtxpag.com/c/XyZ987?utm=1",
    });
    expect(fromFullUrl?.provider === "vtxpag" && fromFullUrl.productCode).toBe("XyZ987");

    expect(vtxPagAuthHeaders(cfg)).toEqual({ "X-Api-Key": "sk_test_products", Accept: "application/json" });
    expect(vtxPagTransactionUrl(cfg, "tx_123", true)).toBe("https://vtxpag.com/api/v1/transactions/tx_123?pix=1");
  });

  it("parses transaction responses and maps statuses & webhook events", () => {
    expect(
      parseVtxPagTransactionResponse({
        id: "tx_vtx_001",
        status: "pending",
        amount_cents: 9700,
        total_cents: 9990,
        pix: {
          code: "00020126580014br.gov.bcb.pix0136vtxpag-code",
          qr_svg: "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=",
          expires_at: "2026-12-31T23:59:59.000Z",
        },
      }),
    ).toEqual({
      transactionId: "tx_vtx_001",
      pixCode: "00020126580014br.gov.bcb.pix0136vtxpag-code",
      qrImage: "data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=",
      status: "PENDING",
      expiresAt: "2026-12-31T23:59:59.000Z",
      totalCents: 9990,
    });
    // pix_error response returns null
    expect(parseVtxPagTransactionResponse({ id: "tx_vtx_002", status: "pending", pix_error: "acquirer down" })).toBeNull();

    expect(mapVtxPagStatus("pending")).toBe("PENDING");
    expect(mapVtxPagStatus("paid")).toBe("PAID");
    expect(mapVtxPagStatus("canceled")).toBe("CANCELLED");
    expect(mapVtxPagStatus("refunded")).toBe("CANCELLED");
    expect(parseVtxPagStatusResponse({ status: "paid" })).toBe("PAID");

    expect(mapVtxPagWebhookEventToStatus("sale.pending")).toBe("PENDING");
    expect(mapVtxPagWebhookEventToStatus("sale.paid")).toBe("PAID");
    expect(mapVtxPagWebhookEventToStatus("sale.refunded")).toBe("CANCELLED");
  });

  it("verifies X-vtxpag-Signature sha256=HMAC(secret, timestamp.rawBody) and blocks replays/tampering", () => {
    const secret = "whsec_vtxpag_test_secret";
    const rawBody = JSON.stringify({ id: "tx_99", status: "paid", external_id: "PS1042", amount: 97.0 });
    const nowMs = 1_787_059_500_000;
    const ts = String(Math.floor(nowMs / 1000) - 20);
    const { signature } = signVtxPagPayload(rawBody, secret, ts);

    expect(verifyVtxPagSignature(signature, ts, rawBody, secret, 300, nowMs)).toBe(true);
    expect(verifyVtxPagSignature(signature, ts, rawBody + " ", secret, 300, nowMs)).toBe(false);
    expect(verifyVtxPagSignature(signature, ts, rawBody, "wrong_secret", 300, nowMs)).toBe(false);
    expect(verifyVtxPagSignature(null, ts, rawBody, secret, 300, nowMs)).toBe(false);

    const oldTs = String(Math.floor(nowMs / 1000) - 600);
    const oldSig = signVtxPagPayload(rawBody, secret, oldTs).signature;
    expect(verifyVtxPagSignature(oldSig, oldTs, rawBody, secret, 300, nowMs)).toBe(false);
  });

  it("enforces delivery deduplication and monotonic transitions", () => {
    expect(claimVtxPagDeliveryId("vtx-deliv-1")).toBe(true);
    expect(claimVtxPagDeliveryId("vtx-deliv-1")).toBe(false);

    expect(shouldApplyVtxPagStatusTransition("PENDING", "PAID", "sale.paid")).toBe(true);
    expect(shouldApplyVtxPagStatusTransition("PAID", "PENDING", "sale.pending")).toBe(false);
    expect(shouldApplyVtxPagStatusTransition("PAID", "CANCELLED", "sale.refunded")).toBe(true);
  });

  it("formats safe Portuguese validation messages for vtxpag 400 invalid_param responses", () => {
    expect(formatVtxPagValidationError({ error: { code: "invalid_param", fields: { product: "invalid" } } })).toContain(
      "VTXPAG_PRODUCT_CODE",
    );
    expect(formatVtxPagValidationError({ error: { code: "invalid_param", fields: ["amount_cents"] } })).toContain(
      "pagamento único",
    );
    expect(formatVtxPagValidationError({ error: { code: "invalid_param", fields: { "customer.document": "CPF inválido" } } })).toContain(
      "CPF recusado",
    );
  });
});

describe("vtxpag router end-to-end", () => {
  const originalEnv = { ...process.env };
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    clearVtxPagDeliveryCacheForTests();
    clearVtxPagProductCacheForTests();
    clearPaidSideEffectsCacheForTests();
    setRuntimePaymentProviderOverride(null);
    process.env["FLUXA_API_KEY"] = "sk_test_vtxpag_router";
    process.env["VTXPAG_WEBHOOK_SECRET"] = "whsec_vtxpag_router";
    process.env["VTXPAG_PRODUCT_CODE"] = "aB3dE9";
    process.env["PAYMENT_PROVIDER"] = "vtxpag";
    delete process.env["RESEND_API_KEY"];
    delete process.env["TIKTOK_ACCESS_TOKEN"];
    delete process.env["X_PIXEL_TOKEN"];
    delete process.env["SUPABASE_URL"];
    delete process.env["SUPABASE_SERVICE_ROLE_KEY"];
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    setRuntimePaymentProviderOverride(null);
    for (const k of Object.keys(process.env)) {
      if (!(k in originalEnv)) delete process.env[k];
    }
    Object.assign(process.env, originalEnv);
  });

  it("creates a Pix charge via POST /api/public/payment and polls GET /api/public/payment-status", async () => {
    const txId = "vtx_tx_8f3e21b0";
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const target = String(input);
      if (target === `${DEFAULT_VTXPAG_API_BASE}/transactions` && init?.method === "POST") {
        const headers = init.headers as Record<string, string>;
        expect(headers["X-Api-Key"]).toBe("sk_test_vtxpag_router");
        const sent = JSON.parse(String(init.body));
        expect(sent.product).toBe("aB3dE9");
        expect(sent.amount_cents).toBeGreaterThanOrEqual(100);
        return new Response(
          JSON.stringify({
            id: txId,
            status: "pending",
            external_id: sent.external_id,
            amount_cents: sent.amount_cents,
            total_cents: sent.amount_cents,
            pix: {
              code: "00020126580014br.gov.bcb.pix0136vtxpag-live-code",
              qr_svg: "data:image/svg+xml;base64,PHN2Zz4=",
              expires_at: "2026-12-31T23:59:59.000Z",
            },
          }),
          { status: 201, headers: { "content-type": "application/json" } },
        );
      }
      if (target === `${DEFAULT_VTXPAG_API_BASE}/transactions/${txId}?pix=1`) {
        return new Response(
          JSON.stringify({
            id: txId,
            status: "paid",
            amount_cents: 3589,
            external_id: "PS5555",
            customer: { name: "Maria Teste", email: "cliente@exemplo.com" },
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      return new Response("not mocked", { status: 500 });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const createRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          method: "pix",
          shippingMethod: "correios-gratis",
          items: [{ id: "croca-leite", qty: 1 }],
          customer: {
            name: "Maria Teste",
            email: "cliente@exemplo.com",
            document: "52998224725",
            phone: "11999998888",
          },
          address: {
            zipcode: "01310100",
            street: "Av. Paulista",
            number: "1000",
            complement: "",
            district: "Bela Vista",
            city: "São Paulo",
            state: "SP",
          },
        }),
      }),
    );

    expect(createRes?.status).toBe(200);
    const created = (await createRes!.json()) as Record<string, unknown>;
    expect(created["provider"]).toBe("vtxpag");
    expect(created["transaction"]).toBe(txId);
    expect(created["status"]).toBe("PENDING");
    expect(created["pix"]).toBe("00020126580014br.gov.bcb.pix0136vtxpag-live-code");
    expect(String(created["qrSvg"])).toContain("<svg");
    expect(String(created["qrImage"])).toBe("data:image/svg+xml;base64,PHN2Zz4=");

    const pollRes = await handlePaymentRouter(
      new Request(`https://www.croca.shop/api/public/payment-status?id=${txId}`),
    );
    expect(pollRes?.status).toBe(200);
    expect(await pollRes!.json()).toEqual({ status: "PAID" });
    expect(getTrackedLiberPayStatus(txId)).toBe("PAID");
  });

  it("never marks a newly created Pix charge as PAID even if gateway payload echoes paid", async () => {
    const txId = "vtx_tx_pending_only";
    globalThis.fetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          id: txId,
          status: "paid",
          pix: { code: "00020126580014br.gov.bcb.pix0136pending-guard" },
        }),
        { status: 201, headers: { "content-type": "application/json" } },
      ),
    ) as unknown as typeof fetch;

    const createRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          method: "pix",
          shippingMethod: "correios-gratis",
          items: [{ id: "croca-leite", qty: 1 }],
          customer: {
            name: "Maria Teste",
            email: "cliente@exemplo.com",
            document: "52998224725",
            phone: "11999998888",
          },
          address: {
            zipcode: "01310100",
            street: "Av. Paulista",
            number: "1000",
            complement: "",
            district: "Bela Vista",
            city: "São Paulo",
            state: "SP",
          },
        }),
      }),
    );

    expect(createRes?.status).toBe(200);
    const created = (await createRes!.json()) as Record<string, unknown>;
    expect(created["status"]).toBe("PENDING");
    expect(getTrackedLiberPayStatus(txId)).toBe("PENDING");
    expect(String(created["qrImage"])).toMatch(/^data:image\/svg\+xml;utf8,/);
  });

  it("rejects unsigned vtxpag webhooks with 401 and processes signed sale.paid idempotently", async () => {
    const txId = "vtx_wh_tx_9901";
    registerLiberPayTransaction(txId, "PENDING", {
      provider: "vtxpag",
      code: "PS8888",
      email: "ana@exemplo.com",
      name: "Ana",
      amount: 97,
      items: [],
    });

    const badRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/vtxpag-webhook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ id: txId, status: "paid" }),
      }),
    );
    expect(badRes?.status).toBe(401);
    expect(getTrackedLiberPayStatus(txId)).toBe("PENDING");

    const paidBody = JSON.stringify({
      id: txId,
      status: "paid",
      external_id: "PS8888",
      amount: 97.0,
      customer: { name: "Ana", email: "ana@exemplo.com", phone: "11912345678" },
    });
    const paidSig = signVtxPagPayload(paidBody, "whsec_vtxpag_router");
    const paidRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/vtxpag-webhook", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-vtxpag-event": "sale.paid",
          "x-vtxpag-delivery": "vtx-deliv-paid-01",
          "x-vtxpag-timestamp": paidSig.timestamp,
          "x-vtxpag-signature": paidSig.signature,
        },
        body: paidBody,
      }),
    );
    expect(paidRes?.status).toBe(200);
    expect(getTrackedLiberPayStatus(txId)).toBe("PAID");

    // Late out-of-order sale.pending must NOT revert PAID
    const latePendingBody = JSON.stringify({ id: txId, status: "pending", external_id: "PS8888" });
    const pendingSig = signVtxPagPayload(latePendingBody, "whsec_vtxpag_router");
    const pendingRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/vtxpag-webhook", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-vtxpag-event": "sale.pending",
          "x-vtxpag-delivery": "vtx-deliv-pending-02",
          "x-vtxpag-timestamp": pendingSig.timestamp,
          "x-vtxpag-signature": pendingSig.signature,
        },
        body: latePendingBody,
      }),
    );
    expect(pendingRes?.status).toBe(200);
    expect(getTrackedLiberPayStatus(txId)).toBe("PAID");
  });

  it("returns 410 Gone for all disabled legacy gateway webhooks", async () => {
    for (const path of [
      "/api/public/syncpay-webhook",
      "/api/public/hidefy-webhook",
      "/api/public/vizzionpay-webhook",
    ]) {
      const res = await handlePaymentRouter(
        new Request(`https://www.croca.shop${path}`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ event: "payment.paid" }),
        }),
      );
      expect(res?.status).toBe(410);
    }
  });

  it("sends configured FLUXA_API_KEY directly to vtxpag without assuming a prefix and surfaces real HTTP 401/409/429 errors", async () => {
    const validCheckoutBody = JSON.stringify({
      method: "pix",
      shippingMethod: "correios-gratis",
      items: [{ id: "croca-leite", qty: 1 }],
      customer: {
        name: "Maria Teste",
        email: "cliente@exemplo.com",
        document: "52998224725",
        phone: "11999998888",
      },
      address: {
        zipcode: "01310100",
        street: "Av. Paulista",
        number: "1000",
        complement: "",
        district: "Bela Vista",
        city: "São Paulo",
        state: "SP",
      },
    });

    process.env["FLUXA_API_KEY"] = "custom_non_sk_credential";
    let sentKey = "";
    globalThis.fetch = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      sentKey = (init?.headers as Record<string, string>)["X-Api-Key"] ?? "";
      return new Response(
        JSON.stringify({
          error: {
            code: "unauthorized",
            message: "Envie a chave no cabeçalho X-Api-Key",
          },
        }),
        { status: 401, headers: { "content-type": "application/json" } },
      );
    }) as unknown as typeof fetch;

    const res401 = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: validCheckoutBody,
      }),
    );
    expect(sentKey).toBe("custom_non_sk_credential");
    expect(res401?.status).toBe(424);
    const body401 = (await res401!.json()) as { error?: string };
    expect(body401.error).toContain("HTTP 401");
    expect(body401.error).toContain("unauthorized");

    // 409 duplicate_external_id surfaces real 409 status
    globalThis.fetch = vi.fn(async () =>
      new Response(
        JSON.stringify({ error: { code: "duplicate_external_id", message: "Pedido já existe" } }),
        { status: 409, headers: { "content-type": "application/json" } },
      ),
    ) as unknown as typeof fetch;
    const res409 = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: validCheckoutBody,
      }),
    );
    expect(res409?.status).toBe(409);
    expect(((await res409!.json()) as { error?: string }).error).toContain("HTTP 409");

    // 429 rate limit surfaces real 429 status
    globalThis.fetch = vi.fn(async () =>
      new Response(JSON.stringify({ error: { code: "rate_limited" } }), {
        status: 429,
        headers: { "content-type": "application/json" },
      }),
    ) as unknown as typeof fetch;
    const res429 = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: validCheckoutBody,
      }),
    );
    expect(res429?.status).toBe(429);
    expect(((await res429!.json()) as { error?: string }).error).toContain("HTTP 429");
  });

  it("fires paid confirmation side effects at most once across webhook and subsequent polling", async () => {
    const txId = "vtx_once_tx_777";
    process.env["RESEND_API_KEY"] = "re_test_key_once";
    const resendCalls: string[] = [];
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL) => {
      const target = String(input);
      if (target.includes("api.resend.com")) {
        resendCalls.push(target);
        return new Response(JSON.stringify({ id: "email_1" }), { status: 200 });
      }
      return new Response(JSON.stringify({ id: txId, status: "paid" }), { status: 200 });
    }) as unknown as typeof fetch;

    registerLiberPayTransaction(txId, "PENDING", {
      provider: "vtxpag",
      code: "PS7777",
      email: "comprador@exemplo.com",
      name: "Comprador",
      amount: 97,
      items: [{ name: "Crocá", quantity: 1, price: 97 }],
    });

    const paidBody = JSON.stringify({ id: txId, status: "paid", external_id: "PS7777", amount: 97 });
    const sig = signVtxPagPayload(paidBody, "whsec_vtxpag_router");
    const whRes = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/vtxpag-webhook", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-vtxpag-event": "sale.paid",
          "x-vtxpag-delivery": "vtx-deliv-once-1",
          "x-vtxpag-timestamp": sig.timestamp,
          "x-vtxpag-signature": sig.signature,
        },
        body: paidBody,
      }),
    );
    expect(whRes?.status).toBe(200);

    // Subsequent status poll after webhook must return PAID without re-firing email
    const pollRes = await handlePaymentRouter(
      new Request(`https://www.croca.shop/api/public/payment-status?id=${txId}`),
    );
    expect(pollRes?.status).toBe(200);
    expect(await pollRes!.json()).toEqual({ status: "PAID" });
    expect(resendCalls).toHaveLength(1);
  });

  it("ignores malformed optional VTXPAG_SPLITS_JSON instead of crashing checkout and falls back to GET /products on 404 product rejection", async () => {
    process.env["VTXPAG_SPLITS_JSON"] = "MY_VTXPAG_SPLITS_JSON";
    process.env["VTXPAG_PRODUCT_CODE"] = "MY_INVALID_CODE";

    const cfg = getPaymentGatewayConfig();
    expect(cfg?.provider).toBe("vtxpag");
    if (cfg?.provider === "vtxpag") {
      expect(cfg.splits).toBeUndefined();
    }

    const calledProducts: string[] = [];
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const target = String(input);
      if (target === `${DEFAULT_VTXPAG_API_BASE}/products` && init?.method === "GET") {
        return new Response(
          JSON.stringify({
            products: [
              {
                id: "589753b3-7b6b-4343-8560-9ec0bb129450",
                active: true,
                checkout_links: [{ url: "https://vtxpag.com/c/ReAl99" }],
              },
            ],
          }),
          { status: 200, headers: { "content-type": "application/json" } },
        );
      }
      if (target === `${DEFAULT_VTXPAG_API_BASE}/transactions` && init?.method === "POST") {
        const sent = JSON.parse(String(init.body));
        calledProducts.push(sent.product);
        if (sent.product === "MY_INVALID_CODE") {
          return new Response(
            JSON.stringify({ error: { code: "not_found", message: "Produto não encontrado ou fora do ar" } }),
            { status: 404, headers: { "content-type": "application/json" } },
          );
        }
        return new Response(
          JSON.stringify({
            id: "vtx_tx_recovered_1",
            status: "pending",
            pix: { code: "00020126580014br.gov.bcb.pix0136recovered" },
          }),
          { status: 201, headers: { "content-type": "application/json" } },
        );
      }
      return new Response("unexpected", { status: 500 });
    }) as unknown as typeof fetch;

    const res = await handlePaymentRouter(
      new Request("https://www.croca.shop/api/public/payment", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          method: "pix",
          shippingMethod: "correios-gratis",
          items: [{ id: "croca-leite", qty: 1 }],
          customer: {
            name: "Maria Teste",
            email: "cliente@exemplo.com",
            document: "52998224725",
            phone: "11999998888",
          },
          address: {
            zipcode: "01310100",
            street: "Av. Paulista",
            number: "1000",
            complement: "",
            district: "Bela Vista",
            city: "São Paulo",
            state: "SP",
          },
        }),
      }),
    );

    expect(calledProducts).toEqual(["MY_INVALID_CODE", "ReAl99"]);
    expect(res?.status).toBe(200);
    const body = (await res!.json()) as Record<string, unknown>;
    expect(body["transaction"]).toBe("vtx_tx_recovered_1");
    expect(body["status"]).toBe("PENDING");
    expect(body["pix"]).toBe("00020126580014br.gov.bcb.pix0136recovered");
  });

  it.each([
    ["404", 404, { error: "not found" }],
    ["200 sem status", 200, {}],
  ])("with LiberPay as primary, still confirms a Pix created earlier on vtxpag (LiberPay %s)", async (_n, lpStatus, lpBody) => {
    process.env["LIBERPAY_CLIENT_ID"] = "lp_id";
    process.env["LIBERPAY_CLIENT_SECRET"] = "lp_secret";
    const txId = `vtx_tx_before_switch_${lpStatus}`;
    const calls: string[] = [];
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL) => {
      const target = String(input);
      calls.push(target);
      if (target === "https://api.liberpay.pro/auth/token") {
        return new Response(JSON.stringify({ token: "t" }), { status: 200 });
      }
      if (target.startsWith("https://api.liberpay.pro/")) {
        return new Response(JSON.stringify(lpBody), { status: lpStatus });
      }
      if (target === `${DEFAULT_VTXPAG_API_BASE}/transactions/${txId}?pix=1`) {
        return new Response(JSON.stringify({ id: txId, status: "paid", amount_cents: 3589 }), { status: 200 });
      }
      return new Response("not mocked", { status: 500 });
    }) as unknown as typeof fetch;

    const res = await handlePaymentRouter(
      new Request(`https://www.croca.shop/api/public/payment-status?id=${txId}`),
    );
    expect(res?.status).toBe(200);
    expect(await res!.json()).toEqual({ status: "PAID" });
    expect(calls[0]).toBe("https://api.liberpay.pro/auth/token");
  });
});
