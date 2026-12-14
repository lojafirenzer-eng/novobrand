import { describe, expect, it } from "vitest";
import {
  getPaymentGatewayConfig,
  getPaymentGatewaysStatus,
  getProviderConfig,
  validateGatewayBaseUrl,
} from "@/lib/payment-config";
import {
  getTrackedLiberPayStatus,
  liberPayHeaders,
  liberPayPixBody,
  liberPayStatusUrl,
  mapLiberPayWebhookEventToStatus,
  parseLiberPayPixResponse,
  parseLiberPayStatusResponse,
  recordLiberPayWebhookDelivery,
  registerLiberPayTransaction,
} from "@/lib/liberpay";
import type { ChargeInput, PricedOrder } from "@/lib/vizzionpay";

describe("payment-config", () => {
  it("returns null when no credentials are configured", () => {
    expect(getPaymentGatewayConfig({})).toBeNull();
  });

  it("auto-selects LiberPay with official /payments/deposit and bearer defaults", () => {
    const cfg = getPaymentGatewayConfig({
      LIBERPAY_CLIENT_ID: "test_client_id",
      LIBERPAY_CLIENT_SECRET: "test_client_secret",
    });
    expect(cfg).toEqual({
      provider: "liberpay",
      clientId: "test_client_id",
      clientSecret: "test_client_secret",
      apiBaseUrl: "https://api.liberpay.pro",
      pixCreatePath: "/payments/deposit",
      statusPathTemplate: "/payments/{id}",
      authMode: "bearer",
    });
  });

  it("honors explicit PAYMENT_PROVIDER=vizzionpay even when LiberPay keys exist", () => {
    const cfg = getPaymentGatewayConfig({
      PAYMENT_PROVIDER: "vizzionpay",
      LIBERPAY_CLIENT_ID: "test_client_id",
      LIBERPAY_CLIENT_SECRET: "test_client_secret",
      VIZZIONPAY_PUBLIC_KEY: "vizz_pub",
      VIZZIONPAY_SECRET_KEY: "vizz_sec",
    });
    expect(cfg).toEqual({
      provider: "vizzionpay",
      publicKey: "vizz_pub",
      secretKey: "vizz_sec",
    });
  });

  it("falls back to VizzionPay when only VizzionPay keys are set", () => {
    const cfg = getPaymentGatewayConfig({
      VIZZIONPAY_PUBLIC_KEY: "vizz_pub",
      VIZZIONPAY_SECRET_KEY: "vizz_sec",
    });
    expect(cfg?.provider).toBe("vizzionpay");
  });

  it("validates allowed HTTPS LiberPay base URLs and blocks unsafe URLs", () => {
    expect(validateGatewayBaseUrl("https://api.liberpay.pro/")).toBe("https://api.liberpay.pro");
    expect(validateGatewayBaseUrl("https://app.liberpay.pro/api")).toBe("https://app.liberpay.pro/api");
    expect(validateGatewayBaseUrl("https://api.liberpay.com.br/")).toBe("https://api.liberpay.com.br");

    expect(() => validateGatewayBaseUrl("http://api.liberpay.pro")).toThrow();
    expect(() => validateGatewayBaseUrl("https://localhost:3000")).toThrow();
    expect(() => validateGatewayBaseUrl("https://127.0.0.1")).toThrow();
    expect(() => validateGatewayBaseUrl("https://169.254.169.254/latest")).toThrow();
    expect(() => validateGatewayBaseUrl("https://10.0.0.1")).toThrow();
    expect(() => validateGatewayBaseUrl("https://evil.example.com")).toThrow();
  });

  it("supports switching back and forth between LiberPay and VizzionPay without leaking secrets", () => {
    const dualEnv = {
      LIBERPAY_CLIENT_ID: "lp_client_sensitive_123",
      LIBERPAY_CLIENT_SECRET: "lp_sk_super_secret_456",
      VIZZIONPAY_PUBLIC_KEY: "vizz_pub_sensitive_789",
      VIZZIONPAY_SECRET_KEY: "vizz_sec_super_secret_000",
    };

    expect(getProviderConfig("liberpay", dualEnv)?.provider).toBe("liberpay");
    expect(getProviderConfig("vizzionpay", dualEnv)?.provider).toBe("vizzionpay");

    expect(getPaymentGatewayConfig(dualEnv)?.provider).toBe("liberpay");
    expect(getPaymentGatewayConfig(dualEnv, { overrideProvider: "vizzionpay" })?.provider).toBe("vizzionpay");
    expect(
      getPaymentGatewayConfig({ ...dualEnv, PAYMENT_PROVIDER: "vizzionpay" }, { overrideProvider: "liberpay" })
        ?.provider,
    ).toBe("liberpay");

    const status = getPaymentGatewaysStatus(dualEnv, "vizzionpay");
    expect(status.activeProvider).toBe("vizzionpay");
    expect(status.selectionSource).toBe("admin");
    expect(status.providers.liberpay.configured).toBe(true);
    expect(status.providers.vizzionpay.configured).toBe(true);

    const serialized = JSON.stringify(status);
    expect(serialized).not.toContain("lp_client_sensitive_123");
    expect(serialized).not.toContain("lp_sk_super_secret_456");
    expect(serialized).not.toContain("vizz_pub_sensitive_789");
    expect(serialized).not.toContain("vizz_sec_super_secret_000");
  });

  it("rejects path traversal or protocol injection in configured paths", () => {
    expect(() =>
      getPaymentGatewayConfig({
        LIBERPAY_CLIENT_ID: "id",
        LIBERPAY_CLIENT_SECRET: "sec",
        LIBERPAY_PIX_PATH: "/payments/../secret",
      }),
    ).toThrow();
    expect(() =>
      getPaymentGatewayConfig({
        LIBERPAY_CLIENT_ID: "id",
        LIBERPAY_CLIENT_SECRET: "sec",
        LIBERPAY_PIX_PATH: "https://evil.example.com/pay",
      }),
    ).toThrow();
  });
});

