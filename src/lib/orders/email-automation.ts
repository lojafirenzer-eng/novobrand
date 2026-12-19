import {
  buildTrackingStageEmail,
  listResendEmails,
  sendResendEmail,
  type OrderEmailItem,
  type ResendSendResult,
} from "@/lib/order-email";
import {
  insertEmailLog,
  listPedidosWithLogs,
} from "./store";
import {
  DEFAULT_CARRIER,
  DEFAULT_DELIVERY_ESTIMATE,
  getNextDueEmailEtapa,
  type EmailEtapa,
  type PedidoRow,
} from "./tracking";

export interface SendPedidoEmailOutcome {
  ok: boolean;
  etapa: EmailEtapa;
  pedidoId: string;
  externalOrderId: string;
  trackingCodeUsed: string;
  emailDestino: string;
  resendId: string | null;
  errorMessage: string | null;
}

export async function sendPedidoEtapaEmail(
  pedido: PedidoRow,
  etapa: EmailEtapa,
  options: {
    trigger: "auto" | "cron" | "manual" | "batch";
    now?: number | undefined;
    siteUrl?: string | undefined;
    idempotencyOverride?: string | undefined;
    items?: OrderEmailItem[] | undefined;
    method?: "pix" | "card" | undefined;
    scheduledAt?: string | undefined;
  },
): Promise<SendPedidoEmailOutcome> {
  const now = options.now ?? Date.now();
  const trackingCode = pedido.codigo_rastreio;

  const content = buildTrackingStageEmail(etapa, {
    to: pedido.cliente_email,
    name: pedido.cliente_nome,
    orderCode: pedido.external_order_id,
    trackingCode,
    isRealTrackingCode: pedido.codigo_rastreio_real,
    carrier: DEFAULT_CARRIER,
    deliveryEstimate: DEFAULT_DELIVERY_ESTIMATE,
    amount: pedido.amount,
    method: options.method ?? "pix",
    items: options.items,
    paidAt: pedido.data_pagamento,
    siteUrl: options.siteUrl,
  });

  // Automated/cron/batch sends use stable idempotency keys to guarantee zero duplicates.
  // Manual admin resends use a timestamped key so the admin can intentionally resend at any time.
  const idempotencyKey =
    options.idempotencyOverride ||
    (options.trigger === "manual"
      ? `croca-manual-${pedido.external_order_id}-${etapa}-${now}`
      : `croca-auto-${pedido.external_order_id}-${etapa}`);

  const res: ResendSendResult = await sendResendEmail({
    to: pedido.cliente_email,
    subject: content.subject,
    html: content.html,
    text: content.text,
    idempotencyKey,
    tag: etapa === "confirmacao" ? "order_confirmation" : `tracking_${etapa}`,
    scheduledAt: options.scheduledAt,
  });

  await insertEmailLog({
    pedido_id: pedido.id,
    etapa,
    email_destino: pedido.cliente_email,
    resend_id: res.resendId,
    status: res.ok ? "enviado" : "erro",
    erro_detalhe: res.errorMessage,
    enviado_em: new Date(now).toISOString(),
  });

  return {
    ok: res.ok,
    etapa,
    pedidoId: pedido.id,
    externalOrderId: pedido.external_order_id,
    trackingCodeUsed: trackingCode,
    emailDestino: pedido.cliente_email,
    resendId: res.resendId,
    errorMessage: res.errorMessage,
  };
}

export interface CronProcessSummary {
  checkedOrders: number;
  dueEmails: number;
  sentCount: number;
  errorCount: number;
  results: SendPedidoEmailOutcome[];
}

/**
 * Processes all PAID orders in Supabase and dispatches any due automated email
 * (confirmacao, postado_1h, em_transito, atualizacao_5d, entregue) without duplicating.
 */
export async function processDueTrackingEmails(
  now = Date.now(),
  trigger: "cron" | "batch" = "cron",
): Promise<CronProcessSummary> {
  const pedidos = await listPedidosWithLogs();
  const paidOrders = pedidos.filter((p) => p.status_pagamento === "Pago");
  const results: SendPedidoEmailOutcome[] = [];
  let dueEmails = 0;
  let sentCount = 0;
  let errorCount = 0;

  for (const pedido of paidOrders) {
    const dueEtapa = getNextDueEmailEtapa(pedido, now);
    if (!dueEtapa) continue;
    dueEmails += 1;
    const outcome = await sendPedidoEtapaEmail(pedido, dueEtapa, {
      trigger,
      now,
    });
    results.push(outcome);
    if (outcome.ok) sentCount += 1;
    else errorCount += 1;
  }

  return {
    checkedOrders: paidOrders.length,
    dueEmails,
    sentCount,
    errorCount,
    results,
  };
}

