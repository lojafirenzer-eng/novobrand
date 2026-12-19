import { readEnv } from "@/lib/recovery/edge-crypto";
import type { ParsedSyncPayOrder } from "./syncpay-parser";
import {
  computeTrackingView,
  generateSimulatedTrackingCode,
  getNextDueEmailEtapa,
  normalizeTrackingCodeInput,
  type EmailEtapa,
  type EmailLogRow,
  type PedidoRow,
  type StatusEnvio,
} from "./tracking";

export class SupabaseConfigError extends Error {
  constructor(message = "Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY nas variáveis de ambiente.") {
    super(message);
    this.name = "SupabaseConfigError";
  }
}

interface SupabaseConfig {
  url: string;
  serviceRoleKey: string;
}

export function isSupabaseConfigured(): boolean {
  const url = (readEnv("SUPABASE_URL") || "").trim();
  const key = (readEnv("SUPABASE_SERVICE_ROLE_KEY") || "").trim();
  return Boolean(url && key && /^https?:\/\//i.test(url));
}

function getSupabaseConfig(): SupabaseConfig {
  const url = (readEnv("SUPABASE_URL") || "").trim().replace(/\/+$/, "");
  const serviceRoleKey = (readEnv("SUPABASE_SERVICE_ROLE_KEY") || "").trim();
  if (!url || !serviceRoleKey || !/^https?:\/\//i.test(url)) {
    throw new SupabaseConfigError();
  }
  return { url, serviceRoleKey };
}

async function supabaseFetch<T>(
  pathWithQuery: string,
  options: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    prefer?: string;
  } = {},
): Promise<T> {
  const { url, serviceRoleKey } = getSupabaseConfig();
  const headers: Record<string, string> = {
    apikey: serviceRoleKey,
    authorization: `Bearer ${serviceRoleKey}`,
    accept: "application/json",
  };
  if (options.body !== undefined) {
    headers["content-type"] = "application/json";
  }
  if (options.prefer) {
    headers["prefer"] = options.prefer;
  }

  const fetchInit: RequestInit = {
    method: options.method ?? "GET",
    headers,
  };
  if (options.body !== undefined) {
    fetchInit.body = JSON.stringify(options.body);
  }
  const res = await fetch(`${url}/rest/v1/${pathWithQuery}`, fetchInit);

  const rawText = await res.text().catch(() => "");
  let data: unknown = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText;
    }
  }

  if (!res.ok) {
    const errMsg =
      data && typeof data === "object" && "message" in data
        ? String((data as Record<string, unknown>)["message"])
        : rawText.slice(0, 260) || `HTTP ${res.status}`;
    throw new Error(`Supabase (${res.status}): ${errMsg}`);
  }

  return data as T;
}

