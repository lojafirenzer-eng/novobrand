// Cérebro da Camila (assistente virtual da Crocá). POST /api/chat-conversao
// Com GEMINI_API_KEY: Gemini responde usando a persona + as conversas mais parecidas da base.
// Sem a chave, com erro ou demora: responde direto pela conversa mais parecida da base (nunca fica fora do ar).
import base from "../../data/croca_agente_100_conversas.json";

export type Conversa = { id: number; categoria: string; desejo_primitivo: string; cliente: string; resposta: string };
export type Mensagem = { autor: "cliente" | "camila"; texto: string };
export type PedidoChat = { mensagem: string; historico?: Mensagem[]; paginaAtual?: string; gatilhoAtivo?: string | null };
export type RespostaChat = { respostas: string[]; fonte: "gemini" | "base"; categoria?: string };

export const CONVERSAS = base as Conversa[];

// Modelo e tempo limite (troque aqui ou por GEMINI_MODEL).
export const GEMINI_MODEL_PADRAO = "gemini-2.5-flash";
export const GEMINI_TIMEOUT_MS = 9000;
const EXEMPLOS_NO_PROMPT = 7;

const STOP = new Set(
  "a o as os um uma uns umas de da do das dos e é em no na nos nas pra para por com sem que se me te eu voce você vocês voces ele ela isso esse essa este esta ai aí lá la tem ter tá ta to tô ou mais muito mas meu minha seu sua qual quais como quando onde porque por quê pq já ja so só bem vai vou ser foi era são sao sim não nao oi olá ola boa bom dia tarde noite tudo".split(" "),
);

// Palavras que puxam a categoria certa mesmo quando o cliente escreve diferente da base.
const PISTAS: Record<string, string[]> = {
  sabor_primeira_compra: ["sabor", "sabores", "recomenda", "indica", "primeira", "provar", "escolher", "doce", "leite", "branco", "rubi", "limao", "cacau", "zero", "kit", "quizz"],
  presente_surpresa: ["presente", "presentear", "namorada", "namorado", "mae", "pai", "aniversario", "surpresa", "surpreender", "embalagem", "amigo", "amiga", "esposa", "marido"],
  confianca_seguranca: ["confiavel", "golpe", "seguro", "segura", "medo", "receber", "confiar", "suporte", "email", "dados", "robo", "pessoa", "humano", "atendente", "parcelar", "cartao"],
  comparacao_diferencial: ["diferenca", "mercado", "comum", "normal", "bombom", "imitacao", "melhor", "parecido"],
  textura_liofilizacao: ["liofilizado", "liofilizacao", "crocante", "murcho", "duro", "textura", "geladeira", "guardar", "derrete", "derretido", "calor", "validade"],
  ingredientes_saude: ["calorico", "calorias", "acucar", "acucarado", "gluten", "lactose", "vegano", "conservante", "saudavel", "dieta", "treino", "ingredientes", "alergia"],
  preco_objecoes: ["caro", "preco", "cupom", "desconto", "valor", "barato", "promocao", "taxa", "economizar"],
  frete_rastreamento: ["frete", "prazo", "chega", "chegar", "demora", "entrega", "entregam", "rastreio", "rastrear", "codigo", "correios", "sedex", "endereco", "postado"],
  prova_social: ["pessoal", "gosta", "gostam", "vendido", "pedido", "avaliacao", "avaliacoes", "nota", "clientes", "familia", "sucesso"],
  abandono_fechamento: ["depois", "pix", "pagar", "carrinho", "duvida", "finalizar", "fechar", "cpf", "olhada", "concluir"],
};

export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9%\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(texto: string): string[] {
  return normalizar(texto)
    .split(" ")
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => (t.length > 4 && t.endsWith("s") ? t.slice(0, -1) : t));
}

const BASE_TOKENS = CONVERSAS.map((c) => new Set(tokens(c.cliente)));

function categoriaProvavel(tk: string[]): string | null {
  let melhor: string | null = null;
  let pontos = 0;
  for (const [cat, pistas] of Object.entries(PISTAS)) {
    const p = tk.filter((t) => pistas.some((x) => t === x || t.startsWith(x))).length;
    if (p > pontos) {
      pontos = p;
      melhor = cat;
    }
  }
  return melhor;
}

/** As conversas da base mais parecidas com a mensagem (palavras em comum + categoria provável). */
export function conversasParecidas(mensagem: string, quantas = EXEMPLOS_NO_PROMPT, gatilho?: string | null): { conversa: Conversa; pontos: number }[] {
  const tk = tokens(mensagem);
  const cat = categoriaProvavel(tk) ?? categoriaDoGatilho(gatilho);
  return CONVERSAS.map((conversa, i) => {
    const alvo = BASE_TOKENS[i]!;
    const comuns = tk.filter((t) => alvo.has(t)).length;
    const parcial = tk.filter((t) => t.length >= 5 && [...alvo].some((a) => a.startsWith(t.slice(0, 5)))).length;
    const pontos = comuns * 2 + parcial * 0.6 + (cat && conversa.categoria === cat ? 1.5 : 0);
    return { conversa, pontos: alvo.size ? pontos / Math.sqrt(alvo.size) : 0 };
  })
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, quantas);
}

