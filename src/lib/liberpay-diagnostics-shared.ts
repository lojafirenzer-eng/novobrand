// Client-safe shared types and PII-free support report formatter for the LiberPay
// diagnostics panel. Contains zero server-only imports, zero secrets, and zero env reads.

import type { LiberPayDiagnosticEntry } from "@/lib/liberpay";

export type LiberPayErrorLayer = "none" | "proxy" | "auth" | "liberpay_api" | "acquirer";
export type LiberPayHttpClass = "2xx" | "4xx" | "5xx" | "network";

export type LiberPayClassifiedEntry = LiberPayDiagnosticEntry & {
  errorLayer: LiberPayErrorLayer;
  httpClass: LiberPayHttpClass;
};

export type LiberPayProxyStatus = {
  configured: boolean;
  proxyHost: string | null;
  secretConfigured: boolean;
  status: "connected" | "error" | "direct" | "unconfigured" | "not_tested";
  httpStatus: number | null;
  latencyMs: number | null;
  viaHeader: string | null;
  requestId: string | null;
  message: string;
  checkedAt: string | null;
};

export type LiberPayOutboundIpStatus = {
  ip: string | null;
  source: "proxy_header" | "proxy_dns" | "env_configured" | "direct_egress" | "unknown";
  label: string;
  checkedAt: string | null;
};

export type LiberPayOAuthStatus = {
  configured: boolean;
  authMode: string | null;
  status: "authenticated" | "failed" | "proxy_blocked" | "unconfigured" | "not_tested";
  httpStatus: number | null;
  latencyMs: number | null;
  requestId: string | null;
  errorLayer: LiberPayErrorLayer;
  message: string;
  checkedAt: string | null;
};

export type LiberPayEndpointMetric = {
  key: "auth_token" | "payments_deposit" | "transaction_status";
  route: string;
  label: string;
  lastHttpStatus: number | null;
  lastLatencyMs: number | null;
  avgLatencyMs: number | null;
  lastRequestId: string | null;
  lastErrorLayer: LiberPayErrorLayer;
  lastCheckedAt: string | null;
  callsCount: number;
  errorCount: number;
};

export type LiberPayLastFailedCharge = {
  timestamp: string;
  orderCode: string;
  transactionId: string | null;
  amount: number;
  route: string;
  httpStatus: number;
  latencyMs: number | null;
  requestId: string | null;
  rawStatus: string | null;
  errorLayer: LiberPayErrorLayer;
  errorCode: string | null;
  message: string;
  acquirerMessage: string | null;
};

export type LiberPayErrorBreakdown = {
  auth: number;
  proxy: number;
  liberpay_api: number;
  acquirer: number;
};

export type LiberPayDiagnosticVerdict = {
  layer: LiberPayErrorLayer;
  severity: "ok" | "warning" | "error";
  title: string;
  summary: string;
};

export type LiberPayProbeSnapshot = {
  checkedAt: string;
  proxy: LiberPayProxyStatus;
  outboundIp: LiberPayOutboundIpStatus;
  oauth2: LiberPayOAuthStatus;
};

export type LiberPayDiagnosticsSummary = {
  generatedAt: string;
  apiBaseUrl: string;
  proxyConfigured: boolean;
  probe: LiberPayProbeSnapshot | null;
  proxy: LiberPayProxyStatus;
  outboundIp: LiberPayOutboundIpStatus;
  oauth2: LiberPayOAuthStatus;
  endpoints: LiberPayEndpointMetric[];
  errorBreakdown: LiberPayErrorBreakdown;
  httpErrors: LiberPayClassifiedEntry[];
  recentEntries: LiberPayClassifiedEntry[];
  lastFailedCharge: LiberPayLastFailedCharge | null;
  verdict: LiberPayDiagnosticVerdict;
};