function normalizePedidoRow(raw: Record<string, unknown>): PedidoRow {
  const logsRaw = Array.isArray(raw["email_logs"]) ? raw["email_logs"] : [];
  const email_logs: EmailLogRow[] = logsRaw
    .map((entry): EmailLogRow => {
      const l = entry as Record<string, unknown>;
      return {
        id: String(l["id"] ?? ""),
        pedido_id: String(l["pedido_id"] ?? raw["id"] ?? ""),
        etapa: String(l["etapa"] ?? "confirmacao") as EmailEtapa,
        email_destino: String(l["email_destino"] ?? ""),
        resend_id: typeof l["resend_id"] === "string" ? l["resend_id"] : null,
        status: l["status"] === "erro" ? "erro" : "enviado",
        erro_detalhe: typeof l["erro_detalhe"] === "string" ? l["erro_detalhe"] : null,
        enviado_em: String(l["enviado_em"] ?? new Date().toISOString()),
      };
    })
    .sort((a, b) => Date.parse(a.enviado_em) - Date.parse(b.enviado_em));

  return {
    id: String(raw["id"] ?? ""),
    external_order_id: String(raw["external_order_id"] ?? ""),
    cliente_nome: String(raw["cliente_nome"] ?? "Cliente Crocá"),
    cliente_email: String(raw["cliente_email"] ?? "").toLowerCase(),
    cliente_telefone: typeof raw["cliente_telefone"] === "string" ? raw["cliente_telefone"] : null,
    amount: Number(raw["amount"] ?? 0),
    status_pagamento: raw["status_pagamento"] === "Pago" ? "Pago" : "Pendente",
    data_pagamento: typeof raw["data_pagamento"] === "string" ? raw["data_pagamento"] : null,
    codigo_rastreio: String(
      raw["codigo_rastreio"] || generateSimulatedTrackingCode(String(raw["external_order_id"] ?? "")),
    ),
    codigo_rastreio_real: Boolean(raw["codigo_rastreio_real"]),
    status_envio: (String(raw["status_envio"] || "Aguardando postagem") as StatusEnvio),
    status_manual: Boolean(raw["status_manual"]),
    updated_at: String(raw["updated_at"] ?? new Date().toISOString()),
    email_logs,
  };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function listPedidosWithLogs(): Promise<PedidoRow[]> {
  const params = new URLSearchParams({
    select: "*,email_logs(*)",
    order: "data_pagamento.desc.nullslast,updated_at.desc",
  });
  const rows = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`);
  return (rows ?? []).map(normalizePedidoRow);
}

export async function findPedidoByIdentifier(identifier: string): Promise<PedidoRow | null> {
  const clean = String(identifier || "").trim();
  if (!clean) return null;

  // Query by external_order_id, codigo_rastreio, or id (if UUID) using safe PostgREST filter values
  const escaped = clean.replace(/[(),"]/g, "");
  if (!escaped) return null;

  const filters = [
    `external_order_id.ilike.${escaped}`,
    `codigo_rastreio.ilike.${escaped}`,
  ];
  if (UUID_RE.test(escaped)) {
    filters.push(`id.eq.${escaped}`);
  }

  const params = new URLSearchParams({
    select: "*,email_logs(*)",
    or: `(${filters.join(",")})`,
    limit: "1",
  });
  const rows = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`);
  return rows?.[0] ? normalizePedidoRow(rows[0]) : null;
}

