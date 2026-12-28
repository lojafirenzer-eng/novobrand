// Server-side LiberPay diagnostics engine, error layer classifier, safe non-charging
// health probe (proxy + outbound IP + OAuth2), and PII-free support report exporter.
//
// Guarantees:
// - NEVER creates real Pix charges (never calls POST /payments/deposit).
// - NEVER performs automatic retries (single attempt per probe).
// - NEVER returns, logs, or persists tokens, client secrets, proxy secrets, CPFs, emails, or documents.
// - Does NOT alter orders, payments, or active checkout gateway behavior.

import {
  extractLiberPayErrorDetails,
  extractLiberPayToken,
  getLiberPayDiagnostics,
  isLiberPayProxyUnauthorizedMessage,
  parseLiberPayResponseBody,
  sanitizeDiagnosticText,
  type LiberPayDiagnosticEntry,
} from "@/lib/liberpay";
import {
  getPaymentGatewaysStatus,
  getProviderConfig,
  type LiberPayConfig,
} from "@/lib/payment-config";
import { getRuntimeEnvMap } from "@/lib/recovery/edge-crypto";

import {
  ERROR_LAYER_LABELS,
  buildLiberPaySupportReportJson,
  formatLiberPaySupportReportText,
  type LiberPayClassifiedEntry,
  type LiberPayDiagnosticVerdict,
  type LiberPayDiagnosticsSummary,
  type LiberPayEndpointMetric,
  type LiberPayErrorBreakdown,
  type LiberPayErrorLayer,
  type LiberPayHttpClass,
  type LiberPayLastFailedCharge,
  type LiberPayOAuthStatus,
  type LiberPayOutboundIpStatus,
  type LiberPayProbeSnapshot,
  type LiberPayProxyStatus,
} from "@/lib/liberpay-diagnostics-shared";

export {
  ERROR_LAYER_LABELS,
  buildLiberPaySupportReportJson,
  formatLiberPaySupportReportText,
  type LiberPayClassifiedEntry,
  type LiberPayDiagnosticVerdict,
  type LiberPayDiagnosticsSummary,
  type LiberPayEndpointMetric,
  type LiberPayErrorBreakdown,
  type LiberPayErrorLayer,
  type LiberPayHttpClass,
  type LiberPayLastFailedCharge,
  type LiberPayOAuthStatus,
  type LiberPayOutboundIpStatus,
  type LiberPayProbeSnapshot,
  type LiberPayProxyStatus,
};

const IPV4_RE =
  /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
const IPV6_RE = /^[0-9a-f:]{3,45}$/i;
const SAFE_HOSTNAME_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

function isValidPublicIp(value: string | null | undefined): string | null {
  const trimmed = (value || "").trim();
  if (!trimmed) return null;
  if (IPV4_RE.test(trimmed)) return trimmed;
  if (trimmed.includes(":") && IPV6_RE.test(trimmed)) return trimmed;
  return null;
}

export function getHttpClass(httpStatus: number): LiberPayHttpClass {
  if (httpStatus >= 200 && httpStatus < 300) return "2xx";
  if (httpStatus >= 400 && httpStatus < 500) return "4xx";
  if (httpStatus >= 500) return "5xx";
  return "network";
}

const isProxyUnauthorizedMessage = isLiberPayProxyUnauthorizedMessage;

/**
 * Separates every LiberPay diagnostic entry into one of 4 failure domains
 * (proxy, auth, liberpay_api, acquirer) or "none" when healthy.
 */