export const ERROR_LAYER_LABELS: Record<LiberPayErrorLayer, string> = {
  none: "Operacional",
  proxy: "Proxy Hostinger",
  auth: "Autenticação OAuth2",
  liberpay_api: "API LiberPay",
  acquirer: "Adquirente",
};

function scrubExportText(raw: string, maxLen = 240): string {
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/\b(Bearer\s+[A-Za-z0-9._~+/=-]{8,})/gi, "Bearer [REDACTED]")
    .replace(/\b(sk|pk|whsec|lp_sk|lp_ck|eyJ)[A-Za-z0-9._-]{8,}\b/g, "[REDACTED]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[EMAIL]")
    .replace(/\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g, "[CPF]")
    .replace(/\b\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}\b/g, "[CNPJ]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

/**
 * Generates a plain-text, PII-free, secret-free technical support report ready to paste
 * into LiberPay or acquirer (N2) support tickets.
 */
export function formatLiberPaySupportReportText(summary: LiberPayDiagnosticsSummary): string {
  const lines: string[] = [
    "=== RELATÓRIO TÉCNICO DE DIAGNÓSTICO — LIBERPAY PIX ===",
    `Gerado em (UTC): ${summary.generatedAt}`,
    `Diagnóstico principal: ${scrubExportText(summary.verdict.title, 140)} (${ERROR_LAYER_LABELS[summary.verdict.layer]})`,
    `Resumo: ${scrubExportText(summary.verdict.summary, 240)}`,
    "",
    "--- 1. INFRAESTRUTURA & CONEXÃO ---",
    `Endpoint configurado: ${summary.apiBaseUrl}`,
    `Proxy Hostinger: ${summary.proxy.configured ? `Ativo (${summary.proxy.proxyHost ?? "configurado"})` : "Desativado (direto)"} · Status: ${summary.proxy.status}`,
    `Detalhe proxy: ${scrubExportText(summary.proxy.message, 200)}`,
    `IP de saída identificado: ${summary.outboundIp.ip ?? "Não identificado"} (${summary.outboundIp.label})`,
    `Autenticação OAuth2: ${summary.oauth2.status} · HTTP: ${summary.oauth2.httpStatus ?? "—"} · Latência: ${summary.oauth2.latencyMs !== null ? `${summary.oauth2.latencyMs}ms` : "—"} · Request ID/CF-Ray: ${summary.oauth2.requestId ?? "—"}`,
    "",
    "--- 2. ENDPOINTS MONITORADOS (LATÊNCIA & ÚLTIMO STATUS) ---",
  ];

  for (const ep of summary.endpoints) {
    lines.push(
      `- ${ep.route} (${ep.label}) | HTTP: ${ep.lastHttpStatus ?? "—"} | Latência: ${ep.lastLatencyMs !== null ? `${ep.lastLatencyMs}ms` : "—"} (média: ${ep.avgLatencyMs !== null ? `${ep.avgLatencyMs}ms` : "—"}) | Request ID/CF-Ray: ${ep.lastRequestId ?? "—"} | Camada: ${ERROR_LAYER_LABELS[ep.lastErrorLayer]}`,
    );
  }

  lines.push(
    "",
    "--- 3. SEPARAÇÃO DE ERROS POR CAMADA ---",
    `- Proxy Hostinger: ${summary.errorBreakdown.proxy}`,
    `- Autenticação OAuth2: ${summary.errorBreakdown.auth}`,
    `- API LiberPay: ${summary.errorBreakdown.liberpay_api}`,
    `- Adquirente: ${summary.errorBreakdown.acquirer}`,
  );

  lines.push("", "--- 4. ÚLTIMA COBRANÇA COM FALHA ---");
  if (summary.lastFailedCharge) {
    const f = summary.lastFailedCharge;
    lines.push(
      `Pedido (external_id): ${f.orderCode}`,
      `ID LiberPay (transactionId): ${f.transactionId ?? "Não gerado"}`,
      `Data/Hora (UTC): ${f.timestamp}`,
      `Rota: ${f.route}`,
      `Valor: R$ ${f.amount.toFixed(2).replace(".", ",")}`,
      `HTTP Status: ${f.httpStatus || "—"} · Latência: ${f.latencyMs !== null ? `${f.latencyMs}ms` : "—"}`,
      `Request ID / CF-Ray: ${f.requestId ?? "—"}`,
      `Camada identificada: ${ERROR_LAYER_LABELS[f.errorLayer]}`,
      `Status bruto: ${f.rawStatus ?? "—"} · Código erro: ${f.errorCode ?? "—"}`,
      `Mensagem sanitizada: ${scrubExportText(f.message, 220)}`,
    );
  } else {
    lines.push("Nenhuma cobrança com falha registrada nesta instância.");
  }

  lines.push("", "--- 5. HISTÓRICO DE ERROS HTTP 4XX E 5XX ---");
  if (summary.httpErrors.length === 0) {
    lines.push("Nenhum erro HTTP 4xx ou 5xx registrado nesta instância.");
  } else {
    for (const err of summary.httpErrors.slice(0, 15)) {
      const msg = scrubExportText(err.acquirerMessage || err.errorMessage || "Sem detalhe", 140);
      lines.push(
        `[${err.timestamp}] ${err.httpClass.toUpperCase()} HTTP ${err.httpStatus} | ${err.route || err.stage} | Camada: ${ERROR_LAYER_LABELS[err.errorLayer]} | Pedido: ${err.orderCode} | Latência: ${typeof err.latencyMs === "number" ? `${err.latencyMs}ms` : "—"} | Ref: ${err.requestId || "—"} | ${msg}`,
      );
    }
  }

  lines.push(
    "",
    "Nota de segurança: Relatório gerado automaticamente sem tokens, credenciais, CPF, e-mail ou dados pessoais.",
  );

  return lines.join("\n");
}

