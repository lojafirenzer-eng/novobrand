import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearLiberPayStateForTests, recordLiberPayDiagnostic } from "@/lib/liberpay";
import {
  buildLiberPayDiagnosticsSummary,
  buildLiberPaySupportReportJson,
  classifyLiberPayErrorLayer,
  clearLiberPayProbeStateForTests,
  formatLiberPaySupportReportText,
  runLiberPaySafeProbe,
} from "@/lib/liberpay-diagnostics";

describe("liberpay-diagnostics", () => {
  beforeEach(() => {
    clearLiberPayStateForTests();
    clearLiberPayProbeStateForTests();
  });

  afterEach(() => {
    clearLiberPayStateForTests();
    clearLiberPayProbeStateForTests();
  });

  it("separates errors accurately across proxy, auth, liberpay_api, and acquirer layers", () => {
    // Hostinger proxy secret rejection (401 unauthorized)
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "auth",
          httpStatus: 401,
          errorMessage: "unauthorized",
          acquirerMessage: null,
          requestId: null,
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("proxy");

    // Proxy gateway timeout without LiberPay request ID
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "deposit_http_error",
          httpStatus: 502,
          errorMessage: "Bad Gateway",
          acquirerMessage: null,
          requestId: null,
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("proxy");

    // Network error when proxy is configured -> proxy
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "network",
          httpStatus: 0,
          errorMessage: "fetch failed",
          acquirerMessage: null,
          requestId: null,
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("proxy");

    // LiberPay OAuth2 credentials / IP rejection -> auth
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "auth",
          httpStatus: 403,
          errorMessage: "IP nao autorizado",
          acquirerMessage: null,
          requestId: "ray-auth-403",
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("auth");

    // LiberPay validation / server error -> liberpay_api
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "deposit_http_error",
          httpStatus: 422,
          errorMessage: "Dados da requisição inválidos",
          acquirerMessage: null,
          requestId: "ray-422",
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("liberpay_api");

    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "deposit_http_error",
          httpStatus: 500,
          errorMessage: "Não foi possível processar a requisição neste momento.",
          acquirerMessage: null,
          requestId: "ray-500",
          transactionId: null,
          rawStatus: null,
        },
        { proxyConfigured: true },
      ),
    ).toBe("liberpay_api");

    // Acquirer rejection (N2 Failed / missing QR / invalid QR) -> acquirer
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "acquirer_failed",
          httpStatus: 201,
          errorMessage: null,
          acquirerMessage: "Adquirente N2 indisponivel",
          requestId: "ray-n2",
          transactionId: "tx_n2_1",
          rawStatus: "failed",
        },
        { proxyConfigured: true },
      ),
    ).toBe("acquirer");

    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "missing_qr",
          httpStatus: 201,
          errorMessage: null,
          acquirerMessage: null,
          requestId: null,
          transactionId: "tx_no_qr",
          rawStatus: "pending",
        },
        { proxyConfigured: true },
      ),
    ).toBe("acquirer");

    // Healthy created charge -> none
    expect(
      classifyLiberPayErrorLayer(
        {
          stage: "created",
          httpStatus: 201,
          errorMessage: null,
          acquirerMessage: null,
          requestId: "ray-ok",
          transactionId: "tx_ok",
          rawStatus: "PENDING",
        },
        { proxyConfigured: true },
      ),
    ).toBe("none");
  });

  it("runs a safe non-charging proxy + outbound IP + OAuth2 probe with zero retries and never leaks secrets or tokens", async () => {
    const calledUrls: string[] = [];
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calledUrls.push(`${init?.method ?? "GET"} ${url}`);
      if (url === "https://pix.croca.shop/auth/token") {
        const headers = init?.headers as Record<string, string>;
        expect(headers["x-proxy-secret"]).toBe("super_secret_proxy_key_999");
        return new Response(
          JSON.stringify({ token: "eyJhbGciOiJIUzI1NiJ9.super_secret_jwt_payload.sig" }),
          {
            status: 200,
            headers: {
              "content-type": "application/json",
              via: "1.1 Caddy",
              "cf-ray": "91234abcd-GRU",
            },
          },
        );
      }
      if (url.startsWith("https://cloudflare-dns.com/dns-query?name=pix.croca.shop")) {
        return new Response(
          JSON.stringify({ Answer: [{ type: 1, data: "189.11.181.165" }] }),
          { status: 200, headers: { "content-type": "application/dns-json" } },
        );
      }
      return new Response("unexpected", { status: 500 });
    });

    const probe = await runLiberPaySafeProbe({
      env: {
        LIBERPAY_CLIENT_ID: "lp_cid_private_001",
        LIBERPAY_CLIENT_SECRET: "lp_sk_private_secret_002",
        LIBERPAY_PROXY_URL: "https://pix.croca.shop",
        LIBERPAY_PROXY_SECRET: "super_secret_proxy_key_999",
      },
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    // Must NEVER call /payments/deposit (zero real charges) and must NEVER retry /auth/token
    expect(calledUrls.filter((u) => u.includes("/payments/deposit"))).toHaveLength(0);
    expect(calledUrls.filter((u) => u.includes("/auth/token"))).toHaveLength(1);

    expect(probe.proxy.configured).toBe(true);
    expect(probe.proxy.status).toBe("connected");
    expect(probe.proxy.proxyHost).toBe("pix.croca.shop");
    expect(probe.proxy.viaHeader).toBe("1.1 Caddy");
    expect(probe.proxy.requestId).toBe("91234abcd-GRU");
    expect(probe.outboundIp.ip).toBe("189.11.181.165");
    expect(probe.outboundIp.source).toBe("proxy_dns");
    expect(probe.oauth2.status).toBe("authenticated");
    expect(probe.oauth2.httpStatus).toBe(200);
    expect(probe.oauth2.errorLayer).toBe("none");
    expect(typeof probe.oauth2.latencyMs).toBe("number");

    // Zero leakage of token, client secret, client id, or proxy secret
    const serialized = JSON.stringify(probe);
    expect(serialized).not.toContain("super_secret_jwt_payload");
    expect(serialized).not.toContain("eyJhbGciOiJIUzI1NiJ9");
    expect(serialized).not.toContain("lp_sk_private_secret_002");
    expect(serialized).not.toContain("lp_cid_private_001");
    expect(serialized).not.toContain("super_secret_proxy_key_999");
  });

  it("identifies Hostinger proxy secret rejection separately from LiberPay OAuth2 failure", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === "https://pix.croca.shop/auth/token") {
        return new Response(JSON.stringify({ error: "unauthorized" }), {
          status: 401,
          headers: { "content-type": "application/json", via: "1.1 Caddy" },
        });
      }
      if (url.startsWith("https://cloudflare-dns.com/dns-query")) {
        return new Response(JSON.stringify({ Answer: [{ type: 1, data: "189.11.181.165" }] }), {
          status: 200,
        });
      }
      return new Response("unexpected", { status: 500 });
    });

    const probe = await runLiberPaySafeProbe({
      env: {
        LIBERPAY_CLIENT_ID: "cid",
        LIBERPAY_CLIENT_SECRET: "sec",
        LIBERPAY_PROXY_URL: "https://pix.croca.shop",
        LIBERPAY_PROXY_SECRET: "wrong_secret",
      },
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(probe.proxy.status).toBe("error");
    expect(probe.oauth2.status).toBe("proxy_blocked");
    expect(probe.oauth2.errorLayer).toBe("proxy");
    expect(probe.outboundIp.ip).toBe("189.11.181.165");
  });

  it("identifies direct egress IP when no proxy is configured and marks proxy as direct", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url === "https://api.liberpay.pro/auth/token") {
        return new Response(JSON.stringify({ error: "IP nao autorizado" }), {
          status: 403,
          headers: { "content-type": "application/json", "cf-ray": "ray-direct-403" },
        });
      }
      if (url === "https://api.ipify.org?format=json") {
        return new Response(JSON.stringify({ ip: "76.76.21.21" }), { status: 200 });
      }
      return new Response("unexpected", { status: 500 });
    });

    const probe = await runLiberPaySafeProbe({
      env: {
        LIBERPAY_CLIENT_ID: "cid",
        LIBERPAY_CLIENT_SECRET: "sec",
      },
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    expect(probe.proxy.status).toBe("direct");
    expect(probe.outboundIp.ip).toBe("76.76.21.21");
    expect(probe.outboundIp.source).toBe("direct_egress");
    expect(probe.oauth2.status).toBe("failed");
    expect(probe.oauth2.httpStatus).toBe(403);
    expect(probe.oauth2.errorLayer).toBe("auth");
    expect(probe.oauth2.requestId).toBe("ray-direct-403");
  });

  it("builds endpoint latency metrics, 4xx/5xx history, last failed charge, and sanitized support reports", async () => {
    const env = {
      LIBERPAY_CLIENT_ID: "cid",
      LIBERPAY_CLIENT_SECRET: "sec",
      LIBERPAY_PROXY_URL: "https://pix.croca.shop",
      LIBERPAY_PROXY_SECRET: "secret_proxy",
    };

    // Simulate historical calls recorded by the real payment router
    recordLiberPayDiagnostic({
      stage: "deposit_http_error",
      route: "POST /payments/deposit",
      orderCode: "PS111OLD422",
      transactionId: null,
      httpStatus: 422,
      requestId: "ray-422-old",
      latencyMs: 180,
      rawStatus: null,
      amount: 71.78,
      errorCode: "validation_error",
      errorMessage: "Dados inválidos para maria@exemplo.com CPF 529.982.247-25",
      acquirerMessage: null,
      responseKeys: ["error"],
    });

    recordLiberPayDiagnostic({
      stage: "status",
      route: "GET /payments/transactions/{id}/status?type=deposit",
      orderCode: "PS111OLD422",
      transactionId: "tx_status_404",
      httpStatus: 404,
      requestId: "ray-status-404",
      latencyMs: 95,
      rawStatus: null,
      amount: 71.78,
      errorCode: null,
      errorMessage: "Transaction not found",
      acquirerMessage: null,
      responseKeys: ["error"],
    });

    recordLiberPayDiagnostic({
      stage: "deposit_http_error",
      route: "POST /payments/deposit",
      orderCode: "PS2GD8632S",
      transactionId: "lp_tx_500_n2",
      httpStatus: 500,
      requestId: "ray-liberpay-500-latest",
      latencyMs: 420,
      rawStatus: "failed",
      amount: 71.78,
      errorCode: "internal_error",
      errorMessage: "Não foi possível processar a requisição neste momento.",
      acquirerMessage: "Adquirente N2 falhou com Bearer eyJhbGciOiJIUzI1NiJ9.leaked_tok",
      responseKeys: ["error"],
    });

    const summary = buildLiberPayDiagnosticsSummary({ env });

    // Error layer breakdown
    expect(summary.errorBreakdown.liberpay_api).toBe(2); // 422 deposit + 404 status
    expect(summary.errorBreakdown.acquirer).toBe(1); // 500 with transactionId + acquirerMessage (N2)
    expect(summary.errorBreakdown.proxy).toBe(0);
    expect(summary.errorBreakdown.auth).toBe(0);

    // 4xx and 5xx HTTP history (newest first)
    expect(summary.httpErrors).toHaveLength(3);
    expect(summary.httpErrors[0]?.httpStatus).toBe(500);
    expect(summary.httpErrors[0]?.httpClass).toBe("5xx");
    expect(summary.httpErrors[1]?.httpStatus).toBe(404);
    expect(summary.httpErrors[1]?.httpClass).toBe("4xx");
    expect(summary.httpErrors[2]?.httpStatus).toBe(422);
    expect(summary.httpErrors[2]?.httpClass).toBe("4xx");

    // Last failed charge
    expect(summary.lastFailedCharge?.orderCode).toBe("PS2GD8632S");
    expect(summary.lastFailedCharge?.transactionId).toBe("lp_tx_500_n2");
    expect(summary.lastFailedCharge?.httpStatus).toBe(500);
    expect(summary.lastFailedCharge?.requestId).toBe("ray-liberpay-500-latest");
    expect(summary.lastFailedCharge?.errorLayer).toBe("acquirer");
    expect(summary.verdict.layer).toBe("acquirer");
    expect(summary.verdict.severity).toBe("error");

    // Per-endpoint latency & status
    const depositEp = summary.endpoints.find((e) => e.key === "payments_deposit");
    expect(depositEp?.lastHttpStatus).toBe(500);
    expect(depositEp?.lastLatencyMs).toBe(420);
    expect(depositEp?.avgLatencyMs).toBe(300); // avg(180, 420)
    expect(depositEp?.lastRequestId).toBe("ray-liberpay-500-latest");

    const statusEp = summary.endpoints.find((e) => e.key === "transaction_status");
    expect(statusEp?.lastHttpStatus).toBe(404);
    expect(statusEp?.lastLatencyMs).toBe(95);
    expect(statusEp?.lastRequestId).toBe("ray-status-404");

    // Support report TXT and JSON exports
    const txt = formatLiberPaySupportReportText(summary);
    expect(txt).toContain("PS2GD8632S");
    expect(txt).toContain("ray-liberpay-500-latest");
    expect(txt).toContain("HTTP 500");
    expect(txt).toContain("HTTP 422");
    expect(txt).toContain("Adquirente");
    expect(txt).not.toContain("maria@exemplo.com");
    expect(txt).not.toContain("529.982.247-25");
    expect(txt).not.toContain("leaked_tok");
    expect(txt).not.toContain("secret_proxy");

    const jsonStr = buildLiberPaySupportReportJson(summary);
    const parsedJson = JSON.parse(jsonStr) as Record<string, unknown>;
    expect(parsedJson["proxyConfigured"]).toBe(true);
    expect(jsonStr).not.toContain("maria@exemplo.com");
    expect(jsonStr).not.toContain("529.982.247-25");
    expect(jsonStr).not.toContain("leaked_tok");
    expect(jsonStr).not.toContain("secret_proxy");
  });
});