function categoriaDoGatilho(g?: string | null): string | null {
  switch (g) {
    case "abandono_carrinho":
    case "pix_pendente":
      return "abandono_fechamento";
    case "saida_checkout":
      return "confianca_seguranca";
    case "indecisao_sabores":
    case "inatividade":
    case "saida_rapida":
      return "sabor_primeira_compra";
    case "rolagem_profunda":
    case "retorno_aba":
      return "prova_social";
    default:
      return null;
  }
}

/** Plano B: resposta da base mais parecida. Sem nenhuma pista, pergunta de volta de um jeito leve. */
export function respostaDaBase(mensagem: string, gatilho?: string | null): RespostaChat {
  const [top] = conversasParecidas(mensagem, 1, gatilho);
  if (!top || top.pontos < 0.9) {
    return {
      respostas: ["Me conta um pouquinho mais pra eu te ajudar certinho: sua dúvida é sobre sabor, entrega ou pagamento?"],
      fonte: "base",
    };
  }
  return { respostas: quebrar(top.conversa.resposta), fonte: "base", categoria: top.conversa.categoria };
}

/** Quebra respostas maiores em até 2 balões, como alguém digitando no WhatsApp. */
export function quebrar(texto: string): string[] {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (limpo.includes("||")) return limpo.split("||").map((s) => s.trim()).filter(Boolean).slice(0, 2);
  if (limpo.length <= 150) return [limpo];
  const frases = limpo.match(/[^.!?]+[.!?]+["')]*\s*|[^.!?]+$/g)?.map((s) => s.trim()).filter(Boolean) ?? [limpo];
  if (frases.length < 2) return [limpo];
  let corte = 1;
  let soma = frases[0]!.length;
  while (corte < frases.length - 1 && soma < limpo.length / 2) soma += frases[corte++]!.length;
  return [frases.slice(0, corte).join(" "), frases.slice(corte).join(" ")];
}

export function montarSystemInstruction(exemplos: Conversa[], paginaAtual?: string, gatilho?: string | null): string {
  const exs = exemplos
    .map((c) => `Cliente: ${c.cliente}\nCamila: ${c.resposta}\n(desejo: ${c.desejo_primitivo})`)
    .join("\n\n");
  return `Você é a Camila, da equipe Crocá (croca.shop), no chat da loja. Fala como uma pessoa brasileira de verdade: leve, acolhedora, consultiva, direta. Nada de frases de robô ("Como posso ajudar hoje?", menus, "Digite 1").

TRANSPARÊNCIA: você é a assistente virtual da Crocá. Se perguntarem se é robô, IA ou pessoa, diga com leveza que é a assistente virtual e que a equipe humana atende em vendas@croca.shop. Nunca diga que é humana.

FORMATO: 1 a 3 frases curtas, português do Brasil natural, no máximo 1 emoji sutil. Se precisar de mais de uma ideia, separe em 2 balões com "||". Termine guiando para uma escolha simples (um sabor, um kit, o /quizz ou o checkout), sem pressão de vendedor.

MENTALIDADE (8 desejos primitivos): principais Atração e Status; apoio: Proteger quem ama, Livre do medo e da dor, Vida confortável, Aprovação social, Comida e bebida, Vida e saúde. Use o desejo que combina com a dúvida, de forma sutil.

FATOS DA LOJA (use só estes; se não souber, diga que confirma com a equipe em vendas@croca.shop):
- Produto: morango inteiro liofilizado coberto (drageado) de chocolate. Pacote de 250 g por R$ 35,89. Mesmo preço no Pix e no cartão (até 5x).
- 7 sabores: Ao Leite, Branco, Rubi, Limão Siciliano, 70% Cacau, Preto Zero Açúcar & Vegano, Branco Zero Açúcar & Vegano. Só os dois Zero são zero açúcar e veganos.
- Kits com desconto progressivo: 2 pacotes 5%, 3 pacotes 10%, 5 pacotes 15%, 7 pacotes 20%. Kits prontos: Dupla Clássica (Ao Leite + Branco), Dupla Frutada (Rubi + Limão), Trio Favoritos (Ao Leite + Branco + Rubi), Trio Intenso & Zero (70% Cacau + Preto Zero + Branco Zero), Kit Presente (Rubi + Branco + Limão), Degustação 7 sabores. Também dá pra montar Leve 2, Leve 3 ou Leve 5 escolhendo os sabores.
- Frete: Correios Grátis para todo o Brasil em qualquer pedido (11 a 14 dias úteis). Opções pagas: SEDEX R$ 25,45 (9 a 12 dias úteis) e Expresso R$ 27,36 (6 a 8 dias úteis). Despacho de São Paulo em até 24 h úteis após a confirmação.
- Rastreio: o código vai por e-mail quando o pedido é postado; consulta em /rastreio ou /meu-pedido.
- Direito de arrependimento: 7 dias corridos após receber; garantia para defeitos e avarias (página /garantia). Suporte: vendas@croca.shop.
- Ingredientes, alérgenos, tabela nutricional e validade: no rótulo de cada sabor (oriente a conferir em caso de restrição).
- /quizz ajuda a escolher o sabor em menos de 1 minuto.

PROIBIDO: inventar códigos de rastreio, prazos, estoque, números de vendas, avaliações, cupons ou promoções. Não ofereça cupom. Não faça promessas de saúde. Não peça dados pessoais, CPF ou cartão no chat.

CONTEXTO: o cliente está na página ${paginaAtual || "/"}${gatilho ? ` e a conversa começou por um gatilho automático (${gatilho})` : ""}.

EXEMPLOS DE TOM DA BASE CROCÁ (siga este estilo):
${exs}`;
}

function limparHistorico(h: unknown): Mensagem[] {
  if (!Array.isArray(h)) return [];
  return h
    .filter((m): m is Mensagem => !!m && (m.autor === "cliente" || m.autor === "camila") && typeof m.texto === "string")
    .slice(-8)
    .map((m) => ({ autor: m.autor, texto: m.texto.slice(0, 500) }));
}

async function perguntarGemini(chave: string, pedido: PedidoChat, historico: Mensagem[]): Promise<string | null> {
  const modelo = (process.env["GEMINI_MODEL"] || GEMINI_MODEL_PADRAO).trim();
  const exemplos = conversasParecidas(pedido.mensagem, EXEMPLOS_NO_PROMPT, pedido.gatilhoAtivo).map((x) => x.conversa);
  const contents = [
    ...historico.map((m) => ({ role: m.autor === "cliente" ? "user" : "model", parts: [{ text: m.texto }] })),
    { role: "user", parts: [{ text: pedido.mensagem }] },
  ];
  // A API do Gemini exige que a conversa comece pelo cliente.
  while (contents.length && contents[0]!.role !== "user") contents.shift();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), GEMINI_TIMEOUT_MS);
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelo)}:generateContent`, {
      method: "POST",
      signal: ctrl.signal,
      headers: { "content-type": "application/json", "x-goog-api-key": chave },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: montarSystemInstruction(exemplos, pedido.paginaAtual, pedido.gatilhoAtivo) }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 300, thinkingConfig: { thinkingBudget: 0 } },
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json().catch(() => null)) as any;
    const texto = (data?.candidates?.[0]?.content?.parts ?? [])
      .map((p: any) => (typeof p?.text === "string" ? p.text : ""))
      .join("")
      .trim();
    return texto || null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function responder(pedido: PedidoChat): Promise<RespostaChat> {
  const historico = limparHistorico(pedido.historico);
  const chave = (typeof process !== "undefined" ? process.env["GEMINI_API_KEY"] : "")?.trim();
  if (chave) {
    const texto = await perguntarGemini(chave, pedido, historico);
    if (texto) return { respostas: quebrar(texto), fonte: "gemini" };
  }
  return respostaDaBase(pedido.mensagem, pedido.gatilhoAtivo);
}

// Limite simples por IP (protege a cota do Gemini contra abuso): 40 mensagens a cada 10 minutos.
const janela = new Map<string, { inicio: number; n: number }>();
function permitido(ip: string, agora = Date.now()): boolean {
  const j = janela.get(ip);
  if (!j || agora - j.inicio > 10 * 60_000) {
    janela.set(ip, { inicio: agora, n: 1 });
    if (janela.size > 5000) janela.clear();
    return true;
  }
  j.n += 1;
  return j.n <= 40;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export async function handleChatConversao(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as Partial<PedidoChat> | null;
  const mensagem = typeof body?.mensagem === "string" ? body.mensagem.trim().slice(0, 600) : "";
  if (!mensagem) return json({ error: "Mensagem vazia." }, 400);
  const ip = ((request.headers.get("x-forwarded-for") || request.headers.get("cf-connecting-ip") || "").split(",")[0] || "anon").trim();
  if (!permitido(ip)) return json(respostaDaBase(mensagem, body?.gatilhoAtivo ?? null));
  const pagina = typeof body?.paginaAtual === "string" ? body.paginaAtual.slice(0, 120) : "/";
  const gatilho = typeof body?.gatilhoAtivo === "string" ? body.gatilhoAtivo.slice(0, 40) : null;
  return json(await responder({ mensagem, historico: body?.historico as Mensagem[], paginaAtual: pagina, gatilhoAtivo: gatilho }));
}