export async function findPedidosByEmail(email: string): Promise<PedidoRow[]> {
  const clean = String(email || "").trim().toLowerCase();
  if (!clean || !clean.includes("@")) return [];
  const params = new URLSearchParams({
    select: "*,email_logs(*)",
    cliente_email: `ilike.${clean}`,
    order: "data_pagamento.desc.nullslast,updated_at.desc",
  });
  const rows = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`);
  return (rows ?? []).map(normalizePedidoRow);
}

export interface UpsertCheckoutOrderInput {
  externalOrderId: string;
  clienteNome?: string | undefined;
  clienteEmail?: string | undefined;
  clienteTelefone?: string | null | undefined;
  amount: number;
  statusPagamento: "Pago" | "Pendente";
  dataPagamentoIso?: string | null | undefined;
}

export async function upsertPedidoFromCheckout(input: UpsertCheckoutOrderInput): Promise<PedidoRow> {
  const cleanExternalId = String(input.externalOrderId || "").trim().toUpperCase().slice(0, 80);
  const existing = await findPedidoByIdentifier(cleanExternalId);
  const nowIso = new Date().toISOString();

  if (existing) {
    const patchBody: Record<string, unknown> = {
      status_pagamento: input.statusPagamento,
      updated_at: nowIso,
    };
    if (input.clienteNome?.trim()) patchBody["cliente_nome"] = input.clienteNome.trim().slice(0, 120);
    if (input.clienteEmail?.trim()) {
      patchBody["cliente_email"] = input.clienteEmail.trim().toLowerCase().slice(0, 160);
    }
    if (input.clienteTelefone?.trim()) {
      patchBody["cliente_telefone"] = input.clienteTelefone.replace(/\D/g, "").slice(0, 20);
    }
    if (Number.isFinite(input.amount) && input.amount > 0) {
      patchBody["amount"] = Number(input.amount.toFixed(2));
    }
    if (input.statusPagamento === "Pago" && !existing.data_pagamento) {
      patchBody["data_pagamento"] = input.dataPagamentoIso || nowIso;
    }

    const params = new URLSearchParams({
      id: `eq.${existing.id}`,
      select: "*,email_logs(*)",
    });
    const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
      method: "PATCH",
      body: patchBody,
      prefer: "return=representation",
    });
    return updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
  }

  const insertBody = {
    external_order_id: cleanExternalId,
    cliente_nome: (input.clienteNome || "Cliente Crocá").trim().slice(0, 120),
    cliente_email: (input.clienteEmail || "").trim().toLowerCase().slice(0, 160),
    cliente_telefone: input.clienteTelefone ? input.clienteTelefone.replace(/\D/g, "").slice(0, 20) : null,
    amount: Number.isFinite(input.amount) ? Number(input.amount.toFixed(2)) : 0,
    status_pagamento: input.statusPagamento,
    data_pagamento: input.statusPagamento === "Pago" ? input.dataPagamentoIso || nowIso : null,
    codigo_rastreio: generateSimulatedTrackingCode(cleanExternalId),
    codigo_rastreio_real: false,
    status_envio: "Aguardando postagem" as StatusEnvio,
    updated_at: nowIso,
  };

  const params = new URLSearchParams({
    on_conflict: "external_order_id",
    select: "*,email_logs(*)",
  });
  const created = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
    method: "POST",
    body: insertBody,
    prefer: "resolution=merge-duplicates,return=representation",
  });
  if (!created?.[0]) {
    throw new Error("Supabase não retornou o pedido salvo.");
  }
  return normalizePedidoRow(created[0]);
}

function minuteKeyFromIso(iso: string | null | undefined): string {
  if (!iso) return "";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "";
  return new Date(ms).toISOString().slice(0, 16); // YYYY-MM-DDTHH:mm
}

export interface ImportOrdersOutcome {
  novos: number;
  atualizados: number;
  ignorados: number;
  pedidosProcessados: PedidoRow[];
}

/**
 * Saves ONLY paid orders into Supabase using UPSERT without duplicating by external_order_id
 * or (cliente_email + data_pagamento). Never overwrites existing real tracking codes or email_logs.
 */
export async function importPaidOrdersToSupabase(
  paidOrders: ParsedSyncPayOrder[],
  ignoredPendingCount = 0,
): Promise<ImportOrdersOutcome> {
  const existingAll = await listPedidosWithLogs();
  const byExternalId = new Map<string, PedidoRow>();
  const byEmailMinute = new Map<string, PedidoRow>();

  for (const row of existingAll) {
    byExternalId.set(row.external_order_id.toUpperCase(), row);
    const mKey = `${row.cliente_email.toLowerCase()}|${minuteKeyFromIso(row.data_pagamento)}`;
    if (row.cliente_email && row.data_pagamento) {
      byEmailMinute.set(mKey, row);
    }
  }

  let novos = 0;
  let atualizados = 0;
  const processed: PedidoRow[] = [];
  const nowIso = new Date().toISOString();

  for (const item of paidOrders) {
    if (item.status_pagamento !== "Pago") continue;
    const extKey = item.external_order_id.toUpperCase();
    const emailMinKey = `${item.cliente_email.toLowerCase()}|${minuteKeyFromIso(item.data_pagamento)}`;
    const existing = byExternalId.get(extKey) ?? byEmailMinute.get(emailMinKey) ?? null;

    if (existing) {
      // Update safe metadata only; NEVER overwrite codigo_rastreio when codigo_rastreio_real is true, and never touch email_logs.
      const patchBody: Record<string, unknown> = {
        cliente_nome: item.cliente_nome || existing.cliente_nome,
        cliente_email: item.cliente_email || existing.cliente_email,
        cliente_telefone: item.cliente_telefone ?? existing.cliente_telefone,
        amount: item.amount > 0 ? item.amount : existing.amount,
        status_pagamento: "Pago",
        data_pagamento: existing.data_pagamento || item.data_pagamento,
        updated_at: nowIso,
      };
      if (!existing.codigo_rastreio) {
        patchBody["codigo_rastreio"] = generateSimulatedTrackingCode(existing.external_order_id);
        patchBody["codigo_rastreio_real"] = false;
      }

      const params = new URLSearchParams({
        id: `eq.${existing.id}`,
        select: "*,email_logs(*)",
      });
      const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
        method: "PATCH",
        body: patchBody,
        prefer: "return=representation",
      });
      const norm = updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
      byExternalId.set(norm.external_order_id.toUpperCase(), norm);
      byEmailMinute.set(emailMinKey, norm);
      processed.push(norm);
      atualizados += 1;
    } else {
      const insertBody = {
        external_order_id: item.external_order_id,
        cliente_nome: item.cliente_nome,
        cliente_email: item.cliente_email.toLowerCase(),
        cliente_telefone: item.cliente_telefone,
        amount: item.amount,
        status_pagamento: "Pago",
        data_pagamento: item.data_pagamento,
        codigo_rastreio: generateSimulatedTrackingCode(item.external_order_id),
        codigo_rastreio_real: false,
        status_envio: "Aguardando postagem" as StatusEnvio,
        updated_at: nowIso,
      };
      const params = new URLSearchParams({
        on_conflict: "external_order_id",
        select: "*,email_logs(*)",
      });
      const inserted = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
        method: "POST",
        body: insertBody,
        prefer: "resolution=merge-duplicates,return=representation",
      });
      if (inserted?.[0]) {
        const norm = normalizePedidoRow(inserted[0]);
        byExternalId.set(norm.external_order_id.toUpperCase(), norm);
        byEmailMinute.set(emailMinKey, norm);
        processed.push(norm);
        novos += 1;
      }
    }
  }

  return {
    novos,
    atualizados,
    ignorados: ignoredPendingCount,
    pedidosProcessados: processed,
  };
}

export async function updatePedidoTrackingCode(
  idOrExternalId: string,
  rawRealCode: string | null,
  alsoMarkPosted = false,
): Promise<PedidoRow | null> {
  const existing = await findPedidoByIdentifier(idOrExternalId);
  if (!existing) return null;

  const nowIso = new Date().toISOString();
  const patchBody: Record<string, unknown> = { updated_at: nowIso };

  if (rawRealCode === null || rawRealCode.trim() === "") {
    patchBody["codigo_rastreio"] = generateSimulatedTrackingCode(existing.external_order_id);
    patchBody["codigo_rastreio_real"] = false;
  } else {
    const normalized = normalizeTrackingCodeInput(rawRealCode);
    if (!normalized) return null;
    patchBody["codigo_rastreio"] = normalized;
    patchBody["codigo_rastreio_real"] = true;
  }

  if (alsoMarkPosted) {
    patchBody["status_envio"] = "Objeto postado no centro logístico";
    patchBody["status_manual"] = true;
  }

  const params = new URLSearchParams({
    id: `eq.${existing.id}`,
    select: "*,email_logs(*)",
  });

  try {
    const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
      method: "PATCH",
      body: patchBody,
      prefer: "return=representation",
    });
    return updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
  } catch (err) {
    // Graceful fallback if user created table without status_manual column
    if (err instanceof Error && err.message.includes("status_manual")) {
      delete patchBody["status_manual"];
      const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
        method: "PATCH",
        body: patchBody,
        prefer: "return=representation",
      });
      return updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
    }
    throw err;
  }
}

export async function updatePedidoStatusEnvio(
  idOrExternalId: string,
  statusEnvio: StatusEnvio | null,
): Promise<PedidoRow | null> {
  const existing = await findPedidoByIdentifier(idOrExternalId);
  if (!existing) return null;

  const nowIso = new Date().toISOString();
  const patchBody: Record<string, unknown> = {
    updated_at: nowIso,
    status_envio: statusEnvio ?? "Aguardando postagem",
    status_manual: statusEnvio !== null,
  };

  const params = new URLSearchParams({
    id: `eq.${existing.id}`,
    select: "*,email_logs(*)",
  });

  try {
    const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
      method: "PATCH",
      body: patchBody,
      prefer: "return=representation",
    });
    return updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
  } catch (err) {
    if (err instanceof Error && err.message.includes("status_manual")) {
      delete patchBody["status_manual"];
      const updated = await supabaseFetch<Record<string, unknown>[]>(`pedidos?${params.toString()}`, {
        method: "PATCH",
        body: patchBody,
        prefer: "return=representation",
      });
      return updated?.[0] ? normalizePedidoRow(updated[0]) : existing;
    }
    throw err;
  }
}

export async function insertEmailLog(entry: {
  pedido_id: string;
  etapa: EmailEtapa;
  email_destino: string;
  resend_id: string | null;
  status: "enviado" | "erro";
  erro_detalhe: string | null;
  enviado_em?: string;
}): Promise<EmailLogRow> {
  const body = {
    pedido_id: entry.pedido_id,
    etapa: entry.etapa,
    email_destino: entry.email_destino.toLowerCase(),
    resend_id: entry.resend_id,
    status: entry.status,
    erro_detalhe: entry.erro_detalhe,
    enviado_em: entry.enviado_em || new Date().toISOString(),
  };

  const inserted = await supabaseFetch<Record<string, unknown>[]>("email_logs", {
    method: "POST",
    body,
    prefer: "return=representation",
  });
  const raw = inserted?.[0] ?? body;
  return {
    id: String((raw as Record<string, unknown>)["id"] ?? ""),
    pedido_id: String((raw as Record<string, unknown>)["pedido_id"] ?? entry.pedido_id),
    etapa: entry.etapa,
    email_destino: entry.email_destino.toLowerCase(),
    resend_id: entry.resend_id,
    status: entry.status,
    erro_detalhe: entry.erro_detalhe,
    enviado_em: String((raw as Record<string, unknown>)["enviado_em"] ?? body.enviado_em),
  };
}

export interface AdminOrdersSummary {
  totalOrders: number;
  paidOrders: number;
  awaitingPost: number;
  inTransit: number;
  delivered: number;
  emailErrors: number;
  withoutEmailSent: number;
  pendingDueEmails: number;
}

export function computeAdminOrdersSummary(pedidos: PedidoRow[], now = Date.now()): AdminOrdersSummary {
  let paidOrders = 0;
  let awaitingPost = 0;
  let inTransit = 0;
  let delivered = 0;
  let emailErrors = 0;
  let withoutEmailSent = 0;
  let pendingDueEmails = 0;

  for (const pedido of pedidos) {
    const logs = pedido.email_logs ?? [];
    const hasSentAny = logs.some((l) => l.status === "enviado");
    const hasError = logs.some((l) => l.status === "erro");
    if (hasError) emailErrors += 1;

    if (pedido.status_pagamento === "Pago") {
      paidOrders += 1;
      if (!hasSentAny) withoutEmailSent += 1;
      if (getNextDueEmailEtapa(pedido, now) !== null) pendingDueEmails += 1;

      const view = computeTrackingView(pedido, now);
      if (
        view.statusEnvio === "Pagamento confirmado" ||
        view.statusEnvio === "Aguardando postagem"
      ) {
        awaitingPost += 1;
      } else if (
        view.statusEnvio === "Objeto postado no centro logístico" ||
        view.statusEnvio === "Em trânsito" ||
        view.statusEnvio === "Saiu para entrega"
      ) {
        inTransit += 1;
      } else if (view.statusEnvio === "Entregue") {
        delivered += 1;
      }
    }
  }

  return {
    totalOrders: pedidos.length,
    paidOrders,
    awaitingPost,
    inTransit,
    delivered,
    emailErrors,
    withoutEmailSent,
    pendingDueEmails,
  };
}

export function serializeAdminOrder(pedido: PedidoRow, now = Date.now()) {
  const tracking = computeTrackingView(pedido, now);
  const logs = pedido.email_logs ?? [];
  const hasSentAny = logs.some((l) => l.status === "enviado");
  const hasEmailError = logs.some((l) => l.status === "erro");
  const latestEmailError = [...logs].reverse().find((l) => l.status === "erro")?.erro_detalhe ?? null;
  const nextDueEtapa = getNextDueEmailEtapa(pedido, now);

  return {
    ...pedido,
    tracking,
    hasSentAny,
    hasEmailError,
    latestEmailError,
    nextDueEtapa,
  };
}