export function buildLiberPaySupportReportJson(summary: LiberPayDiagnosticsSummary): string {
  const safePayload = {
    generatedAt: summary.generatedAt,
    apiBaseUrl: summary.apiBaseUrl,
    proxyConfigured: summary.proxyConfigured,
    verdict: {
      ...summary.verdict,
      layerLabel: ERROR_LAYER_LABELS[summary.verdict.layer],
      title: scrubExportText(summary.verdict.title, 140),
      summary: scrubExportText(summary.verdict.summary, 240),
    },
    proxy: {
      ...summary.proxy,
      message: scrubExportText(summary.proxy.message, 200),
    },
    outboundIp: summary.outboundIp,
    oauth2: {
      ...summary.oauth2,
      message: scrubExportText(summary.oauth2.message, 200),
    },
    endpoints: summary.endpoints,
    errorBreakdown: summary.errorBreakdown,
    lastFailedCharge: summary.lastFailedCharge
      ? {
          ...summary.lastFailedCharge,
          layerLabel: ERROR_LAYER_LABELS[summary.lastFailedCharge.errorLayer],
          message: scrubExportText(summary.lastFailedCharge.message, 220),
          acquirerMessage: summary.lastFailedCharge.acquirerMessage
            ? scrubExportText(summary.lastFailedCharge.acquirerMessage, 220)
            : null,
        }
      : null,
    httpErrors: summary.httpErrors.map((e) => ({
      timestamp: e.timestamp,
      orderCode: e.orderCode,
      transactionId: e.transactionId,
      route: e.route || e.stage,
      httpStatus: e.httpStatus,
      httpClass: e.httpClass,
      latencyMs: e.latencyMs ?? null,
      requestId: e.requestId ?? null,
      errorLayer: e.errorLayer,
      layerLabel: ERROR_LAYER_LABELS[e.errorLayer],
      errorCode: e.errorCode,
      message: scrubExportText(e.acquirerMessage || e.errorMessage || "", 200) || null,
    })),
  };
  return JSON.stringify(safePayload, null, 2);
}