describe("liberpay adapter", () => {
  it("builds Bearer, Basic, public/secret header, and client-id/secret auth headers", () => {
    const bearer = liberPayHeaders({ clientId: "user_1", clientSecret: "sec_1", authMode: "bearer" });
    expect(bearer).toEqual({ Authorization: "Bearer sec_1" });

    const basic = liberPayHeaders({ clientId: "user_1", clientSecret: "sec_1", authMode: "basic" });
    expect(basic["Authorization"]).toBe(`Basic ${Buffer.from("user_1:sec_1", "utf8").toString("base64")}`);

    const pubSec = liberPayHeaders({ clientId: "user_1", clientSecret: "sec_1", authMode: "headers" });
    expect(pubSec).toEqual({ "x-public-key": "user_1", "x-secret-key": "sec_1" });

    const clientHdrs = liberPayHeaders({ clientId: "user_1", clientSecret: "sec_1", authMode: "client-headers" });
    expect(clientHdrs).toEqual({ "x-client-id": "user_1", "x-client-secret": "sec_1" });
  });

  it("builds the official POST /payments/deposit Pix body from server-priced order", () => {
    const order: PricedOrder = {
      products: [{ code: "croca-leite", name: "Crocá Ao Leite 250g", unit_price: 3589, quantity: 2 }],
      totals: { products: 7178, shipping: 0, discount: 0, total: 7178, currency: "BRL" },
    };
    const input: ChargeInput = {
      customer: {
        name: "Maria Silva",
        email: "maria@example.com",
        document: "123.456.789-01",
        phone: "(11) 99999-8888",
      },
      address: {
        zipcode: "01310-100",
        street: "Av. Paulista",
        number: "1000",
        complement: "Apto 42",
        district: "Bela Vista",
        city: "São Paulo",
        state: "sp",
      },
      tracking: { utm_source: "tiktok", ignored_key: "nope" },
    };

    const body = liberPayPixBody(order, input, "PS12345", "https://loja.croca.com.br");
    expect(body).toEqual({
      amount: 71.78,
      external_id: "PS12345",
      payment_method: "pix",
      payer: {
        name: "Maria Silva",
        document: "12345678901",
        email: "maria@example.com",
        phone: "11999998888",
      },
      metadata: {
        provider: "Croca",
        user_email: "maria@example.com",
        order_id: "PS12345",
        checkout_url: "https://loja.croca.com.br/checkout",
        shop_url: "https://loja.croca.com.br",
        utm_source: "tiktok",
      },
    });
  });

  it("parses official LiberPay 201 Created qrCodeResponse and fallback shapes", () => {
    expect(
      parseLiberPayPixResponse({
        message: "Deposit created successfully.",
        qrCodeResponse: {
          transactionId: "d9241140-4bd0-4e77-bf92-189c5f815450",
          status: "pending",
          qrcode: "00020126870014br.gov.bcb.pix...",
          amount: 150,
        },
      }),
    ).toEqual({
      transactionId: "d9241140-4bd0-4e77-bf92-189c5f815450",
      pixCode: "00020126870014br.gov.bcb.pix...",
      status: "PENDING",
      expiresAt: null,
    });

    expect(parseLiberPayPixResponse({ id: "tx_missing_code" })).toBeNull();
  });

  it("builds safe URL-encoded status URLs", () => {
    const cfg = getPaymentGatewayConfig({
      LIBERPAY_CLIENT_ID: "id",
      LIBERPAY_CLIENT_SECRET: "sec",
    });
    if (!cfg || cfg.provider !== "liberpay") throw new Error("expected liberpay");
    expect(liberPayStatusUrl(cfg, "d9241140-4bd0-4e77-bf92-189c5f815450")).toBe(
      "https://api.liberpay.pro/payments/d9241140-4bd0-4e77-bf92-189c5f815450",
    );
  });

  it("normalizes LiberPay status responses and webhook events with idempotency", () => {
    expect(parseLiberPayStatusResponse({ qrCodeResponse: { status: "paid" } })).toBe("PAID");
    expect(parseLiberPayStatusResponse({ data: { status: "approved" } })).toBe("PAID");
    expect(parseLiberPayStatusResponse({ transaction: { status: "waiting_payment" } })).toBe("PENDING");
    expect(parseLiberPayStatusResponse({ status: "expired" })).toBe("CANCELLED");
    expect(parseLiberPayStatusResponse({ status: "refused" })).toBe("FAILED");
    expect(parseLiberPayStatusResponse(null)).toBe("PENDING");

    expect(mapLiberPayWebhookEventToStatus("payment.paid")).toBe("PAID");
    expect(mapLiberPayWebhookEventToStatus("payment.cancelled")).toBe("CANCELLED");
    expect(mapLiberPayWebhookEventToStatus("payment.failed")).toBe("FAILED");
    expect(mapLiberPayWebhookEventToStatus("payment.created")).toBe("PENDING");

    // Unknown transactions are ignored by webhook recording
    expect(recordLiberPayWebhookDelivery("deliv-unknown", "unknown-tx-id", "PAID")).toEqual({
      duplicate: false,
      updated: false,
    });

    // Known transactions update cleanly and deduplicate repeated delivery IDs
    const txId = "d9241140-4bd0-4e77-bf92-189c5f815450";
    registerLiberPayTransaction(txId, "PENDING");
    expect(getTrackedLiberPayStatus(txId)).toBe("PENDING");

    expect(recordLiberPayWebhookDelivery("deliv-001", txId, "PAID")).toEqual({
      duplicate: false,
      updated: true,
    });
    expect(getTrackedLiberPayStatus(txId)).toBe("PAID");

    expect(recordLiberPayWebhookDelivery("deliv-001", txId, "FAILED")).toEqual({
      duplicate: true,
      updated: false,
    });
    expect(getTrackedLiberPayStatus(txId)).toBe("PAID");
  });
});
