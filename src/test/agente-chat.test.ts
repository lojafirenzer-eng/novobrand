import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleChatConversao, melhoresCorrespondencias, pontuar, quebrar, responderPelaBase, SCORE_MINIMO, tokens } from "@/lib/agente/chat";
import { handleAgenteAdmin } from "@/lib/agente/admin-router";
import { KB_LOCAL, limparCacheKb } from "@/lib/agente/store";

const chamar = (body: unknown) =>
  handleChatConversao(
    new Request("https://www.croca.shop/api/chat-conversao", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": `10.0.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}` },
      body: JSON.stringify(body),
    }),
  );

describe("base local da Camila", () => {
  it("tem mais de 100 conversas e nenhuma promete o que a loja não tem", () => {
    expect(KB_LOCAL.length).toBeGreaterThanOrEqual(102);
    for (const c of KB_LOCAL) expect(c.resposta_camila).not.toMatch(/meio amargo|acima de R\$ ?97|saindo direto hoje/i);
  });
});

describe("motor interno de correspondência", () => {
  it("dá nota de 0 a 100", () => {
    expect(pontuar(tokens("vocês entregam no brasil todo?"), tokens("Vocês entregam em todo o Brasil?"), true)).toBe(100);
    expect(pontuar(tokens("xyzw qwerty"), tokens("Qual o valor do frete?"), false)).toBe(0);
  });

  it("acha a frase certa com nota alta", () => {
    const casos: [string, string][] = [
      ["vocês entregam no brasil todo?", "frete_rastreamento"],
      ["quero dar de presente pra minha namorada", "presente_surpresa"],
      ["tem cupom de desconto?", "preco_objecoes"],
      ["precisa guardar na geladeira?", "textura_liofilizacao"],
    ];
    for (const [msg, cat] of casos) {
      const [top] = melhoresCorrespondencias(msg, KB_LOCAL, 1);
      expect(top!.item.categoria).toBe(cat);
      expect(top!.score).toBeGreaterThanOrEqual(SCORE_MINIMO);
    }
    expect(responderPelaBase("isso é robô ou pessoa?", KB_LOCAL).respostas.join(" ")).toMatch(/assistente virtual/);
  });

  it("fora do padrão: acolhe, aponta o e-mail e fica com nota baixa", () => {
    const r = responderPelaBase("vocês patrocinam time de futebol amador?", KB_LOCAL);
    expect(r.fonte).toBe("acolhimento");
    expect(r.score).toBeLessThan(SCORE_MINIMO);
    expect(r.respostas.join(" ")).toMatch(/vendas@croca\.shop/);
    expect(r.kbId).toBeNull();
  });

  it("cumprimento simples recebe um oi, não vai para revisão", () => {
    const r = responderPelaBase("oi, boa tarde!", KB_LOCAL);
    expect(r.score).toBe(100);
    expect(r.respostas[0]).toMatch(/^Oi!/);
  });

  it("quebra respostas longas em até 2 balões", () => {
    expect(quebrar("Curta.")).toEqual(["Curta."]);
    expect(quebrar("Primeira. || Segunda.")).toEqual(["Primeira.", "Segunda."]);
  });
});

describe("POST /api/chat-conversao com Supabase", () => {
  const chamadas: { url: string; method: string; body: any }[] = [];
  beforeEach(() => {
    limparCacheKb();
    chamadas.length = 0;
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("SUPABASE_URL", "https://exemplo.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        chamadas.push({ url, method: init?.method ?? "GET", body: init?.body ? JSON.parse(String(init.body)) : null });
        if (url.includes("/agente_kb?select=*&ativo=eq.true")) {
          return new Response(
            JSON.stringify([
              { id: "11111111-1111-4111-8111-111111111111", categoria: "frete_rastreamento", desejo_primitivo: "Livre do medo e da dor", pergunta_cliente: "Qual o valor do frete?", resposta_camila: "Correios Grátis em qualquer pedido!", ativo: true, usos: 3 },
            ]),
            { status: 200 },
          );
        }
        return new Response("", { status: 201 });
      }),
    );
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    limparCacheKb();
  });

  it("responde pela base do Supabase, soma o uso e salva a conversa", async () => {
    const res = await chamar({ mensagem: "qual o valor do frete?", paginaAtual: "/produto/ao-leite", gatilhoAtivo: "inatividade", sessionId: "sessao_teste_1" });
    const data = await res.json();
    expect(data.respostas).toEqual(["Correios Grátis em qualquer pedido!"]);
    expect(data.score).toBeGreaterThanOrEqual(SCORE_MINIMO);
    const uso = chamadas.find((c) => c.url.endsWith("/rpc/agente_kb_incrementar_uso"));
    expect(uso?.body).toEqual({ kb: "11111111-1111-4111-8111-111111111111" });
    const salva = chamadas.find((c) => c.url.endsWith("/chat_conversas") && c.method === "POST");
    expect(salva?.body).toMatchObject({ session_id: "sessao_teste_1", pagina_atual: "/produto/ao-leite", gatilho_ativo: "inatividade", kb_id_usado: "11111111-1111-4111-8111-111111111111" });
  });

  it("pergunta fora do padrão é salva com nota baixa e sem frase usada", async () => {
    const data = await (await chamar({ mensagem: "vocês patrocinam time de futebol?", sessionId: "sessao_teste_2" })).json();
    expect(data.fonte).toBe("acolhimento");
    expect(chamadas.some((c) => c.url.endsWith("/rpc/agente_kb_incrementar_uso"))).toBe(false);
    const salva = chamadas.find((c) => c.url.endsWith("/chat_conversas"));
    expect(salva?.body.score_confianca).toBeLessThan(SCORE_MINIMO);
    expect(salva?.body.kb_id_usado).toBeNull();
  });

  it("se o Supabase cair, usa o arquivo local e não quebra", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("rede"); }));
    const data = await (await chamar({ mensagem: "Vocês entregam em todo o Brasil?" })).json();
    expect(data.fonte).toBe("base");
    expect(data.respostas.join(" ")).toMatch(/Correios/);
  });

  it("recusa mensagem vazia", async () => {
    expect((await chamar({ mensagem: "  " })).status).toBe(400);
  });
});

describe("admin da Camila", () => {
  it("exige o login do painel", async () => {
    const res = await handleAgenteAdmin(new Request("https://www.croca.shop/api/admin/agente/resumo"));
    expect(res?.status).toBe(401);
  });
  it("ignora rotas que não são da Camila", async () => {
    expect(await handleAgenteAdmin(new Request("https://www.croca.shop/api/admin/pedidos"))).toBeNull();
  });
});
