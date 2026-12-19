import { useCallback, useEffect, useState, type FormEvent } from "react";

// Aba "Chat / IA" do /admin: conversas reais da Camila, revisão e base de conhecimento viva.
// Usa o mesmo login do painel (ADMIN_PASSWORD). O token fica só na memória da página.

type Conversa = {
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
type Kb = { id: string; categoria: string; desejo_primitivo: string; pergunta_cliente: string; resposta_camila: string; ativo: boolean; usos: number };
type Resumo = { totalConversas: number; baixaConfianca: number; revisadas: number; kbAtivas: number; kbTotal: number };
type Edicao = { id?: string; conversa_id?: string; categoria: string; desejo_primitivo: string; pergunta_cliente: string; resposta_camila: string; ativo: boolean };

const CATEGORIAS: [string, string][] = [
  ["sabor_primeira_compra", "Escolha de sabor e primeira compra"],
  ["presente_surpresa", "Presente e surpresa"],
  ["confianca_seguranca", "Confiança, golpe e entrega"],
  ["comparacao_diferencial", "Comparação com doce comum"],
  ["textura_liofilizacao", "Textura e liofilização"],
  ["ingredientes_saude", "Ingredientes, qualidade e leveza"],
  ["preco_objecoes", "Preço e cupom"],
  ["frete_rastreamento", "Frete, prazo e rastreio"],
  ["prova_social", "Prova social"],
  ["abandono_fechamento", "Carrinho e indecisão final"],
  ["geral", "Geral"],
];
const DESEJOS = ["Atração", "Status", "Proteger quem ama", "Livre do medo e da dor", "Vida confortável", "Aprovação social", "Comida e bebida", "Vida e saúde"];
const nomeCategoria = (c: string) => CATEGORIAS.find(([k]) => k === c)?.[1] ?? c;
const LIMITE = 45;

const card = "rounded-2xl border border-[#F0E3DA] bg-white p-4 shadow-sm";
const btn = "inline-flex min-h-[38px] items-center justify-center rounded-lg px-3 py-1.5 text-sm font-bold transition-colors disabled:opacity-50";
const btnPrim = `${btn} bg-[#C21A35] text-white hover:bg-[#A3142B]`;
const btnSec = `${btn} border border-[#E3D5CC] bg-white text-[#3A1D18] hover:bg-[#FFF8F1]`;
const campo = "w-full rounded-lg border border-[#E3D5CC] bg-white px-3 py-2 text-sm text-[#2A1512] focus:border-[#C21A35] focus:outline-none";

function quando(iso: string) {
  try {
    return new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
  } catch {
    return iso;
  }
}

export function AgenteAdminConsole() {
  const [token, setToken] = useState<string | null>(null);
  const [senha, setSenha] = useState("");
  const [erroLogin, setErroLogin] = useState("");
  const [entrando, setEntrando] = useState(false);

  const [aba, setAba] = useState<"conversas" | "base">("conversas");
  const [resumo, setResumo] = useState<Resumo | null>(null);
  const [filtro, setFiltro] = useState<"todas" | "baixa" | "revisadas">("baixa");
  const [conversas, setConversas] = useState<Conversa[]>([]);
  const [kb, setKb] = useState<Kb[]>([]);
  const [busca, setBusca] = useState("");
  const [aviso, setAviso] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [edicao, setEdicao] = useState<Edicao | null>(null);
  const [salvando, setSalvando] = useState(false);

  const api = useCallback(
    async <T,>(path: string, init?: { method?: string; body?: unknown }): Promise<T> => {
      const res = await fetch(path, {
        method: init?.method ?? "GET",
        headers: { authorization: `Bearer ${token}`, ...(init?.body !== undefined ? { "content-type": "application/json" } : {}) },
        ...(init?.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
      });
      const data = (await res.json().catch(() => ({}))) as T & { error?: string };
      if (res.status === 401) setToken(null);
      if (!res.ok) throw new Error(data.error || `Erro ${res.status}`);
      return data;
    },
    [token],
  );

  const carregarResumo = useCallback(async () => {
    try {
      setResumo(await api<Resumo>("/api/admin/agente/resumo"));
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao carregar o resumo." });
    }
  }, [api]);

  const carregarConversas = useCallback(async () => {
    setCarregando(true);
    try {
      setConversas((await api<{ conversas: Conversa[] }>(`/api/admin/agente/conversas?filtro=${filtro}`)).conversas);
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao carregar as conversas." });
    } finally {
      setCarregando(false);
    }
  }, [api, filtro]);

  const carregarKb = useCallback(async () => {
    setCarregando(true);
    try {
      setKb((await api<{ itens: Kb[] }>(`/api/admin/agente/kb?q=${encodeURIComponent(busca)}`)).itens);
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao carregar a base." });
    } finally {
      setCarregando(false);
    }
  }, [api, busca]);

  useEffect(() => {
    if (!token) return;
    void carregarResumo();
  }, [token, carregarResumo]);
  useEffect(() => {
    if (token && aba === "conversas") void carregarConversas();
  }, [token, aba, carregarConversas]);
  useEffect(() => {
    if (token && aba === "base") void carregarKb();
    // a busca roda pelo botão/Enter, não a cada tecla
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, aba]);

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setErroLogin("");
    setEntrando(true);
    try {
      const res = await fetch("/api/admin/auth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "login", password: senha }) });
      const body = (await res.json().catch(() => ({}))) as { token?: string; error?: string };
      if (!res.ok || !body.token) {
        setErroLogin(body.error || "Senha incorreta.");
        return;
      }
      setToken(body.token);
      setSenha("");
    } catch {
      setErroLogin("Erro de conexão ao entrar.");
    } finally {
      setEntrando(false);
    }
  }

  async function cargaInicial() {
    if (!window.confirm("Carregar as conversas do arquivo na base da Camila? Perguntas que já existem não são duplicadas.")) return;
    try {
      const r = await api<{ inseridas: number; jaExistiam: number }>("/api/admin/agente/seed", { method: "POST", body: {} });
      setAviso({ tipo: "ok", texto: `Carga concluída: ${r.inseridas} frases novas, ${r.jaExistiam} já estavam na base.` });
      void carregarResumo();
      if (aba === "base") void carregarKb();
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro na carga inicial." });
    }
  }

  async function salvarEdicao(e: FormEvent) {
    e.preventDefault();
    if (!edicao) return;
    setSalvando(true);
    try {
      await api("/api/admin/agente/kb", { method: "POST", body: edicao });
      setAviso({ tipo: "ok", texto: edicao.conversa_id ? "Resposta salva na base e conversa marcada como revisada." : "Frase salva na base." });
      setEdicao(null);
      void carregarResumo();
      if (aba === "conversas") void carregarConversas();
      else void carregarKb();
    } catch (err) {
      setAviso({ tipo: "erro", texto: err instanceof Error ? err.message : "Erro ao salvar." });
    } finally {
      setSalvando(false);
    }
  }

  async function alternarAtivo(item: Kb) {
    try {
      await api("/api/admin/agente/kb/ativo", { method: "POST", body: { id: item.id, ativo: !item.ativo } });
      setKb((lista) => lista.map((k) => (k.id === item.id ? { ...k, ativo: !k.ativo } : k)));
      void carregarResumo();
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao atualizar." });
    }
  }

  async function marcarRevisada(c: Conversa) {
    try {
      await api("/api/admin/agente/conversa/revisada", { method: "POST", body: { id: c.id } });
      void carregarConversas();
      void carregarResumo();
    } catch (e) {
      setAviso({ tipo: "erro", texto: e instanceof Error ? e.message : "Erro ao atualizar." });
    }
  }

  if (!token) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF8F1] p-4 text-[#2A1512]">
        <form onSubmit={entrar} className={`${card} w-full max-w-sm p-6`}>
          <h1 className="text-xl font-black">Chat / IA da Camila</h1>
          <p className="mt-1 text-sm text-[#7D6660]">Entre com a mesma senha do painel de pedidos.</p>
          <label className="mt-5 block text-sm font-semibold" htmlFor="ag-senha">
            Senha do painel
          </label>
          <input id="ag-senha" type="password" autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} className={`${campo} mt-1`} />
          {erroLogin && <p className="mt-2 text-sm text-[#B4232F]">{erroLogin}</p>}
          <button type="submit" disabled={entrando || !senha} className={`${btnPrim} mt-4 w-full`}>
            {entrando ? "Entrando…" : "Entrar"}
          </button>
          <a href="/admin/pedidos" className="mt-4 block text-center text-xs font-semibold text-[#7D6660] hover:text-[#C21A35]">
            Ir para o painel de pedidos
          </a>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8F1] px-4 py-6 text-[#2A1512] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black">Chat / IA · Camila</h1>
            <p className="text-sm text-[#7D6660]">Conversas reais, revisão e a base que a Camila usa para responder.</p>
          </div>
          <nav className="flex flex-wrap gap-2">
            <a href="/admin/pedidos" className={btnSec}>
              Pedidos
            </a>
            <a href="/admin/recuperacao" className={btnSec}>
              Recuperação & Gateways
            </a>
            <button type="button" onClick={cargaInicial} className={btnSec}>
              Carga inicial das conversas
            </button>
          </nav>
        </header>

        {aviso && (
          <div role="status" className={`mt-4 flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-sm ${aviso.tipo === "ok" ? "bg-[#E9F7EE] text-[#1C6B3A]" : "bg-[#FDECEE] text-[#9E1B2A]"}`}>
            <span>{aviso.texto}</span>
            <button type="button" onClick={() => setAviso(null)} className="font-bold" aria-label="Fechar aviso">
              ×
            </button>
          </div>
        )}

        <section className="mt-5 grid gap-3 sm:grid-cols-3" aria-label="Resumo">
          <div className={card}>
            <p className="text-sm text-[#7D6660]">Conversas salvas</p>
            <p className="mt-1 text-3xl font-black">{resumo?.totalConversas ?? "—"}</p>
            <p className="text-xs text-[#7D6660]">{resumo ? `${resumo.revisadas} já revisadas` : ""}</p>
          </div>
          <button type="button" onClick={() => { setAba("conversas"); setFiltro("baixa"); }} className={`${card} text-left hover:border-[#C21A35]`}>
            <p className="text-sm text-[#7D6660]">Precisam de revisão</p>
            <p className={`mt-1 text-3xl font-black ${resumo && resumo.baixaConfianca > 0 ? "text-[#C21A35]" : ""}`}>{resumo?.baixaConfianca ?? "—"}</p>
            <p className="text-xs text-[#7D6660]">Confiança abaixo de {LIMITE}, ainda não revisadas</p>
          </button>
          <button type="button" onClick={() => setAba("base")} className={`${card} text-left hover:border-[#C21A35]`}>
            <p className="text-sm text-[#7D6660]">Frases ativas na base</p>
            <p className="mt-1 text-3xl font-black">{resumo?.kbAtivas ?? "—"}</p>
            <p className="text-xs text-[#7D6660]">{resumo ? (resumo.kbTotal === 0 ? "Base vazia: use a carga inicial" : `${resumo.kbTotal} no total`) : ""}</p>
          </button>
        </section>

        <div className="mt-6 flex gap-1 border-b border-[#F0E3DA]" role="tablist">
          {(["conversas", "base"] as const).map((a) => (
            <button
              key={a}
              type="button"
              role="tab"
              aria-selected={aba === a}
              onClick={() => setAba(a)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-bold ${aba === a ? "border-[#C21A35] text-[#C21A35]" : "border-transparent text-[#7D6660] hover:text-[#2A1512]"}`}
            >
              {a === "conversas" ? "Conversas reais" : "Base de conhecimento"}
            </button>
          ))}
        </div>

        {aba === "conversas" ? (
          <section className="mt-4">
            <div className="flex flex-wrap gap-2">
              {([
                ["baixa", "Baixa confiança / sem resposta exata"],
                ["todas", "Todas"],
                ["revisadas", "Já revisadas"],
              ] as const).map(([k, rotulo]) => (
                <button key={k} type="button" onClick={() => setFiltro(k)} className={filtro === k ? btnPrim : btnSec}>
                  {rotulo}
                </button>
              ))}
            </div>
            {carregando && <p className="mt-4 text-sm text-[#7D6660]">Carregando…</p>}
            {!carregando && conversas.length === 0 && <p className={`${card} mt-4 text-sm text-[#7D6660]`}>Nenhuma conversa neste filtro ainda.</p>}
            <ul className="mt-4 space-y-3">
              {conversas.map((c) => {
                const baixa = c.score_confianca < LIMITE;
                return (
                  <li key={c.id} className={card}>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D6660]">
                      <span className={`rounded-full px-2 py-0.5 font-bold ${baixa ? "bg-[#FDECEE] text-[#9E1B2A]" : "bg-[#E9F7EE] text-[#1C6B3A]"}`}>
                        Confiança {Math.round(c.score_confianca)}
                      </span>
                      {c.revisado && <span className="rounded-full bg-[#EEF0FB] px-2 py-0.5 font-bold text-[#3341A0]">Revisada</span>}
                      <span>{quando(c.created_at)}</span>
                      <span>· {c.pagina_atual || "/"}</span>
                      {c.gatilho_ativo && <span>· gatilho: {c.gatilho_ativo}</span>}
                    </div>
                    <p className="mt-2 text-sm">
                      <strong>Cliente:</strong> {c.mensagem_cliente}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-sm text-[#5E4037]">
                      <strong className="text-[#2A1512]">Camila:</strong> {c.resposta_camila}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        className={btnPrim}
                        onClick={() =>
                          setEdicao({
                            conversa_id: c.id,
                            categoria: "geral",
                            desejo_primitivo: "",
                            pergunta_cliente: c.mensagem_cliente,
                            resposta_camila: baixa ? "" : c.resposta_camila,
                            ativo: true,
                          })
                        }
                      >
                        Melhorar e Salvar na Base
                      </button>
                      {!c.revisado && (
                        <button type="button" className={btnSec} onClick={() => marcarRevisada(c)}>
                          Marcar como revisada
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : (
          <section className="mt-4">
            <form
              className="flex flex-wrap gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void carregarKb();
              }}
            >
              <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Pesquisar pergunta, resposta ou categoria" className={`${campo} max-w-md flex-1`} aria-label="Pesquisar na base" />
              <button type="submit" className={btnSec}>
                Pesquisar
              </button>
              <button
                type="button"
                className={btnPrim}
                onClick={() => setEdicao({ categoria: "sabor_primeira_compra", desejo_primitivo: "", pergunta_cliente: "", resposta_camila: "", ativo: true })}
              >
                Adicionar frase
              </button>
            </form>
            {carregando && <p className="mt-4 text-sm text-[#7D6660]">Carregando…</p>}
            {!carregando && kb.length === 0 && (
              <p className={`${card} mt-4 text-sm text-[#7D6660]`}>
                Nenhuma frase encontrada. Se a base estiver vazia, clique em <strong>Carga inicial das conversas</strong>.
              </p>
            )}
            <ul className="mt-4 space-y-3">
              {kb.map((k) => (
                <li key={k.id} className={`${card} ${k.ativo ? "" : "opacity-60"}`}>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7D6660]">
                    <span className="rounded-full bg-[#FFF1E8] px-2 py-0.5 font-bold text-[#8A3B1F]">{nomeCategoria(k.categoria)}</span>
                    {k.desejo_primitivo && <span>{k.desejo_primitivo}</span>}
                    <span>· usada {k.usos}×</span>
                    {!k.ativo && <span className="font-bold text-[#9E1B2A]">· desativada</span>}
                  </div>
                  <p className="mt-2 text-sm">
                    <strong>Cliente:</strong> {k.pergunta_cliente}
                  </p>
                  <p className="mt-1 text-sm text-[#5E4037]">
                    <strong className="text-[#2A1512]">Camila:</strong> {k.resposta_camila}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className={btnSec} onClick={() => setEdicao({ ...k })}>
                      Editar
                    </button>
                    <button type="button" className={btnSec} onClick={() => alternarAtivo(k)}>
                      {k.ativo ? "Desativar" : "Ativar"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {edicao && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(20,10,8,.55)] p-4" role="dialog" aria-modal="true" aria-label="Editar frase da Camila">
          <form onSubmit={salvarEdicao} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl">
            <h2 className="text-lg font-black">{edicao.conversa_id ? "Melhorar e salvar na base" : edicao.id ? "Editar frase" : "Nova frase"}</h2>
            <label className="mt-4 block text-sm font-semibold" htmlFor="ag-pergunta">
              Pergunta do cliente
            </label>
            <textarea id="ag-pergunta" rows={2} value={edicao.pergunta_cliente} onChange={(e) => setEdicao({ ...edicao, pergunta_cliente: e.target.value })} className={`${campo} mt-1`} required />
            <label className="mt-3 block text-sm font-semibold" htmlFor="ag-resposta">
              Resposta ideal da Camila
            </label>
            <textarea id="ag-resposta" rows={4} value={edicao.resposta_camila} onChange={(e) => setEdicao({ ...edicao, resposta_camila: e.target.value })} className={`${campo} mt-1`} placeholder="1 a 3 frases curtas, tom leve, sem prometer o que a loja não tem." required />
            <p className="mt-1 text-xs text-[#7D6660]">Para quebrar em 2 balões, separe as partes com ||</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold" htmlFor="ag-cat">
                  Categoria
                </label>
                <select id="ag-cat" value={edicao.categoria} onChange={(e) => setEdicao({ ...edicao, categoria: e.target.value })} className={`${campo} mt-1`}>
                  {CATEGORIAS.map(([k, rotulo]) => (
                    <option key={k} value={k}>
                      {rotulo}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold" htmlFor="ag-desejo">
                  Desejo primitivo
                </label>
                <input id="ag-desejo" list="ag-desejos" value={edicao.desejo_primitivo} onChange={(e) => setEdicao({ ...edicao, desejo_primitivo: e.target.value })} className={`${campo} mt-1`} placeholder="Ex.: Atração + Status" />
                <datalist id="ag-desejos">
                  {DESEJOS.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={edicao.ativo} onChange={(e) => setEdicao({ ...edicao, ativo: e.target.checked })} />
              Frase ativa (a Camila pode usar)
            </label>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" className={btnSec} onClick={() => setEdicao(null)}>
                Cancelar
              </button>
              <button type="submit" className={btnPrim} disabled={salvando}>
                {salvando ? "Salvando…" : "Salvar na base"}
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