export function classifyLiberPayErrorLayer(
  entry: Pick<
    LiberPayDiagnosticEntry,
    "stage" | "httpStatus" | "errorMessage" | "acquirerMessage" | "requestId" | "transactionId" | "rawStatus"
  >,
  options: { proxyConfigured?: boolean } = {},
): LiberPayErrorLayer {
  const proxyConfigured = Boolean(options.proxyConfigured);
  const status = Number(entry.httpStatus || 0);
  const combinedMsg = `${entry.errorMessage ?? ""} ${entry.acquirerMessage ?? ""}`.trim();

  if (entry.stage === "created") return "none";

  if (
    entry.stage === "acquirer_failed" ||
    entry.stage === "missing_qr" ||
    entry.stage === "invalid_qr"
  ) {
    return "acquirer";
  }

  if (entry.stage === "network") {
    return proxyConfigured ? "proxy" : "liberpay_api";
  }

  if (entry.stage === "auth") {
    if (status === 0) return proxyConfigured ? "proxy" : "liberpay_api";
    if (proxyConfigured && status === 401 && isProxyUnauthorizedMessage(entry.errorMessage)) {
      return "proxy";
    }
    if (proxyConfigured && (status === 502 || status === 503 || status === 504) && !entry.requestId) {
      return "proxy";
    }
    if (status === 401 || status === 403 || status === 400 || status === 422) {
      return "auth";
    }
    return status >= 500 ? "liberpay_api" : "auth";
  }

  if (entry.stage === "deposit_http_error") {
    if (status === 0) return proxyConfigured ? "proxy" : "liberpay_api";
    if (proxyConfigured && status === 401 && isProxyUnauthorizedMessage(entry.errorMessage)) {
      return "proxy";
    }
    if (proxyConfigured && (status === 502 || status === 503 || status === 504) && !entry.requestId) {
      return "proxy";
    }
    if (status === 401 || status === 403) {
      return "auth";
    }
    if (
      Boolean(entry.acquirerMessage) ||
      Boolean(entry.transactionId) ||
      /adquirente|acquirer|\bn2\b|\bpsp\b/i.test(combinedMsg)
    ) {
      return "acquirer";
    }
    return "liberpay_api";
  }

  if (entry.stage === "status") {
    if (status === 0) return proxyConfigured ? "proxy" : "liberpay_api";
    if (proxyConfigured && status === 401 && isProxyUnauthorizedMessage(entry.errorMessage)) {
      return "proxy";
    }
    if (proxyConfigured && (status === 502 || status === 503 || status === 504) && !entry.requestId) {
      return "proxy";
    }
    if (status === 401 || status === 403) return "auth";
    if (status >= 400) return "liberpay_api";
    return "none";
  }

  return "liberpay_api";
}

let lastProbeSnapshot: LiberPayProbeSnapshot | null = null;

export function getLastLiberPayProbe(): LiberPayProbeSnapshot | null {
  return lastProbeSnapshot;
}

