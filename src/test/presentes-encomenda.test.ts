import { afterEach, describe, expect, it, vi } from "vitest";
import { handleEncomendaPresentes, montarEmails, validarEncomenda } from "@/lib/presentes-encomenda";

const base = { produto: "carta-secreta", quantidade: 2, data: "2027-01-10", nome: "Ana Lima", email: "ana@exemplo.com", whatsapp: "(11) 98888-7777", cep: "01310-100", observacoes: "Para a minha mãe <3" };
const hoje = new Date("2026-12-20T12:00:00-03:00");

describe("encomenda da Coleção Presentes", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

  it("aceita um pedido válido e limpa o CEP", () => {
    const v = validarEncomenda(base, hoje);
    expect(v.ok).toBe(true);
    if (v.ok) expect(v.dados.cep).toBe("01310100");
  });

  it("recusa peça inexistente, data passada, e-mail e CEP inválidos", () => {
    expect(validarEncomenda({ ...base, produto: "x" }, hoje).ok).toBe(false);
    expect(validarEncomenda({ ...base, data: "2026-12-19" }, hoje).ok).toBe(false);
    expect(validarEncomenda({ ...base, email: "ana" }, hoje).ok).toBe(false);
    expect(validarEncomenda({ ...base, cep: "123" }, hoje).ok).toBe(false);
    expect(validarEncomenda({ ...base, quantidade: 0 }, hoje).ok).toBe(false);
  });

  it("escapa o texto do cliente no e-mail", () => {
    const v = validarEncomenda(base, hoje);
    if (!v.ok) throw new Error();
    const { equipe, cliente } = montarEmails(v.dados, "PR-TESTE");
    expect(equipe.html).toContain("&lt;3");
    expect(equipe.html).not.toContain("<3");
    expect(equipe.subject).toContain("2× Carta Secreta Crocá");
    expect(cliente.html).toContain("Nada foi cobrado");
  });

  it("envia para a equipe com resposta para o cliente, e confirma ao cliente", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_teste");
    const chamadas: any[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_u: string, init: any) => { chamadas.push(JSON.parse(init.body)); return new Response(JSON.stringify({ id: "x" }), { status: 200 }); }));
    const req = new Request("https://www.croca.shop/api/public/encomenda-presentes", { method: "POST", headers: { "x-forwarded-for": "1.1.1.1" }, body: JSON.stringify({ ...base, data: "2099-01-10" }) });
    const res = await handleEncomendaPresentes(req);
    expect(res.status).toBe(200);
    expect(chamadas).toHaveLength(2);
    expect(chamadas[0].to).toEqual(["vendas@croca.shop"]);
    expect(chamadas[0].reply_to).toBe("ana@exemplo.com");
    expect(chamadas[1].to).toEqual(["ana@exemplo.com"]);
  });

  it("ignora robôs que preenchem o campo isca", async () => {
    const f = vi.fn(); vi.stubGlobal("fetch", f);
    const req = new Request("https://x/api/public/encomenda-presentes", { method: "POST", headers: { "x-forwarded-for": "2.2.2.2" }, body: JSON.stringify({ ...base, site: "spam" }) });
    expect((await handleEncomendaPresentes(req)).status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });
});
