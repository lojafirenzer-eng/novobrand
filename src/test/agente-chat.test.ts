import { afterEach, describe, expect, it, vi } from "vitest";
import { CONVERSAS, conversasParecidas, handleChatConversao, montarSystemInstruction, quebrar, respostaDaBase } from "@/lib/agente/chat";

const chamar = (body: unknown) =>
  handleChatConversao(
    new Request("https://www.croca.shop/api/chat-conversao", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${Math.floor(Math.random() * 200)}` },
      body: JSON.stringify(body),
    }),
  );

describe("base de conversas da Camila", () => {
  it("tem mais de 100 conversas e nenhuma promete o que a loja não tem", () => {
    expect(CONVERSAS.length).toBeGreaterThanOrEqual(102);
    for (const c of CONVERSAS) {
      expect(c.resposta).not.toMatch(/meio amargo|acima de R\$ ?97|saindo direto hoje/i);
    }
  });

  it("acha a conversa certa por similaridade", () => {
    expect(conversasParecidas("vocês entregam no brasil todo?", 1)[0]!.conversa.categoria).toBe("frete_rastreamento");
    expect(conversasParecidas("quero dar de presente pra minha namorada", 1)[0]!.conversa.categoria).toBe("presente_surpresa");
    expect(conversasParecidas("tem cupom de desconto?", 1)[0]!.conversa.categoria).toBe("preco_objecoes");
    expect(respostaDaBase("isso é robô ou pessoa?").respostas.join(" ")).toMatch(/assistente virtual/);
  });

  it("sem pista nenhuma, pergunta de volta em vez de chutar", () => {
    expect(respostaDaBase("xyzw qwerty").respostas[0]).toMatch(/sabor, entrega ou pagamento/);
  });

  it("quebra respostas longas em até 2 balões", () => {
    expect(quebrar("Curta.")).toEqual(["Curta."]);
    expect(quebrar("Primeira parte. || Segunda parte.")).toEqual(["Primeira parte.", "Segunda parte."]);
    const longa = "Despachamos de São Paulo em até 24 h úteis depois da confirmação. O Correios Grátis leva de 11 a 14 dias úteis, o SEDEX de 9 a 12 e o Expresso de 6 a 8. Você escolhe no checkout.";
    expect(quebrar(longa)).toHaveLength(2);
  });

  it("o prompt traz persona, transparência, fatos e exemplos", () => {
    const p = montarSystemInstruction(CONVERSAS.slice(0, 3), "/checkout", "pix_pendente");
    expect(p).toMatch(/Camila/);
    expect(p).toMatch(/assistente virtual/);
    expect(p).toMatch(/R\$ 35,89/);
    expect(p).toMatch(/Atração e Status/);
    expect(p).toMatch(/\/checkout/);
  });
});

describe("POST /api/chat-conversao", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sem GEMINI_API_KEY responde pela base", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    const res = await chamar({ mensagem: "Qual o valor do frete?", historico: [], paginaAtual: "/" });
    const data = await res.json();
    expect(data.fonte).toBe("base");
    expect(data.respostas.join(" ")).toMatch(/Correios Grátis/);
  });

  it("com GEMINI_API_KEY usa o Gemini com systemInstruction e exemplos", async () => {
    vi.stubEnv("GEMINI_API_KEY", "teste");
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "Vai de Ao Leite! || Quer ver os kits?" }] } }] }), { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const res = await chamar({ mensagem: "qual sabor pra primeira vez?", historico: [{ autor: "camila", texto: "Oi!" }], paginaAtual: "/produto/ao-leite" });
    const data = await res.json();
    expect(data).toEqual({ respostas: ["Vai de Ao Leite!", "Quer ver os kits?"], fonte: "gemini" });
    const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain("gemini-2.5-flash:generateContent");
    const body = JSON.parse(String(init.body));
    expect(body.systemInstruction.parts[0].text).toMatch(/EXEMPLOS DE TOM/);
    expect(body.contents[0].role).toBe("user");
  });

  it("se o Gemini falhar, cai na base sem erro", async () => {
    vi.stubEnv("GEMINI_API_KEY", "teste");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("erro", { status: 500 })));
    const data = await (await chamar({ mensagem: "o site é confiável?" })).json();
    expect(data.fonte).toBe("base");
    expect(data.respostas.length).toBeGreaterThan(0);
  });

  it("recusa mensagem vazia", async () => {
    expect((await chamar({ mensagem: "  " })).status).toBe(400);
  });
});