export function clearLiberPayProbeStateForTests(): void {
  lastProbeSnapshot = null;
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function resolveProxyHostIpViaDoh(
  hostname: string,
  fetchImpl: typeof fetch,
): Promise<string | null> {
  if (!SAFE_HOSTNAME_RE.test(hostname)) return null;
  try {
    const res = await fetchWithTimeout(
      fetchImpl,
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=A`,
      {
        method: "GET",
        headers: { accept: "application/dns-json" },
      },
      2500,
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { Answer?: Array<{ type?: number; data?: string }> };
    if (!Array.isArray(data?.Answer)) return null;
    for (const ans of data.Answer) {
      if (ans?.type === 1 && typeof ans.data === "string") {
        const valid = isValidPublicIp(ans.data);
        if (valid) return valid;
      }
    }
    return null;
  } catch {
    return null;
  }
}

async function resolveDirectOutboundIp(fetchImpl: typeof fetch): Promise<string | null> {
  try {
    const res = await fetchWithTimeout(
      fetchImpl,
      "https://api.ipify.org?format=json",
      { method: "GET", headers: { accept: "application/json" } },
      2500,
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { ip?: string };
    return isValidPublicIp(data?.ip);
  } catch {
    return null;
  }
}

function extractRequestId(headers: Headers): string | null {
  const raw = headers.get("x-request-id") || headers.get("cf-ray") || "";
  const cleaned = sanitizeDiagnosticText(raw, 80);
  return cleaned || null;
}

function extractViaHeader(headers: Headers): string | null {
  const raw = headers.get("via") || headers.get("server") || "";
  const cleaned = sanitizeDiagnosticText(raw, 60);
  return cleaned || null;
}

function extractOutboundIpHeader(headers: Headers): string | null {
  const candidates = [
    headers.get("x-outbound-ip"),
    headers.get("x-proxy-ip"),
    headers.get("x-egress-ip"),
  ];
  for (const c of candidates) {
    const valid = isValidPublicIp(c);
    if (valid) return valid;
  }
  return null;
}

/**
 * Executes ONE safe, non-charging diagnostic probe:
 * - Resolves outbound IP (proxy DNS / header / direct egress)
 * - Tests Hostinger proxy connectivity and OAuth2 POST /auth/token (single attempt, zero retries)
 * - Immediately discards any received OAuth2 token in memory (never stored, logged, or returned)
 * - NEVER calls POST /payments/deposit (zero real charges)
 */
export async function runLiberPaySafeProbe(options: {
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
} = {}): Promise<LiberPayProbeSnapshot> {
  const env = options.env ?? getRuntimeEnvMap();
  const fetchImpl = options.fetchImpl ?? fetch;
  const checkedAt = new Date().toISOString();

  let cfg: LiberPayConfig | null = null;
  let configError = "";
  try {
    const rawCfg = getProviderConfig("liberpay", env);
    if (rawCfg && rawCfg.provider === "liberpay") cfg = rawCfg;
  } catch (err) {
    configError = sanitizeDiagnosticText(err instanceof Error ? err.message : "Configuração inválida", 160);
  }

  if (!cfg) {
    const snapshot: LiberPayProbeSnapshot = {
      checkedAt,
      proxy: {
        configured: false,
        proxyHost: null,
        secretConfigured: false,
        status: "unconfigured",
        httpStatus: null,
        latencyMs: null,
        viaHeader: null,
        requestId: null,
        message: configError || "Credenciais da LiberPay não configuradas no servidor.",
        checkedAt,
      },
      outboundIp: {
        ip: isValidPublicIp(env["LIBERPAY_OUTBOUND_IP"]),
        source: isValidPublicIp(env["LIBERPAY_OUTBOUND_IP"]) ? "env_configured" : "unknown",
        label: isValidPublicIp(env["LIBERPAY_OUTBOUND_IP"])
          ? "IP informado em LIBERPAY_OUTBOUND_IP"
          : "Não identificado (gateway não configurada)",
        checkedAt,
      },
      oauth2: {
        configured: false,
        authMode: null,
        status: "unconfigured",
        httpStatus: null,
        latencyMs: null,
        requestId: null,
        errorLayer: "auth",
        message: configError || "Configure LIBERPAY_CLIENT_ID e LIBERPAY_CLIENT_SECRET em Settings → Secrets.",
        checkedAt,
      },
    };
    lastProbeSnapshot = snapshot;
    return snapshot;
  }

  const proxyConfigured = Boolean(cfg.proxyConfigured);
  const proxyHost = proxyConfigured
    ? (() => {
        try {
          return new URL(cfg.apiBaseUrl).hostname;
        } catch {
          return null;
        }
      })()
    : null;

  const envOutboundIp = isValidPublicIp(env["LIBERPAY_OUTBOUND_IP"]);

  // Single non-charging OAuth2 token exchange + parallel IP lookup (zero retries).
  const ipLookupPromise: Promise<{ ip: string | null; source: LiberPayOutboundIpStatus["source"]; label: string }> =
    proxyConfigured && proxyHost
      ? resolveProxyHostIpViaDoh(proxyHost, fetchImpl).then((dnsIp) => {
          if (dnsIp) {
            return {
              ip: dnsIp,
              source: "proxy_dns" as const,
              label: `IP de saída do proxy Hostinger (DNS de ${proxyHost})`,
            };
          }
          if (envOutboundIp) {
            return {
              ip: envOutboundIp,
              source: "env_configured" as const,
              label: "IP configurado em LIBERPAY_OUTBOUND_IP",
            };
          }
          return {
            ip: null,
            source: "unknown" as const,
            label: `Não foi possível resolver o IP de ${proxyHost}`,
          };
        })
      : resolveDirectOutboundIp(fetchImpl).then((directIp) => {
          if (directIp) {
            return {
              ip: directIp,
              source: "direct_egress" as const,
              label: "IP de saída direto do servidor (sem proxy)",
            };
          }
          if (envOutboundIp) {
            return {
              ip: envOutboundIp,
              source: "env_configured" as const,
              label: "IP configurado em LIBERPAY_OUTBOUND_IP",
            };
          }
          return {
            ip: null,
            source: "unknown" as const,
            label: "IP de saída direto não identificado nesta execução",
          };
        });

  const authStartedAt = Date.now();
  let authHttpStatus: number | null = null;
  let authLatencyMs: number | null = null;
  let authRequestId: string | null = null;
  let viaHeader: string | null = null;
  let headerOutboundIp: string | null = null;
  let hasToken = false;
  let apiErrorMessage = "";
  let networkError = "";

  try {
    const res = await fetchWithTimeout(
      fetchImpl,
      `${cfg.apiBaseUrl}/auth/token`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json",
          ...(cfg.proxySecret ? { "x-proxy-secret": cfg.proxySecret } : {}),
        },
        body: JSON.stringify({
          client_id: cfg.clientId,
          client_secret: cfg.clientSecret,
        }),
      },
      8000,
    );
    authLatencyMs = Math.max(0, Date.now() - authStartedAt);
    authHttpStatus = res.status;
    authRequestId = extractRequestId(res.headers);
    viaHeader = extractViaHeader(res.headers);
    headerOutboundIp = extractOutboundIpHeader(res.headers);

    const rawText = await res.text().catch(() => "");
    const parsed = parseLiberPayResponseBody(rawText);
    const data = (parsed && typeof parsed === "object" ? parsed : {}) as Record<string, unknown>;
    // Inspect token presence strictly as a boolean and immediately discard the token string.
    hasToken = res.ok && extractLiberPayToken(data).length > 0;
    if (!hasToken) {
      const details = extractLiberPayErrorDetails(data);
      apiErrorMessage = details.message || (typeof data["error"] === "string" ? sanitizeDiagnosticText(data["error"], 160) : "");
    }
  } catch (err) {
    authLatencyMs = Math.max(0, Date.now() - authStartedAt);
    networkError = sanitizeDiagnosticText(err instanceof Error ? err.message : "Falha de rede ao conectar", 160);
  }

  const resolvedIp = await ipLookupPromise;
  const outboundIp: LiberPayOutboundIpStatus = headerOutboundIp
    ? {
        ip: headerOutboundIp,
        source: "proxy_header",
        label: "IP reportado pelo cabeçalho do proxy Hostinger",
        checkedAt,
      }
    : {
        ip: resolvedIp.ip,
        source: resolvedIp.source,
        label: resolvedIp.label,
        checkedAt,
      };

  // Distinguish Proxy Hostinger failure vs OAuth2 Auth failure vs LiberPay API 5xx
  const proxyRejectedSecret =
    proxyConfigured && authHttpStatus === 401 && isProxyUnauthorizedMessage(apiErrorMessage);
  const proxyBadGateway =
    proxyConfigured &&
    (networkError !== "" ||
      ((authHttpStatus === 502 || authHttpStatus === 503 || authHttpStatus === 504) && !authRequestId));

  let proxyStatus: LiberPayProxyStatus;
  if (!proxyConfigured) {
    proxyStatus = {
      configured: false,
      proxyHost: null,
      secretConfigured: false,
      status: "direct",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      viaHeader,
      requestId: authRequestId,
      message: "Conexão direta com a API LiberPay (LIBERPAY_PROXY_URL não configurado).",
      checkedAt,
    };
  } else if (networkError) {
    proxyStatus = {
      configured: true,
      proxyHost,
      secretConfigured: Boolean(cfg.proxySecret),
      status: "error",
      httpStatus: 0,
      latencyMs: authLatencyMs,
      viaHeader,
      requestId: authRequestId,
      message: `Proxy Hostinger inacessível (${proxyHost}): ${networkError}`,
      checkedAt,
    };
  } else if (proxyRejectedSecret) {
    proxyStatus = {
      configured: true,
      proxyHost,
      secretConfigured: Boolean(cfg.proxySecret),
      status: "error",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      viaHeader,
      requestId: authRequestId,
      message: `Proxy Hostinger rejeitou x-proxy-secret (HTTP 401). Confira LIBERPAY_PROXY_SECRET.`,
      checkedAt,
    };
  } else if (proxyBadGateway) {
    proxyStatus = {
      configured: true,
      proxyHost,
      secretConfigured: Boolean(cfg.proxySecret),
      status: "error",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      viaHeader,
      requestId: authRequestId,
      message: `Proxy Hostinger retornou HTTP ${authHttpStatus} ao encaminhar para a LiberPay.`,
      checkedAt,
    };
  } else {
    proxyStatus = {
      configured: true,
      proxyHost,
      secretConfigured: Boolean(cfg.proxySecret),
      status: "connected",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      viaHeader,
      requestId: authRequestId,
      message: viaHeader
        ? `Proxy Hostinger respondendo (${proxyHost} · ${viaHeader}).`
        : `Proxy Hostinger respondendo (${proxyHost}).`,
      checkedAt,
    };
  }

  let oauth2: LiberPayOAuthStatus;
  if (hasToken) {
    oauth2 = {
      configured: true,
      authMode: cfg.authMode,
      status: "authenticated",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      requestId: authRequestId,
      errorLayer: "none",
      message: "Token OAuth2 emitido com sucesso pela LiberPay (descartado sem armazenamento).",
      checkedAt,
    };
  } else if (proxyRejectedSecret || proxyBadGateway) {
    oauth2 = {
      configured: true,
      authMode: cfg.authMode,
      status: "proxy_blocked",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      requestId: authRequestId,
      errorLayer: "proxy",
      message: "Autenticação OAuth2 não alcançou a LiberPay devido a falha no proxy Hostinger.",
      checkedAt,
    };
  } else if (networkError) {
    oauth2 = {
      configured: true,
      authMode: cfg.authMode,
      status: "failed",
      httpStatus: 0,
      latencyMs: authLatencyMs,
      requestId: null,
      errorLayer: "liberpay_api",
      message: `Falha de rede ao chamar POST /auth/token: ${networkError}`,
      checkedAt,
    };
  } else {
    const isServerErr = (authHttpStatus ?? 0) >= 500;
    const isIpBlock = authHttpStatus === 403;
    oauth2 = {
      configured: true,
      authMode: cfg.authMode,
      status: "failed",
      httpStatus: authHttpStatus,
      latencyMs: authLatencyMs,
      requestId: authRequestId,
      errorLayer: isServerErr ? "liberpay_api" : "auth",
      message: isIpBlock
        ? `IP recusado ou acesso negado na LiberPay (HTTP 403${apiErrorMessage ? `: ${apiErrorMessage}` : ""}).`
        : apiErrorMessage
          ? `POST /auth/token retornou HTTP ${authHttpStatus}: ${apiErrorMessage}`
          : `POST /auth/token retornou HTTP ${authHttpStatus ?? "erro"}.`,
      checkedAt,
    };
  }

  const snapshot: LiberPayProbeSnapshot = {
    checkedAt,
    proxy: proxyStatus,
    outboundIp,
    oauth2,
  };
  lastProbeSnapshot = snapshot;
  return snapshot;
}

function classifyEndpointKey(
  entry: LiberPayDiagnosticEntry,
): LiberPayEndpointMetric["key"] {
  const route = (entry.route || "").toLowerCase();
  if (entry.stage === "auth" || route.includes("/auth/token")) return "auth_token";
  if (entry.stage === "status" || route.includes("/status")) return "transaction_status";
  return "payments_deposit";
}

function computeVerdict(params: {
  configured: boolean;
  proxy: LiberPayProxyStatus;
  oauth2: LiberPayOAuthStatus;
  lastFailedCharge: LiberPayLastFailedCharge | null;
  errorBreakdown: LiberPayErrorBreakdown;
  recentEntries: LiberPayClassifiedEntry[];
}): LiberPayDiagnosticVerdict {
  const { configured, proxy, oauth2, lastFailedCharge, errorBreakdown, recentEntries } = params;

  if (!configured) {
    return {
      layer: "auth",
      severity: "error",
      title: "Credenciais da LiberPay pendentes",
      summary: "Configure LIBERPAY_CLIENT_ID e LIBERPAY_CLIENT_SECRET em Settings → Secrets para ativar o Pix.",
    };
  }

  if (proxy.status === "error") {
    return {
      layer: "proxy",
      severity: "error",
      title: "Falha localizada no Proxy Hostinger",
      summary: proxy.message,
    };
  }

  if (oauth2.status === "failed") {
    return {
      layer: oauth2.errorLayer === "liberpay_api" ? "liberpay_api" : "auth",
      severity: "error",
      title:
        oauth2.errorLayer === "liberpay_api"
          ? "Instabilidade na API LiberPay (/auth/token)"
          : "Falha localizada na Autenticação OAuth2",
      summary: oauth2.message,
    };
  }

  // Check if the most recent transaction entry is a failure or success
  const latestDeposit = recentEntries.find((e) => classifyEndpointKey(e) === "payments_deposit");
  if (latestDeposit && latestDeposit.errorLayer !== "none") {
    const layer = latestDeposit.errorLayer;
    if (layer === "acquirer") {
      return {
        layer: "acquirer",
        severity: "error",
        title: "Falha localizada no Adquirente (ex.: N2)",
        summary:
          latestDeposit.acquirerMessage ||
          latestDeposit.errorMessage ||
          `A última cobrança (${latestDeposit.orderCode}) chegou à LiberPay, mas foi rejeitada pelo adquirente.`,
      };
    }
    if (layer === "liberpay_api") {
      return {
        layer: "liberpay_api",
        severity: "error",
        title: `Falha localizada na API LiberPay (HTTP ${latestDeposit.httpStatus || "erro"})`,
        summary:
          latestDeposit.errorMessage ||
          `A última chamada POST /payments/deposit (${latestDeposit.orderCode}) retornou HTTP ${latestDeposit.httpStatus}.`,
      };
    }
    if (layer === "auth") {
      return {
        layer: "auth",
        severity: "error",
        title: `Falha de Autenticação / Permissão (HTTP ${latestDeposit.httpStatus})`,
        summary:
          latestDeposit.errorMessage ||
          "Verifique credenciais OAuth2 e IP autorizado no painel da LiberPay.",
      };
    }
    return {
      layer: "proxy",
      severity: "error",
      title: "Falha de comunicação no Proxy Hostinger",
      summary: latestDeposit.errorMessage || "Não foi possível completar o encaminhamento até a LiberPay.",
    };
  }

  if (oauth2.status === "authenticated" && (!lastFailedCharge || (latestDeposit && latestDeposit.stage === "created"))) {
    return {
      layer: "none",
      severity: "ok",
      title: "Proxy e Autenticação OAuth2 operacionais",
      summary:
        latestDeposit && latestDeposit.stage === "created"
          ? `Última cobrança (${latestDeposit.orderCode}) gerada com sucesso em ${latestDeposit.latencyMs ?? 0}ms.`
          : "Conexão validada sem gerar cobranças. Nenhuma falha ativa detectada.",
    };
  }

  const totalErrors =
    errorBreakdown.proxy + errorBreakdown.auth + errorBreakdown.liberpay_api + errorBreakdown.acquirer;
  if (totalErrors > 0 && lastFailedCharge) {
    return {
      layer: lastFailedCharge.errorLayer,
      severity: "warning",
      title: `Última falha registrada em ${ERROR_LAYER_LABELS[lastFailedCharge.errorLayer]}`,
      summary: `${lastFailedCharge.orderCode} · HTTP ${lastFailedCharge.httpStatus || "—"} · ${lastFailedCharge.message}`,
    };
  }

  return {
    layer: "none",
    severity: "ok",
    title: "Pronto para diagnóstico seguro",
    summary:
      "Clique em “Executar diagnóstico seguro” para testar proxy Hostinger, IP de saída e OAuth2 sem gerar cobranças reais.",
  };
}

/**
 * Builds the complete, PII-free, secret-free diagnostic summary for the Gateways admin tab.
 */
export function buildLiberPayDiagnosticsSummary(options: {
  env?: Record<string, string | undefined>;
  diagnostics?: LiberPayDiagnosticEntry[];
  probe?: LiberPayProbeSnapshot | null;
} = {}): LiberPayDiagnosticsSummary {
  const env = options.env ?? getRuntimeEnvMap();
  const gatewaysStatus = getPaymentGatewaysStatus(env);
  const lpStatus = gatewaysStatus.providers.liberpay;
  const proxyConfigured = Boolean(lpStatus.proxyConfigured);
  const apiBaseUrl = lpStatus.apiBaseUrl ?? "https://api.liberpay.pro";
  const rawDiagnostics = options.diagnostics ?? getLiberPayDiagnostics();
  const probe = options.probe !== undefined ? options.probe : getLastLiberPayProbe();

  const recentEntries: LiberPayClassifiedEntry[] = rawDiagnostics.map((entry) => ({
    ...entry,
    errorLayer: classifyLiberPayErrorLayer(entry, { proxyConfigured }),
    httpClass: getHttpClass(entry.httpStatus),
  }));

  const errorBreakdown: LiberPayErrorBreakdown = {
    auth: 0,
    proxy: 0,
    liberpay_api: 0,
    acquirer: 0,
  };
  for (const entry of recentEntries) {
    if (entry.errorLayer === "auth") errorBreakdown.auth += 1;
    else if (entry.errorLayer === "proxy") errorBreakdown.proxy += 1;
    else if (entry.errorLayer === "liberpay_api") errorBreakdown.liberpay_api += 1;
    else if (entry.errorLayer === "acquirer") errorBreakdown.acquirer += 1;
  }

  // Strictly 4xx and 5xx HTTP errors (newest first, preserving order from getLiberPayDiagnostics)
  const httpErrors = recentEntries.filter((e) => e.httpClass === "4xx" || e.httpClass === "5xx");

  // Most recent failed charge attempt (deposit failure or auth failure during checkout)
  const lastFailEntry =
    recentEntries.find(
      (e) =>
        e.errorLayer !== "none" &&
        (classifyEndpointKey(e) === "payments_deposit" || (classifyEndpointKey(e) === "auth_token" && e.amount > 0)),
    ) ?? null;

  const lastFailedCharge: LiberPayLastFailedCharge | null = lastFailEntry
    ? {
        timestamp: lastFailEntry.timestamp,
        orderCode: lastFailEntry.orderCode,
        transactionId: lastFailEntry.transactionId,
        amount: lastFailEntry.amount,
        route: lastFailEntry.route || "POST /payments/deposit",
        httpStatus: lastFailEntry.httpStatus,
        latencyMs: typeof lastFailEntry.latencyMs === "number" ? lastFailEntry.latencyMs : null,
        requestId: lastFailEntry.requestId ?? null,
        rawStatus: lastFailEntry.rawStatus,
        errorLayer: lastFailEntry.errorLayer,
        errorCode: lastFailEntry.errorCode,
        message:
          lastFailEntry.acquirerMessage ||
          lastFailEntry.errorMessage ||
          `Falha em ${ERROR_LAYER_LABELS[lastFailEntry.errorLayer]} (HTTP ${lastFailEntry.httpStatus || "—"})`,
        acquirerMessage: lastFailEntry.acquirerMessage,
      }
    : null;

  let proxyHost: string | null = null;
  if (proxyConfigured && lpStatus.apiBaseUrl) {
    try {
      proxyHost = new URL(lpStatus.apiBaseUrl).hostname;
    } catch {
      proxyHost = null;
    }
  }

  const envOutboundIp = isValidPublicIp(env["LIBERPAY_OUTBOUND_IP"]);

  const proxy: LiberPayProxyStatus = probe?.proxy ?? {
    configured: proxyConfigured,
    proxyHost,
    secretConfigured: Boolean(env["LIBERPAY_PROXY_SECRET"]?.trim()),
    status: !lpStatus.configured ? "unconfigured" : proxyConfigured ? "not_tested" : "direct",
    httpStatus: null,
    latencyMs: null,
    viaHeader: null,
    requestId: null,
    message: !lpStatus.configured
      ? "Credenciais da LiberPay não configuradas."
      : proxyConfigured
        ? `Proxy configurado (${proxyHost ?? apiBaseUrl}). Execute o diagnóstico seguro para validar conexão.`
        : "Conexão direta com a API LiberPay (LIBERPAY_PROXY_URL não definido).",
    checkedAt: null,
  };

  const outboundIp: LiberPayOutboundIpStatus = probe?.outboundIp ?? {
    ip: envOutboundIp,
    source: envOutboundIp ? "env_configured" : "unknown",
    label: envOutboundIp
      ? "IP configurado em LIBERPAY_OUTBOUND_IP"
      : "Execute o diagnóstico seguro para identificar o IP de saída",
    checkedAt: null,
  };

  const latestAuthDiag = recentEntries.find((e) => classifyEndpointKey(e) === "auth_token") ?? null;
  const oauth2: LiberPayOAuthStatus = probe?.oauth2 ?? {
    configured: lpStatus.configured,
    authMode: lpStatus.authMode,
    status: !lpStatus.configured
      ? "unconfigured"
      : latestAuthDiag && latestAuthDiag.errorLayer !== "none"
        ? latestAuthDiag.errorLayer === "proxy"
          ? "proxy_blocked"
          : "failed"
        : "not_tested",
    httpStatus: latestAuthDiag ? latestAuthDiag.httpStatus : null,
    latencyMs: latestAuthDiag && typeof latestAuthDiag.latencyMs === "number" ? latestAuthDiag.latencyMs : null,
    requestId: latestAuthDiag?.requestId ?? null,
    errorLayer: latestAuthDiag ? latestAuthDiag.errorLayer : "none",
    message: !lpStatus.configured
      ? "Configure LIBERPAY_CLIENT_ID e LIBERPAY_CLIENT_SECRET."
      : latestAuthDiag && latestAuthDiag.errorLayer !== "none"
        ? latestAuthDiag.errorMessage || `Última chamada /auth/token retornou HTTP ${latestAuthDiag.httpStatus}.`
        : "Execute o diagnóstico seguro para testar POST /auth/token sem gerar cobranças.",
    checkedAt: latestAuthDiag?.timestamp ?? null,
  };

  const depositRoute = `POST ${lpStatus.pixCreatePath ?? "/payments/deposit"}`;
  const statusRoute = "GET /payments/transactions/{id}/status?type=deposit";

  const buildEndpointMetric = (
    key: LiberPayEndpointMetric["key"],
    route: string,
    label: string,
  ): LiberPayEndpointMetric => {
    const matching = recentEntries.filter((e) => classifyEndpointKey(e) === key);
    const latencies = matching
      .map((e) => e.latencyMs)
      .filter((n): n is number => typeof n === "number" && Number.isFinite(n));
    const latest = matching[0] ?? null;

    if (key === "auth_token" && probe?.oauth2.checkedAt) {
      const probeIsNewer = !latest || probe.oauth2.checkedAt >= latest.timestamp;
      if (probeIsNewer) {
        const allLatencies =
          typeof probe.oauth2.latencyMs === "number" ? [probe.oauth2.latencyMs, ...latencies] : latencies;
        const avg = allLatencies.length
          ? Math.round(allLatencies.reduce((sum, v) => sum + v, 0) / allLatencies.length)
          : null;
        return {
          key,
          route,
          label,
          lastHttpStatus: probe.oauth2.httpStatus,
          lastLatencyMs: probe.oauth2.latencyMs,
          avgLatencyMs: avg,
          lastRequestId: probe.oauth2.requestId,
          lastErrorLayer: probe.oauth2.errorLayer,
          lastCheckedAt: probe.oauth2.checkedAt,
          callsCount: matching.length + 1,
          errorCount:
            matching.filter((e) => e.errorLayer !== "none").length +
            (probe.oauth2.errorLayer !== "none" ? 1 : 0),
        };
      }
    }

    const avgLatencyMs = latencies.length
      ? Math.round(latencies.reduce((sum, v) => sum + v, 0) / latencies.length)
      : null;

    return {
      key,
      route,
      label,
      lastHttpStatus: latest ? latest.httpStatus : null,
      lastLatencyMs: latest && typeof latest.latencyMs === "number" ? latest.latencyMs : null,
      avgLatencyMs,
      lastRequestId: latest?.requestId ?? null,
      lastErrorLayer: latest ? latest.errorLayer : "none",
      lastCheckedAt: latest?.timestamp ?? null,
      callsCount: matching.length,
      errorCount: matching.filter((e) => e.errorLayer !== "none").length,
    };
  };

  const endpoints: LiberPayEndpointMetric[] = [
    buildEndpointMetric("auth_token", "POST /auth/token", "Autenticação OAuth2"),
    buildEndpointMetric("payments_deposit", depositRoute, "Criação de Cobrança Pix"),
    buildEndpointMetric("transaction_status", statusRoute, "Consulta de Status Pix"),
  ];

  const verdict = computeVerdict({
    configured: lpStatus.configured,
    proxy,
    oauth2,
    lastFailedCharge,
    errorBreakdown,
    recentEntries,
  });

  return {
    generatedAt: new Date().toISOString(),
    apiBaseUrl,
    proxyConfigured,
    probe,
    proxy,
    outboundIp,
    oauth2,
    endpoints,
    errorBreakdown,
    httpErrors,
    recentEntries,
    lastFailedCharge,
    verdict,
  };
}
