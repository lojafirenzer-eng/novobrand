// Coleção Presentes Crocá: recebe os pedidos de encomenda da página /presentes
// e envia um e-mail para a equipe (vendas@croca.shop) e uma confirmação para o cliente.
// Nada é cobrado aqui: a equipe responde com valor e entrega.
import { COMPANY_INFO as COMPANY } from "@/lib/company";
import { sendResendEmail } from "@/lib/order-email";

export const PRESENTES: Record<string, string> = {
  "carta-secreta": "Carta Secreta Crocá",
  "noite-real": "Noite Real (36 bombons)",
  "bau-dourado": "Baú Dourado Imperial (50 bombons)",
  lingote: "Lingote de Ouro",
  "tronco-nozes": "Tronco Real de Nozes",
  "bem-querer": "Bem-Querer (6 doces)",
  orquidea: "Orquídea Parabéns",
  coracao: "Amor em Pedaços",
};

export type EncomendaPresente = {
  produto: string;
  quantidade: number;
  data: string;
  nome: string;
  email: string;
  whatsapp: string;
  cep: string;
  observacoes: string;
};

const LIMITE = new Map<string, number[]>();
const JANELA_MS = 10 * 60 * 1000;
const MAX_POR_JANELA = 5;

function limitar(ip: string, agora = Date.now()): boolean {
  const lista = (LIMITE.get(ip) || []).filter((t) => agora - t < JANELA_MS);
  if (lista.length >= MAX_POR_JANELA) {
    LIMITE.set(ip, lista);
    return false;
  }
  lista.push(agora);
  LIMITE.set(ip, lista);
  return true;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max) : "");

/** Valida e limpa o pedido. Devolve a mensagem de erro para o cliente, se houver. */
export function validarEncomenda(body: unknown, hoje = new Date()): { ok: true; dados: EncomendaPresente } | { ok: false; erro: string } {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const produto = texto(b["produto"], 40);
  if (!PRESENTES[produto]) return { ok: false, erro: "Escolha uma peça da coleção." };
  const quantidade = Math.floor(Number(b["quantidade"]));
  if (!Number.isFinite(quantidade) || quantidade < 1 || quantidade > 500) return { ok: false, erro: "Informe uma quantidade entre 1 e 500." };
  const data = texto(b["data"], 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return { ok: false, erro: "Escolha a data em que você precisa." };
  const dia = new Date(`${data}T12:00:00-03:00`);
  const minimo = new Date(hoje.getTime() + 24 * 60 * 60 * 1000);
  minimo.setHours(0, 0, 0, 0);
  if (Number.isNaN(dia.getTime()) || dia < minimo) return { ok: false, erro: "Escolha uma data a partir de amanhã." };
  const nome = texto(b["nome"], 80);
  if (nome.length < 2) return { ok: false, erro: "Informe o seu nome." };
  const email = texto(b["email"], 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, erro: "Confira o seu e-mail." };
  const cep = texto(b["cep"], 12).replace(/\D/g, "");
  if (cep.length !== 8) return { ok: false, erro: "Informe o CEP com 8 números." };
  const whatsapp = texto(b["whatsapp"], 20).replace(/[^\d()+\s-]/g, "");
  const observacoes = texto(b["observacoes"], 600);
  return { ok: true, dados: { produto, quantidade, data, nome, email, whatsapp, cep, observacoes } };
}

function dataBR(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

function cepBR(c: string) {
  return `${c.slice(0, 5)}-${c.slice(5)}`;
}

export function montarEmails(d: EncomendaPresente, codigo: string) {
  const peca = PRESENTES[d.produto]!;
  const linhas: [string, string][] = [
    ["Peça", peca],
    ["Quantidade", String(d.quantidade)],
    ["Para quando", dataBR(d.data)],
    ["Nome", d.nome],
    ["E-mail", d.email],
    ["WhatsApp", d.whatsapp || "não informado"],
    ["CEP de entrega", cepBR(d.cep)],
    ["Observações", d.observacoes || "nenhuma"],
  ];
  const tabela = linhas
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#6b5249;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;color:#2e1a12;font-weight:600">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  const casca = (titulo: string, corpo: string) =>
    `<div style="background:#fffdf9;padding:24px;font-family:Arial,Helvetica,sans-serif"><div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #efe2d3;border-radius:12px;padding:24px"><h1 style="font-family:Georgia,serif;color:#2e1a12;font-size:22px;margin:0 0 12px">${titulo}</h1>${corpo}</div></div>`;

  const equipe = {
    subject: `Encomenda ${codigo}: ${d.quantidade}× ${peca} para ${dataBR(d.data)}`,
    html: casca(
      `Nova encomenda da Coleção Presentes`,
      `<p style="color:#6b5249;margin:0 0 14px">Código <strong>${esc(codigo)}</strong>. Responda este e-mail para falar direto com o cliente.</p><table style="border-collapse:collapse;font-size:15px">${tabela}</table>`,
    ),
    text: `Nova encomenda ${codigo}\n` + linhas.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
  const cliente = {
    subject: `Recebemos sua encomenda: ${peca}`,
    html: casca(
      `Recebemos o seu pedido, ${esc(d.nome.split(" ")[0] || d.nome)}`,
      `<p style="color:#2e1a12;line-height:1.6;margin:0 0 14px">A equipe Crocá vai responder neste e-mail com o valor e a forma de entrega da sua encomenda. <strong>Nada foi cobrado.</strong> O pagamento só acontece depois que você confirmar.</p><table style="border-collapse:collapse;font-size:15px">${tabela}</table><p style="color:#6b5249;font-size:13px;margin:16px 0 0">Código do pedido: ${esc(codigo)}. Dúvidas: ${esc(COMPANY.supportEmail)}.</p>`,
    ),
    text: `Recebemos o seu pedido de encomenda (${codigo}). A equipe Crocá vai responder com o valor e a entrega. Nada foi cobrado.\n\n` + linhas.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
  return { equipe, cliente };
}

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
}

export async function handleEncomendaPresentes(request: Request): Promise<Response> {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0]!.trim() || "sem-ip";
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json(400, { erro: "Pedido inválido." });
  }
  // campo isca: robôs preenchem, pessoas não veem
  if (body && typeof body === "object" && texto((body as Record<string, unknown>)["site"], 100)) return json(200, { ok: true });
  if (!limitar(ip)) return json(429, { erro: "Muitos pedidos seguidos. Tente de novo em alguns minutos." });
  const v = validarEncomenda(body);
  if (!v.ok) return json(400, { erro: v.erro });

  const codigo = `PR-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const { equipe, cliente } = montarEmails(v.dados, codigo);
  const paraEquipe = await sendResendEmail({ to: COMPANY.supportEmail, replyTo: v.dados.email, tag: "presentes_encomenda", ...equipe });
  if (!paraEquipe.ok) {
    console.error("[presentes] falha ao enviar e-mail para a equipe", paraEquipe.statusCode, paraEquipe.errorMessage);
    return json(502, { erro: "Não foi possível enviar agora." });
  }
  const paraCliente = await sendResendEmail({ to: v.dados.email, tag: "presentes_confirmacao", ...cliente });
  if (!paraCliente.ok) console.error("[presentes] confirmação ao cliente não enviada", paraCliente.statusCode, paraCliente.errorMessage);
  return json(200, { ok: true, codigo });
}
