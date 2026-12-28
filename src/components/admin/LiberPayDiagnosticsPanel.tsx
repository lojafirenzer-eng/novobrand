import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Copy,
  Download,
  FileJson,
  RefreshCw,
} from "lucide-react";
import {
  ERROR_LAYER_LABELS,
  buildLiberPaySupportReportJson,
  formatLiberPaySupportReportText,
  type LiberPayDiagnosticsSummary,
  type LiberPayErrorLayer,
} from "@/lib/liberpay-diagnostics-shared";

interface LiberPayDiagnosticsPanelProps {
  summary: LiberPayDiagnosticsSummary;
  probing: boolean;
  onRunSafeProbe: () => Promise<void> | void;
}

type LogFilter = "http_errors" | "4xx" | "5xx" | "proxy" | "auth" | "liberpay_api" | "acquirer" | "all";

function formatBrl(value: number): string {
  return (
    "R$ " +
    Number(value || 0)
      .toFixed(2)
      .replace(".", ",")
      .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  );
}

function formatShortTime(iso: string | null): string {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "—";
  }
}

function proxyStatusLabel(status: LiberPayDiagnosticsSummary["proxy"]["status"]): {
  text: string;
  tone: string;
} {
  switch (status) {
    case "connected":
      return { text: "Conectado", tone: "text-[#16794c]" };
    case "direct":
      return { text: "Conexão direta", tone: "text-[#5c3d36]" };
    case "error":
      return { text: "Falha no proxy", tone: "text-[#a6192e]" };
    case "not_tested":
      return { text: "Aguardando teste", tone: "text-[#b45309]" };
    default:
      return { text: "Não configurado", tone: "text-[#7c6159]" };
  }
}

function oauthStatusLabel(status: LiberPayDiagnosticsSummary["oauth2"]["status"]): {
  text: string;
  tone: string;
} {
  switch (status) {
    case "authenticated":
      return { text: "Autenticado", tone: "text-[#16794c]" };
    case "proxy_blocked":
      return { text: "Bloqueado no proxy", tone: "text-[#a6192e]" };
    case "failed":
      return { text: "Recusado", tone: "text-[#a6192e]" };
    case "not_tested":
      return { text: "Aguardando teste", tone: "text-[#b45309]" };
    default:
      return { text: "Não configurado", tone: "text-[#7c6159]" };
  }
}

function layerTone(layer: LiberPayErrorLayer): string {
  switch (layer) {
    case "none":
      return "text-[#16794c]";
    case "proxy":
      return "text-[#b45309]";
    case "auth":
      return "text-[#a6192e]";
    case "liberpay_api":
      return "text-[#a6192e]";
    case "acquirer":
      return "text-[#9a3412]";
  }
}

function httpTone(status: number | null): string {
  if (status === null) return "text-[#7c6159]";
  if (status >= 200 && status < 300) return "text-[#16794c]";
  if (status >= 400 && status < 500) return "text-[#b45309]";
  return "text-[#a6192e]";
}

