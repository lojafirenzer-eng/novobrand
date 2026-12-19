// API da aba "Chat / IA" do /admin. Todas as rotas exigem o mesmo login do painel (ADMIN_PASSWORD).
//   GET  /api/admin/agente/resumo
//   GET  /api/admin/agente/conversas?filtro=todas|baixa|revisadas
//   GET  /api/admin/agente/kb?q=texto
//   POST /api/admin/agente/kb            { id?, categoria, desejo_primitivo, pergunta_cliente, resposta_camila, ativo?, conversa_id? }
//   POST /api/admin/agente/kb/ativo      { id, ativo }
//   POST /api/admin/agente/conversa/revisada { id }
//   POST /api/admin/agente/seed          (carga inicial das conversas do arquivo, sem duplicar)
import { verifyAdminRequest } from "@/lib/recovery/auth";
import {
  agenteSupabaseOk,
  carregarBaseInicial,
  definirAtivoKb,
  listarConversas,
  listarKb,
  marcarConversaRevisada,
  resumoAgente,
  salvarKb,
} from "./store";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function handleAgenteAdmin(request: Request): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  if (!path.startsWith("/api/admin/agente/")) return null;
  if (!verifyAdminRequest(request)) return json({ error: "Sessão expirada. Entre de novo com a senha do painel." }, 401);
  if (!agenteSupabaseOk()) return json({ error: "Configure SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY na Vercel." }, 503);

  try {
    if (request.method === "GET" && path === "/api/admin/agente/resumo") return json(await resumoAgente());

    if (request.method === "GET" && path === "/api/admin/agente/conversas") {
      const f = url.searchParams.get("filtro");
      return json({ conversas: await listarConversas(f === "baixa" || f === "revisadas" ? f : "todas") });
    }

    if (request.method === "GET" && path === "/api/admin/agente/kb") return json({ itens: await listarKb(url.searchParams.get("q") || "") });

    if (request.method !== "POST") return json({ error: "Método não permitido." }, 405);
    const body = ((await request.json().catch(() => ({}))) ?? {}) as Record<string, unknown>;

    if (path === "/api/admin/agente/kb") {
      const pergunta = texto(body["pergunta_cliente"], 500);
      const resposta = texto(body["resposta_camila"], 1200);
      if (pergunta.length < 3 || resposta.length < 3) return json({ error: "Preencha a pergunta do cliente e a resposta da Camila." }, 400);
      const item = await salvarKb({
        id: texto(body["id"], 40) || undefined,
        categoria: texto(body["categoria"], 60) || "geral",
        desejo_primitivo: texto(body["desejo_primitivo"], 120),
        pergunta_cliente: pergunta,
        resposta_camila: resposta,
        ativo: body["ativo"] !== false,
      });
      const conversaId = texto(body["conversa_id"], 40);
      if (conversaId) await marcarConversaRevisada(conversaId);
      return json({ ok: true, item });
    }

    if (path === "/api/admin/agente/kb/ativo") {
      await definirAtivoKb(texto(body["id"], 40), body["ativo"] === true);
      return json({ ok: true });
    }

    if (path === "/api/admin/agente/conversa/revisada") {
      await marcarConversaRevisada(texto(body["id"], 40));
      return json({ ok: true });
    }

    if (path === "/api/admin/agente/seed") return json({ ok: true, ...(await carregarBaseInicial()) });

    return json({ error: "Rota não encontrada." }, 404);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Erro inesperado.";
    const semTabela = /agente_kb|chat_conversas|does not exist|schema cache/i.test(msg);
    return json({ error: semTabela ? "As tabelas da Camila ainda não existem. Rode supabase/agente.sql no SQL Editor do Supabase." : msg }, 500);
  }
}
