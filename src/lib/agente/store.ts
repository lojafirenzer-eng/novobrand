// Supabase da Camila: tabelas agente_kb (base viva) e chat_conversas (histórico). SQL em supabase/agente.sql.
import { readEnv } from "@/lib/recovery/edge-crypto";
import base from "../../data/croca_agente_100_conversas.json";

export type KbItem = {
  id: string; // uuid no Supabase ou "local-<n>" quando vem do arquivo
  categoria: string;
  desejo_primitivo: string;
  pergunta_cliente: string;
  resposta_camila: string;
  ativo: boolean;
  usos: number;
  created_at?: string | undefined;
};

export type ConversaRow = {
  id: string;
  session_id: string;
  pagina_atual: string | null;
  gatilho_ativo: string | null;
  mensagem_cliente: string;
  resposta_camila: string;
  kb_id_usado: string | null;
  score_confianca: number;
  revisado: boolean;
  created_at: string;
};

type ArquivoConversa = { id: number; categoria: string; desejo_primitivo: string; cliente: string; resposta: string };

export const KB_LOCAL: KbItem[] = (base as ArquivoConversa[]).map((c) => ({
  id: `local-${c.id}`,
  categoria: c.categoria,
  desejo_primitivo: c.desejo_primitivo,
  pergunta_cliente: c.cliente,
  resposta_camila: c.resposta,
  ativo: true,
  usos: 0,
}));

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function cfg(): { url: string; key: string } | null {
  const url = (readEnv("SUPABASE_URL") || "").trim().replace(/\/+$/, "");
  const key = (readEnv("SUPABASE_SERVICE_ROLE_KEY") || "").trim();
  return url && key && /^https?:\/\//i.test(url) ? { url, key } : null;
}

export function agenteSupabaseOk(): boolean {
  return cfg() !== null;
}

export async function sb<T>(
  path: string,
  opts: { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown; prefer?: string; timeoutMs?: number } = {},
): Promise<{ data: T; total: number | null }> {
  const c = cfg();
  if (!c) throw new Error("Supabase não configurado (SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY).");
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 6000);
  try {
    const headers: Record<string, string> = { apikey: c.key, authorization: `Bearer ${c.key}`, accept: "application/json" };
    if (opts.body !== undefined) headers["content-type"] = "application/json";
    if (opts.prefer) headers["prefer"] = opts.prefer;
    const res = await fetch(`${c.url}/rest/v1/${path}`, {
      method: opts.method ?? "GET",
      headers,
      signal: ctrl.signal,
      ...(opts.body !== undefined ? { body: JSON.stringify(opts.body) } : {}),
    });
    const text = await res.text().catch(() => "");
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = text;
    }
    if (!res.ok) {
      const msg = data && typeof data === "object" && "message" in data ? String((data as { message: unknown }).message) : text.slice(0, 200);
      throw new Error(`Supabase (${res.status}): ${msg}`);
    }
    const range = res.headers.get("content-range");
    const total = range && range.includes("/") ? Number(range.split("/")[1]) : null;
    return { data: data as T, total: Number.isFinite(total) ? total : null };
  } finally {
    clearTimeout(timer);
  }
}

function normKb(r: Record<string, unknown>): KbItem {
  return {
    id: String(r["id"] ?? ""),
    categoria: String(r["categoria"] ?? "geral"),
    desejo_primitivo: String(r["desejo_primitivo"] ?? ""),
    pergunta_cliente: String(r["pergunta_cliente"] ?? ""),
    resposta_camila: String(r["resposta_camila"] ?? ""),
    ativo: r["ativo"] !== false,
    usos: Number(r["usos"] ?? 0),
    created_at: typeof r["created_at"] === "string" ? r["created_at"] : undefined,
  };
}

// ---------- Base usada pelo chat (com cache curto e plano B no arquivo local) ----------
const CACHE_MS = 60_000;
let cache: { at: number; itens: KbItem[]; fonte: "supabase" | "local" } | null = null;

export function limparCacheKb() {
  cache = null;
}

export async function carregarKbAtiva(agora = Date.now()): Promise<{ itens: KbItem[]; fonte: "supabase" | "local" }> {
  if (cache && agora - cache.at < CACHE_MS) return cache;
  if (agenteSupabaseOk()) {
    try {
      const { data } = await sb<Record<string, unknown>[]>("agente_kb?select=*&ativo=eq.true&limit=2000", { timeoutMs: 3500 });
      const itens = (data ?? []).map(normKb).filter((k) => k.pergunta_cliente && k.resposta_camila);
      // Tabela ainda vazia (antes da carga inicial): usa o arquivo local.
      if (itens.length) {
        cache = { at: agora, itens, fonte: "supabase" };
        return cache;
      }
    } catch (err) {
      console.error("Agente KB: Supabase indisponível, usando arquivo local.", err instanceof Error ? err.message : "");
    }
  }
  cache = { at: agora, itens: KB_LOCAL, fonte: "local" };
  return cache;
}

export async function registrarUso(kbId: string): Promise<void> {
  if (!UUID_RE.test(kbId) || !agenteSupabaseOk()) return;
  await sb("rpc/agente_kb_incrementar_uso", { method: "POST", body: { kb: kbId }, timeoutMs: 2500 }).catch(() => {});
}

export async function salvarConversa(row: Omit<ConversaRow, "id" | "revisado" | "created_at">): Promise<void> {
  if (!agenteSupabaseOk()) return;
  await sb("chat_conversas", {
    method: "POST",
    prefer: "return=minimal",
    timeoutMs: 2500,
    body: { ...row, kb_id_usado: row.kb_id_usado && UUID_RE.test(row.kb_id_usado) ? row.kb_id_usado : null },
  }).catch((err) => console.error("Agente: não salvou a conversa.", err instanceof Error ? err.message : ""));
}