export function LiberPayDiagnosticsPanel({
  summary,
  probing,
  onRunSafeProbe,
}: LiberPayDiagnosticsPanelProps) {
  const [filter, setFilter] = useState<LogFilter>("http_errors");
  const [copiedNotice, setCopiedNotice] = useState("");
  const [showReportPreview, setShowReportPreview] = useState(false);

  const reportText = useMemo(() => formatLiberPaySupportReportText(summary), [summary]);

  const latestRequestId = useMemo(() => {
    if (summary.oauth2.requestId) return summary.oauth2.requestId;
    if (summary.lastFailedCharge?.requestId) return summary.lastFailedCharge.requestId;
    const withId = summary.recentEntries.find((e) => Boolean(e.requestId));
    return withId?.requestId ?? null;
  }, [summary]);

  const filteredEntries = useMemo(() => {
    switch (filter) {
      case "http_errors":
        return summary.httpErrors;
      case "4xx":
        return summary.httpErrors.filter((e) => e.httpClass === "4xx");
      case "5xx":
        return summary.httpErrors.filter((e) => e.httpClass === "5xx");
      case "proxy":
      case "auth":
      case "liberpay_api":
      case "acquirer":
        return summary.recentEntries.filter((e) => e.errorLayer === filter);
      case "all":
      default:
        return summary.recentEntries;
    }
  }, [filter, summary]);

  const count4xx = useMemo(
    () => summary.httpErrors.filter((e) => e.httpClass === "4xx").length,
    [summary.httpErrors],
  );
  const count5xx = useMemo(
    () => summary.httpErrors.filter((e) => e.httpClass === "5xx").length,
    [summary.httpErrors],
  );

  async function handleCopyReport() {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopiedNotice("Relatório copiado");
      window.setTimeout(() => setCopiedNotice(""), 3000);
    } catch {
      setShowReportPreview(true);
    }
  }

  function handleDownload(format: "txt" | "json") {
    const content = format === "json" ? buildLiberPaySupportReportJson(summary) : reportText;
    const mime = format === "json" ? "application/json;charset=utf-8" : "text/plain;charset=utf-8";
    const stamp = summary.generatedAt.replace(/[:.]/g, "-").slice(0, 19);
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `diagnostico-liberpay-${stamp}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const proxyBadge = proxyStatusLabel(summary.proxy.status);
  const oauthBadge = oauthStatusLabel(summary.oauth2.status);

  const pipelineLayers: Array<{
    key: Exclude<LiberPayErrorLayer, "none">;
    step: string;
    label: string;
    count: number;
    stateText: string;
    hasError: boolean;
  }> = [
    {
      key: "proxy",
      step: "01",
      label: "Proxy Hostinger",
      count: summary.errorBreakdown.proxy,
      stateText:
        summary.proxy.status === "error"
          ? "Falha ativa"
          : summary.proxy.status === "connected"
            ? "Conectado"
            : summary.proxy.status === "direct"
              ? "Direto"
              : summary.errorBreakdown.proxy > 0
                ? `${summary.errorBreakdown.proxy} erro(s)`
                : "Sem falhas",
      hasError: summary.proxy.status === "error" || summary.errorBreakdown.proxy > 0,
    },
    {
      key: "auth",
      step: "02",
      label: "Autenticação OAuth2",
      count: summary.errorBreakdown.auth,
      stateText:
        summary.oauth2.status === "failed"
          ? "Recusado"
          : summary.oauth2.status === "proxy_blocked"
            ? "Bloqueado"
            : summary.oauth2.status === "authenticated"
              ? "Autenticado"
              : summary.errorBreakdown.auth > 0
                ? `${summary.errorBreakdown.auth} erro(s)`
                : "Sem falhas",
      hasError:
        summary.oauth2.status === "failed" ||
        summary.oauth2.status === "proxy_blocked" ||
        summary.errorBreakdown.auth > 0,
    },
    {
      key: "liberpay_api",
      step: "03",
      label: "API LiberPay",
      count: summary.errorBreakdown.liberpay_api,
      stateText:
        summary.errorBreakdown.liberpay_api > 0
          ? `${summary.errorBreakdown.liberpay_api} erro(s)`
          : "Sem falhas",
      hasError: summary.errorBreakdown.liberpay_api > 0,
    },
    {
      key: "acquirer",
      step: "04",
      label: "Adquirente",
      count: summary.errorBreakdown.acquirer,
      stateText:
        summary.errorBreakdown.acquirer > 0
          ? `${summary.errorBreakdown.acquirer} rejeição(ões)`
          : "Sem falhas",
      hasError: summary.errorBreakdown.acquirer > 0,
    },
  ];

  const verdictSurface =
    summary.verdict.severity === "error"
      ? "border-[#f3c2c8] bg-[#fff5f6] text-[#8d1628]"
      : summary.verdict.severity === "warning"
        ? "border-[#f2d6b3] bg-[#fffaf2] text-[#7c3f08]"
        : "border-[#cfead9] bg-[#f4fbf7] text-[#145c3a]";

  return (
    <div className="space-y-6" aria-label="Painel de diagnóstico da LiberPay">
      {/* Header & Primary Controls */}
      <div className="rounded-xl border border-[#e7dcd2] bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold tracking-tight text-[#3a1d18]">
              Diagnóstico Técnico LiberPay
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6b4c45]">
              Localiza em segundos se uma falha ocorre no proxy Hostinger, na autenticação OAuth2, na API LiberPay ou no
              adquirente. Verificações automáticas nunca criam cobranças reais e nunca exibem tokens, CPF ou segredos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void onRunSafeProbe()}
              disabled={probing}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#d81f3a] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#b81830] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`size-3.5 ${probing ? "animate-spin" : ""}`} />
              {probing ? "Verificando..." : "Executar diagnóstico seguro"}
            </button>
            <button
              type="button"
              onClick={() => void handleCopyReport()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#dccfc4] bg-white px-3 text-xs font-semibold text-[#3a1d18] transition-colors hover:bg-[#faf8f6] whitespace-nowrap shrink-0"
            >
              <Copy className="size-3.5" />
              {copiedNotice || "Copiar relatório"}
            </button>
            <button
              type="button"
              onClick={() => handleDownload("txt")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#dccfc4] bg-white px-3 text-xs font-semibold text-[#5c3d36] transition-colors hover:bg-[#faf8f6] whitespace-nowrap shrink-0"
            >
              <Download className="size-3.5" />
              Exportar .txt
            </button>
            <button
              type="button"
              onClick={() => handleDownload("json")}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#dccfc4] bg-white px-3 text-xs font-semibold text-[#5c3d36] transition-colors hover:bg-[#faf8f6] whitespace-nowrap shrink-0"
            >
              <FileJson className="size-3.5" />
              Exportar .json
            </button>
          </div>
        </div>

        {/* Instant Root-Cause Verdict */}
        <div className={`mt-5 flex items-start gap-3 rounded-lg border px-4 py-3 text-xs ${verdictSurface}`}>
          {summary.verdict.severity === "ok" ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          ) : (
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <strong className="font-bold">{summary.verdict.title}</strong>
              <span aria-hidden="true">·</span>
              <span className="font-medium">Camada: {ERROR_LAYER_LABELS[summary.verdict.layer]}</span>
            </div>
            <p className="mt-0.5 leading-relaxed opacity-90">{summary.verdict.summary}</p>
          </div>
        </div>

        {/* 4-Layer Error Separation Strip (Requirement 9) */}
        <div className="mt-5 grid gap-px overflow-hidden rounded-lg border border-[#e7dcd2] bg-[#e7dcd2] sm:grid-cols-2 lg:grid-cols-4">
          {pipelineLayers.map((item) => {
            const isActiveFilter = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(isActiveFilter ? "http_errors" : item.key)}
                className={`flex flex-col items-start justify-between p-4 text-left transition-colors ${
                  isActiveFilter ? "bg-[#fff8f9]" : "bg-white hover:bg-[#fdfaf7]"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2 text-[11px] text-[#7c6159]">
                  <span className="font-mono font-semibold">{item.step}. {item.label}</span>
                  <span className={`font-semibold ${item.hasError ? layerTone(item.key) : "text-[#16794c]"}`}>
                    {item.stateText}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span
                    className={`text-2xl font-extrabold tabular-nums tracking-tight ${
                      item.count > 0 ? layerTone(item.key) : "text-[#3a1d18]"
                    }`}
                  >
                    {item.count}
                  </span>
                  <span className="text-[11px] text-[#7c6159]">
                    {item.count === 1 ? "ocorrência recente" : "ocorrências recentes"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Connectivity & Outbound Telemetry Grid (Requirements 1, 2, 3, 6) */}
        <dl className="mt-5 grid gap-4 border-t border-[#f1e9e2] pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-medium text-[#7c6159]">1. Proxy Hostinger</dt>
            <dd className={`mt-1 text-sm font-bold ${proxyBadge.tone}`}>{proxyBadge.text}</dd>
            <p className="mt-1 font-mono text-[11px] text-[#5c3d36] truncate" title={summary.proxy.proxyHost ?? summary.apiBaseUrl}>
              {summary.proxy.proxyHost ?? "Direto (api.liberpay.pro)"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c6159] tabular-nums">
              {summary.proxy.viaHeader ? `${summary.proxy.viaHeader} · ` : ""}
              {summary.proxy.latencyMs !== null ? `${summary.proxy.latencyMs}ms` : "Sem medição"}
              {summary.proxy.checkedAt ? ` · ${formatShortTime(summary.proxy.checkedAt)}` : ""}
            </p>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#7c6159]">2. IP de saída identificado</dt>
            <dd className="mt-1 font-mono text-sm font-bold tabular-nums text-[#3a1d18]">
              {summary.outboundIp.ip ?? "Não identificado"}
            </dd>
            <p className="mt-1 text-[11px] leading-snug text-[#5c3d36]">{summary.outboundIp.label}</p>
            <p className="mt-0.5 text-[11px] text-[#7c6159]">
              Autorize este IP no painel da LiberPay
            </p>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#7c6159]">3. Autenticação OAuth2</dt>
            <dd className={`mt-1 text-sm font-bold ${oauthBadge.tone}`}>{oauthBadge.text}</dd>
            <p className="mt-1 font-mono text-[11px] tabular-nums text-[#5c3d36]">
              HTTP {summary.oauth2.httpStatus ?? "—"} ·{" "}
              {summary.oauth2.latencyMs !== null ? `${summary.oauth2.latencyMs}ms` : "—"}
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c6159] line-clamp-2">{summary.oauth2.message}</p>
          </div>

          <div>
            <dt className="text-xs font-medium text-[#7c6159]">4. Último Request ID / CF-Ray</dt>
            <dd className="mt-1 font-mono text-sm font-bold tabular-nums text-[#3a1d18] truncate" title={latestRequestId ?? ""}>
              {latestRequestId ?? "—"}
            </dd>
            <p className="mt-1 font-mono text-[11px] tabular-nums text-[#5c3d36]">
              Erros 4xx: <strong>{count4xx}</strong> · Erros 5xx: <strong>{count5xx}</strong>
            </p>
            <p className="mt-0.5 text-[11px] text-[#7c6159]">
              Rastreamento sem exposição de credenciais
            </p>
          </div>
        </dl>
      </div>

      {/* Per-Endpoint Latency & HTTP Status (Requirements 4, 5, 6) + Last Failed Charge (Requirement 8) */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-[#e7dcd2] bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-[#3a1d18]">
                Latência e Último Status HTTP por Endpoint
              </h4>
              <p className="mt-0.5 text-xs text-[#6b4c45]">
                Medição em tempo real por rota chamada na LiberPay (zero retries automáticos).
              </p>
            </div>
            <Activity className="size-4 text-[#7c6159] shrink-0" />
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#efe4dc] text-[11px] font-semibold text-[#7c6159]">
                  <th className="py-2 pr-3">Endpoint</th>
                  <th className="py-2 pr-3 text-right">Último HTTP</th>
                  <th className="py-2 pr-3 text-right">Latência</th>
                  <th className="py-2 pr-3 text-right">Média</th>
                  <th className="py-2 pr-3">Request ID / CF-Ray</th>
                  <th className="py-2 text-right">Camada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5ece5] tabular-nums">
                {summary.endpoints.map((ep) => (
                  <tr key={ep.key} className="hover:bg-[#fdfaf7]">
                    <td className="py-2.5 pr-3">
                      <div className="font-mono text-[11px] font-semibold text-[#3a1d18]">{ep.route}</div>
                      <div className="text-[11px] text-[#7c6159]">
                        {ep.label} · {ep.lastCheckedAt ? formatShortTime(ep.lastCheckedAt) : "Sem chamadas"}
                      </div>
                    </td>
                    <td className={`py-2.5 pr-3 text-right font-mono text-[11px] font-bold ${httpTone(ep.lastHttpStatus)}`}>
                      {ep.lastHttpStatus !== null ? ep.lastHttpStatus : "—"}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono text-[11px] text-[#3a1d18]">
                      {ep.lastLatencyMs !== null ? `${ep.lastLatencyMs}ms` : "—"}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono text-[11px] text-[#7c6159]">
                      {ep.avgLatencyMs !== null ? `${ep.avgLatencyMs}ms` : "—"}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-[#5c3d36]">
                      {ep.lastRequestId ?? "—"}
                    </td>
                    <td className={`py-2.5 text-right text-[11px] font-semibold ${layerTone(ep.lastErrorLayer)}`}>
                      {ep.callsCount > 0 ? ERROR_LAYER_LABELS[ep.lastErrorLayer] : "Sem dados"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Last Failed Charge Card (Requirement 8) */}
        <div className="rounded-xl border border-[#e7dcd2] bg-white p-6">
          <h4 className="text-sm font-bold text-[#3a1d18]">Última Cobrança com Falha</h4>
          <p className="mt-0.5 text-xs text-[#6b4c45]">
            Identificação imediata do último pedido rejeitado sem expor dados do pagador.
          </p>

          {summary.lastFailedCharge ? (
            <dl className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5">
                <dt className="text-[#7c6159]">Pedido (external_id)</dt>
                <dd className="font-mono font-bold text-[#3a1d18]">{summary.lastFailedCharge.orderCode}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5">
                <dt className="text-[#7c6159]">ID LiberPay</dt>
                <dd className="font-mono text-[11px] font-semibold text-[#5c3d36] truncate max-w-[180px]" title={summary.lastFailedCharge.transactionId ?? ""}>
                  {summary.lastFailedCharge.transactionId ?? "Não gerado"}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5">
                <dt className="text-[#7c6159]">Camada da falha</dt>
                <dd className={`font-bold ${layerTone(summary.lastFailedCharge.errorLayer)}`}>
                  {ERROR_LAYER_LABELS[summary.lastFailedCharge.errorLayer]}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5 tabular-nums">
                <dt className="text-[#7c6159]">HTTP · Latência</dt>
                <dd className={`font-mono font-bold ${httpTone(summary.lastFailedCharge.httpStatus)}`}>
                  {summary.lastFailedCharge.httpStatus || "Rede"} ·{" "}
                  {summary.lastFailedCharge.latencyMs !== null ? `${summary.lastFailedCharge.latencyMs}ms` : "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5 tabular-nums">
                <dt className="text-[#7c6159]">Valor · Horário</dt>
                <dd className="font-semibold text-[#3a1d18]">
                  {formatBrl(summary.lastFailedCharge.amount)} · {formatShortTime(summary.lastFailedCharge.timestamp)}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#f5ece5] pb-1.5">
                <dt className="text-[#7c6159]">Request ID / CF-Ray</dt>
                <dd className="font-mono text-[11px] text-[#5c3d36]">
                  {summary.lastFailedCharge.requestId ?? "—"}
                </dd>
              </div>
              <div className="pt-1">
                <dt className="text-[#7c6159]">Mensagem sanitizada</dt>
                <dd className="mt-1 rounded-lg border border-[#f1e9e2] bg-[#faf8f6] p-2.5 text-[11px] leading-relaxed text-[#5c3d36]">
                  {summary.lastFailedCharge.message}
                </dd>
              </div>
            </dl>
          ) : (
            <div className="mt-5 rounded-lg border border-[#f1e9e2] bg-[#faf8f6] p-4 text-xs text-[#6b4c45]">
              <p className="font-semibold text-[#3a1d18]">Nenhuma cobrança com falha registrada</p>
              <p className="mt-1 leading-relaxed">
                Assim que uma tentativa real de Pix retornar erro 4xx, 5xx ou recusa do adquirente nesta instância, o
                detalhamento completo aparecerá aqui.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 4xx/5xx Error History & Layer Filter Table (Requirements 7 & 9) */}
      <div className="rounded-xl border border-[#e7dcd2] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-[#3a1d18]">
              Histórico de Erros 4xx / 5xx e Chamadas Recentes
            </h4>
            <p className="mt-0.5 text-xs text-[#6b4c45]">
              Filtre por código HTTP ou camada para isolar falhas de proxy, OAuth2, API LiberPay ou adquirente.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#f5efe9] p-1" role="tablist" aria-label="Filtro de erros LiberPay">
            {(
              [
                { key: "http_errors", label: `Erros 4xx/5xx (${summary.httpErrors.length})` },
                { key: "4xx", label: `4xx (${count4xx})` },
                { key: "5xx", label: `5xx (${count5xx})` },
                { key: "proxy", label: `Proxy (${summary.errorBreakdown.proxy})` },
                { key: "auth", label: `OAuth2 (${summary.errorBreakdown.auth})` },
                { key: "liberpay_api", label: `API (${summary.errorBreakdown.liberpay_api})` },
                { key: "acquirer", label: `Adquirente (${summary.errorBreakdown.acquirer})` },
                { key: "all", label: `Todas (${summary.recentEntries.length})` },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={filter === opt.key}
                onClick={() => setFilter(opt.key)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  filter === opt.key
                    ? "bg-white text-[#3a1d18] shadow-xs"
                    : "text-[#6b4c45] hover:text-[#3a1d18]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="mt-4 rounded-lg border border-[#f1e9e2] bg-[#faf8f6] px-4 py-6 text-center text-xs text-[#6b4c45]">
            Nenhum registro encontrado para o filtro selecionado.
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#efe4dc] text-[11px] font-semibold text-[#7c6159]">
                  <th className="py-2 pr-3">Horário</th>
                  <th className="py-2 pr-3">Pedido</th>
                  <th className="py-2 pr-3">Rota</th>
                  <th className="py-2 pr-3 text-right">HTTP</th>
                  <th className="py-2 pr-3">Camada</th>
                  <th className="py-2 pr-3 text-right">Latência</th>
                  <th className="py-2 pr-3">Request ID / CF-Ray</th>
                  <th className="py-2">Detalhe técnico (sanitizado)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5ece5] tabular-nums">
                {filteredEntries.slice(0, 20).map((entry, idx) => (
                  <tr key={`${entry.orderCode}-${entry.timestamp}-${idx}`} className="hover:bg-[#fdfaf7]">
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-[#7c6159] whitespace-nowrap">
                      {formatShortTime(entry.timestamp)}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] font-semibold text-[#3a1d18] whitespace-nowrap">
                      {entry.orderCode}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-[#5c3d36] whitespace-nowrap">
                      {entry.route || entry.stage}
                    </td>
                    <td className={`py-2.5 pr-3 text-right font-mono text-[11px] font-bold whitespace-nowrap ${httpTone(entry.httpStatus)}`}>
                      {entry.httpStatus || "Rede"}
                    </td>
                    <td className={`py-2.5 pr-3 text-[11px] font-semibold whitespace-nowrap ${layerTone(entry.errorLayer)}`}>
                      {ERROR_LAYER_LABELS[entry.errorLayer]}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono text-[11px] text-[#5c3d36] whitespace-nowrap">
                      {typeof entry.latencyMs === "number" ? `${entry.latencyMs}ms` : "—"}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-[11px] text-[#5c3d36] whitespace-nowrap">
                      {entry.requestId || "—"}
                    </td>
                    <td className="py-2.5 text-[#5c3d36]">
                      {entry.acquirerMessage ||
                        entry.errorMessage ||
                        (entry.stage === "created" ? "Pix EMV gerado com sucesso" : "Sem mensagem detalhada")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Optional Support Report Preview (Requirement 10) */}
        <div className="mt-4 flex items-center justify-between border-t border-[#f1e9e2] pt-3 text-xs">
          <span className="text-[#7c6159]">
            Relatório técnico pronto para abrir chamado na LiberPay ou no adquirente (sem tokens, CPF ou segredos).
          </span>
          <button
            type="button"
            onClick={() => setShowReportPreview((v) => !v)}
            className="font-semibold text-[#a6192e] hover:underline whitespace-nowrap shrink-0"
          >
            {showReportPreview ? "Ocultar prévia" : "Visualizar relatório completo"}
          </button>
        </div>

        {showReportPreview && (
          <pre className="mt-3 max-h-80 overflow-auto rounded-lg border border-[#e7dcd2] bg-[#faf8f6] p-4 font-mono text-[11px] leading-relaxed text-[#3a1d18]">
            {reportText}
          </pre>
        )}
      </div>
    </div>
  );
}