function inferEtapaFromSubject(subject: string): EmailEtapa {
  const s = (subject || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  if (s.includes("entregue")) return "entregue";
  if (s.includes("atualizacao") || s.includes("regiao") || s.includes("saiu para entrega")) {
    return "atualizacao_5d";
  }
  if (s.includes("transito")) return "em_transito";
  if (s.includes("postado") || s.includes("rastreio")) return "postado_1h";
  return "confirmacao";
}

export interface ResendSyncOutcome {
  ok: boolean;
  totalResendChecked: number;
  matchedFromCroca: number;
  insertedLogs: number;
  alreadySynced: number;
  unmatched: number;
  errorMessage: string | null;
}

/**
 * Queries Resend API for recent emails sent from vendas@croca.shop and syncs missing
 * records into Supabase email_logs so the admin never duplicates previously sent emails.
 */
export async function syncEmailsFromResend(): Promise<ResendSyncOutcome> {
  const listed = await listResendEmails(100);
  if (!listed.ok) {
    return {
      ok: false,
      totalResendChecked: 0,
      matchedFromCroca: 0,
      insertedLogs: 0,
      alreadySynced: 0,
      unmatched: 0,
      errorMessage: listed.errorMessage,
    };
  }

  const pedidos = await listPedidosWithLogs();
  const byEmail = new Map<string, PedidoRow[]>();
  const existingResendIds = new Set<string>();
  const existingPedidoEtapa = new Set<string>();

  for (const pedido of pedidos) {
    const key = pedido.cliente_email.toLowerCase();
    const list = byEmail.get(key) ?? [];
    list.push(pedido);
    byEmail.set(key, list);

    for (const log of pedido.email_logs) {
      if (log.resend_id) existingResendIds.add(log.resend_id);
      if (log.status === "enviado") {
        existingPedidoEtapa.add(`${pedido.id}|${log.etapa}`);
      }
    }
  }

  let matchedFromCroca = 0;
  let insertedLogs = 0;
  let alreadySynced = 0;
  let unmatched = 0;

  for (const mail of listed.emails) {
    if (!mail.from.toLowerCase().includes("vendas@croca.shop")) continue;
    matchedFromCroca += 1;

    const etapa = inferEtapaFromSubject(mail.subject);
    const isFailed =
      mail.last_event === "bounced" ||
      mail.last_event === "failed" ||
      mail.last_event === "complained";

    let matchedAnyRecipient = false;
    for (const recipient of mail.to) {
      const candidates = byEmail.get(recipient.toLowerCase()) ?? [];
      if (!candidates.length) continue;

      // Prefer matching by external_order_id mentioned in subject, otherwise most recent order for that email
      const subjectUpper = mail.subject.toUpperCase();
      const targetPedido =
        candidates.find((c) => subjectUpper.includes(c.external_order_id.toUpperCase())) ??
        candidates[0]!;

      matchedAnyRecipient = true;
      const dedupKey = `${targetPedido.id}|${etapa}`;

      if (existingResendIds.has(mail.id) || (!isFailed && existingPedidoEtapa.has(dedupKey))) {
        alreadySynced += 1;
        continue;
      }

      await insertEmailLog({
        pedido_id: targetPedido.id,
        etapa,
        email_destino: recipient,
        resend_id: mail.id,
        status: isFailed ? "erro" : "enviado",
        erro_detalhe: isFailed ? `Resend status: ${mail.last_event}` : null,
        enviado_em: mail.created_at,
      });

      existingResendIds.add(mail.id);
      if (!isFailed) existingPedidoEtapa.add(dedupKey);
      insertedLogs += 1;
    }

    if (!matchedAnyRecipient) {
      unmatched += 1;
    }
  }

  return {
    ok: true,
    totalResendChecked: listed.emails.length,
    matchedFromCroca,
    insertedLogs,
    alreadySynced,
    unmatched,
    errorMessage: null,
  };
}