// ---------- Admin ----------
export const LIMITE_BAIXA_CONFIANCA = 45;

async function contar(path: string): Promise<number> {
  const { total } = await sb<unknown[]>(`${path}${path.includes("?") ? "&" : "?"}select=id&limit=1`, { prefer: "count=exact" });
  return total ?? 0;
}

export async function resumoAgente() {
  const [totalConversas, baixaConfianca, revisadas, kbAtivas, kbTotal] = await Promise.all([
    contar("chat_conversas"),
    contar(`chat_conversas?revisado=eq.false&score_confianca=lt.${LIMITE_BAIXA_CONFIANCA}`),
    contar("chat_conversas?revisado=eq.true"),
    contar("agente_kb?ativo=eq.true"),
    contar("agente_kb"),
  ]);
  return { totalConversas, baixaConfianca, revisadas, kbAtivas, kbTotal };
}

export async function listarConversas(filtro: "todas" | "baixa" | "revisadas", limite = 150): Promise<ConversaRow[]> {
  const p = new URLSearchParams({ select: "*", limit: String(limite) });
  if (filtro === "baixa") {
    p.set("revisado", "eq.false");
    p.set("score_confianca", `lt.${LIMITE_BAIXA_CONFIANCA}`);
    p.set("order", "score_confianca.asc,created_at.desc");
  } else if (filtro === "revisadas") {
    p.set("revisado", "eq.true");
    p.set("order", "created_at.desc");
  } else {
    p.set("order", "revisado.asc,score_confianca.asc,created_at.desc");
  }
  const { data } = await sb<ConversaRow[]>(`chat_conversas?${p.toString()}`);
  return (data ?? []).map((r) => ({ ...r, score_confianca: Number(r.score_confianca) }));
}

export async function listarKb(busca = ""): Promise<KbItem[]> {
  const p = new URLSearchParams({ select: "*", order: "ativo.desc,usos.desc,created_at.desc", limit: "1000" });
  const q = busca.replace(/[(),*%]/g, " ").trim().slice(0, 80);
  if (q) p.set("or", `(pergunta_cliente.ilike.*${q}*,resposta_camila.ilike.*${q}*,categoria.ilike.*${q}*)`);
  const { data } = await sb<Record<string, unknown>[]>(`agente_kb?${p.toString()}`);
  return (data ?? []).map(normKb);
}

export type KbEntrada = {
  id?: string | undefined;
  categoria: string;
  desejo_primitivo: string;
  pergunta_cliente: string;
  resposta_camila: string;
  ativo?: boolean | undefined;
};

/** Cria ou atualiza uma frase. Se a mesma pergunta já existe, atualiza a existente. */
export async function salvarKb(e: KbEntrada): Promise<KbItem> {
  const body = {
    categoria: e.categoria.trim() || "geral",
    desejo_primitivo: e.desejo_primitivo.trim(),
    pergunta_cliente: e.pergunta_cliente.trim(),
    resposta_camila: e.resposta_camila.trim(),
    ativo: e.ativo !== false,
  };
  let id = e.id && UUID_RE.test(e.id) ? e.id : null;
  if (!id) {
    const { data } = await sb<{ id: string }[]>(`agente_kb?select=id&pergunta_cliente=ilike.${encodeURIComponent(body.pergunta_cliente.replace(/[*%]/g, ""))}&limit=1`);
    id = data?.[0]?.id ?? null;
  }
  const res = id
    ? await sb<Record<string, unknown>[]>(`agente_kb?id=eq.${id}`, { method: "PATCH", body, prefer: "return=representation" })
    : await sb<Record<string, unknown>[]>("agente_kb", { method: "POST", body, prefer: "return=representation" });
  limparCacheKb();
  return normKb(res.data[0] ?? {});
}

export async function definirAtivoKb(id: string, ativo: boolean): Promise<void> {
  if (!UUID_RE.test(id)) throw new Error("Frase inválida.");
  await sb(`agente_kb?id=eq.${id}`, { method: "PATCH", body: { ativo }, prefer: "return=minimal" });
  limparCacheKb();
}

export async function marcarConversaRevisada(id: string): Promise<void> {
  if (!UUID_RE.test(id)) return;
  await sb(`chat_conversas?id=eq.${id}`, { method: "PATCH", body: { revisado: true }, prefer: "return=minimal" });
}

/** Carga inicial: insere as conversas do arquivo que ainda não estão na base (pela pergunta). */
export async function carregarBaseInicial(): Promise<{ inseridas: number; jaExistiam: number }> {
  const { data } = await sb<{ pergunta_cliente: string }[]>("agente_kb?select=pergunta_cliente&limit=5000");
  const existentes = new Set((data ?? []).map((r) => r.pergunta_cliente.trim().toLowerCase()));
  const novas = KB_LOCAL.filter((k) => !existentes.has(k.pergunta_cliente.trim().toLowerCase())).map((k) => ({
    categoria: k.categoria,
    desejo_primitivo: k.desejo_primitivo,
    pergunta_cliente: k.pergunta_cliente,
    resposta_camila: k.resposta_camila,
    ativo: true,
  }));
  if (novas.length) await sb("agente_kb", { method: "POST", body: novas, prefer: "return=minimal", timeoutMs: 10000 });
  limparCacheKb();
  return { inseridas: novas.length, jaExistiam: KB_LOCAL.length - novas.length };
}
