/* Camila • Equipe Crocá — chat de conversão proativo (assistente virtual).
 * Script único, sem dependências: funciona nas páginas estáticas e nas rotas React.
 * Respostas: POST /api/chat-conversao (motor interno sobre a base viva do Supabase; cada troca vai para o /admin/chat).
 *
 * AJUSTE DE TEMPOS (em segundos): objeto TEMPOS logo abaixo.
 * TESTE RÁPIDO no console do navegador:
 *   crocaAgente.gatilho("inatividade")   // dispara qualquer gatilho na hora (ignora a trava)
 *   crocaAgente.reset()                  // limpa a trava anti-spam e o histórico da sessão
 *   localStorage.setItem("croca-agente-debug","1") // mostra "[Agente Gatilho]: nome" no console
 */
(function () {
  "use strict";
  if (window.crocaAgente) return;
  var path = location.pathname;
  if (/^\/(admin|entrar|criar-conta)(\/|$)/.test(path)) return;

  var TEMPOS = {
    saidaRapidaJanela: 10, // 1. saída nos primeiros X segundos
    inatividade: 25, // 2. sem mouse/toque/rolagem na home ou produto
    rolagemPercentual: 65, // 3. % da página lida...
    rolagemParado: 12, // 3. ...e X segundos sem adicionar ao carrinho
    indecisaoJanela: 30, // 4. trocas de sabor dentro desta janela
    indecisaoTrocas: 2, // 4. número de trocas
    carrinhoParado: 20, // 5. carrinho aberto com item, parado
    checkoutInativo: 25, // 6. parado na tela de pagamento
    pixPendente: 90, // 7. Pix gerado e não pago
    retornoAbaFora: 15, // 8. tempo mínimo fora da aba
    intervaloEntreGatilhos: 45, // trava: mínimo entre dois gatilhos
    lendoMin: 1.2, lendoMax: 2.5, // delay "lendo a mensagem"
    digitandoMin: 2.0, digitandoMax: 4.5, // "Camila está digitando..." nas respostas
    digitandoGatilhoMin: 1.8, digitandoGatilhoMax: 2.8, // ...nos gatilhos automáticos
    entreBaloes: 1.5, // intervalo entre 2 balões seguidos
  };

  var MENSAGENS = {
    saida_rapida: "Ei, já vai? Se for dúvida de sabor, te conto qual combina com você em 10 segundos 😊",
    inatividade: "Ficou em dúvida entre os sabores? Posso te indicar o que combina mais com o que você gosta, é bem rapidinho.",
    rolagem_profunda: "Vi que você deu uma boa olhada aqui! Quer que eu te diga por qual sabor começar?",
    indecisao_sabores: "Com 7 sabores dá dúvida mesmo 😅 É pra você experimentar ou pra surpreender alguém?",
    abandono_carrinho: "Seu pedido já tá quase pronto aqui. Ficou alguma dúvida sobre entrega, rastreio ou pagamento?",
    saida_checkout: "Antes de sair: a confirmação do Pix é na hora e você recebe o código de rastreio por e-mail quando o pedido for postado. Travou em alguma etapa? Me fala que eu te ajudo.",
    pix_pendente: "Vi que seu Pix ficou pendente. Deu algum erro pra copiar o código ou quer ajuda pra concluir?",
    retorno_aba: "Voltou! Seus sabores continuam salvos aqui. Quer ajuda pra escolher e fechar sem erro?",
  };
  // Estes ainda podem aparecer depois que o cliente conversou ou fechou o chat (uma vez cada).
  var PRIORITARIOS = { saida_checkout: 1, pix_pendente: 1 };

  var KEY = "croca-agente-v1";
  var DEBUG = (function () {
    try { return localStorage.getItem("croca-agente-debug") === "1" || /[?&]agente_debug=1/.test(location.search) || location.hostname === "localhost"; } catch (e) { return false; }
  })();
  var isMobile = function () { return window.matchMedia("(max-width: 640px)").matches || "ontouchstart" in window; };
  var rand = function (a, b) { return (a + Math.random() * (b - a)) * 1000; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  function load() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (s && typeof s === "object") return s; } catch (e) {}
    return { fired: {}, last: 0, engaged: false, closed: false, msgs: [], open: false };
  }
  var state = load();
  if (!state.sid) { state.sid = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function cart() {
    try { var c = JSON.parse(localStorage.getItem("ps-cart-v1") || "null") || {}; return { count: (c.items || []).reduce(function (s, i) { return s + (Number(i.qty) || 0); }, 0), pix: c.pix || null }; } catch (e) { return { count: 0, pix: null }; }
  }

  // ---------- Visual ----------
  var CSS =
    ".cag{position:fixed;right:16px;bottom:var(--cag-bottom,18px);z-index:2147482000;font-family:inherit;color:#2A1512;transition:bottom .2s ease}" +
    ".cag *{box-sizing:border-box}" +
    ".cag-btn{position:relative;width:58px;height:58px;border-radius:50%;border:0;padding:0;cursor:pointer;background:none;box-shadow:0 8px 22px rgba(90,31,20,.28);display:block;margin-left:auto}" +
    ".cag-btn:focus-visible,.cag-send:focus-visible,.cag-x:focus-visible{outline:3px solid #C21A35;outline-offset:3px}" +
    ".cag-av{display:block;width:100%;height:100%;border-radius:50%;overflow:hidden}" +
    ".cag-dot{position:absolute;right:2px;bottom:3px;width:13px;height:13px;border-radius:50%;background:#22a85a;border:2px solid #fff8f1}" +
    ".cag-pulse .cag-btn{animation:cagp 1.1s ease-out 2}" +
    "@keyframes cagp{0%{box-shadow:0 0 0 0 rgba(194,26,53,.45)}100%{box-shadow:0 0 0 16px rgba(194,26,53,0)}}" +
    ".cag-peek{position:absolute;right:0;bottom:70px;width:min(290px,calc(100vw - 32px));background:#fff;border-radius:16px 16px 4px 16px;padding:12px 30px 12px 14px;font-size:14.5px;line-height:1.4;box-shadow:0 10px 30px rgba(42,21,18,.18);cursor:pointer;animation:cagu .22s ease-out}" +
    ".cag-peek b{display:block;font-size:12px;color:#8a6a5e;font-weight:600;margin-bottom:3px}" +
    ".cag-peek .cag-x{position:absolute;top:4px;right:4px}" +
    ".cag-x{background:none;border:0;color:#8a6a5e;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px}" +
    ".cag-win{position:absolute;right:0;bottom:70px;width:min(360px,calc(100vw - 24px));height:min(520px,calc(100vh - 120px));background:#fff8f1;border-radius:18px;box-shadow:0 18px 50px rgba(42,21,18,.28);display:flex;flex-direction:column;overflow:hidden;animation:cagu .2s ease-out}" +
    ".cag-head{display:flex;align-items:center;gap:10px;padding:12px 10px 12px 14px;background:#fff;border-bottom:1px solid #f0e2d8}" +
    ".cag-head .cag-av{width:38px;height:38px;flex:0 0 38px;position:relative}" +
    ".cag-head strong{display:block;font-size:15px}.cag-head small{display:block;font-size:12px;color:#8a6a5e}" +
    ".cag-head .cag-x{margin-left:auto}" +
    ".cag-msgs{flex:1;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px}" +
    ".cag-b{max-width:84%;padding:9px 12px;border-radius:16px;font-size:14.5px;line-height:1.42;white-space:pre-wrap;word-wrap:break-word}" +
    ".cag-b.c{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(42,21,18,.06)}" +
    ".cag-b.u{align-self:flex-end;background:#C21A35;color:#fff;border-bottom-right-radius:4px}" +
    ".cag-b a{color:inherit;font-weight:700}" +
    ".cag-typing{align-self:flex-start;font-size:12.5px;color:#8a6a5e;padding:2px 4px}" +
    ".cag-typing i{display:inline-block;width:5px;height:5px;margin-left:3px;border-radius:50%;background:#b8958a;animation:cagd 1s infinite}" +
    ".cag-typing i:nth-child(2){animation-delay:.15s}.cag-typing i:nth-child(3){animation-delay:.3s}" +
    "@keyframes cagd{0%,60%,100%{opacity:.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}" +
    ".cag-form{display:flex;gap:8px;padding:10px;background:#fff;border-top:1px solid #f0e2d8}" +
    ".cag-form input{flex:1;min-width:0;border:1px solid #e6d3c8;border-radius:999px;padding:10px 14px;font:inherit;font-size:15px;color:#2A1512;background:#fffdfb}" +
    ".cag-form input:focus{outline:none;border-color:#C21A35}" +
    ".cag-send{border:0;border-radius:999px;background:#C21A35;color:#fff;font-weight:700;font-size:14px;padding:0 16px;cursor:pointer}" +
    ".cag-send:disabled{opacity:.5;cursor:default}" +
    ".cag-note{font-size:11px;color:#a08478;text-align:center;padding:0 10px 8px;background:#fff}" +
    "@keyframes cagu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}" +
    "@media (max-width:640px){.cag{right:12px}.cag-btn{width:52px;height:52px}.cag-peek{bottom:62px;font-size:14px;padding:10px 28px 10px 12px}.cag-win{bottom:62px;height:min(500px,calc(100vh - 100px))}}" +
    "@media (prefers-reduced-motion:reduce){.cag *{animation:none!important}}";

  // Avatar ilustrado (não é foto de pessoa real).
  var AVATAR =
    '<svg class="cag-av" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="cagg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E2344F"/><stop offset="1" stop-color="#9E1229"/></linearGradient></defs>' +
    '<rect width="64" height="64" fill="url(#cagg)"/><circle cx="32" cy="27" r="11" fill="#F6D2BE"/><path d="M19 26c0-9 6-14 13-14s13 5 13 14c-3-4-7-6-13-6s-10 2-13 6z" fill="#4A2417"/>' +
    '<path d="M12 64c2-12 10-18 20-18s18 6 20 18z" fill="#FFF8F1"/><circle cx="28" cy="28" r="1.3" fill="#4A2417"/><circle cx="36" cy="28" r="1.3" fill="#4A2417"/><path d="M28.5 32.5c2 1.6 5 1.6 7 0" stroke="#B5473B" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';

  var root, btn, peek, win, msgsEl, input, sendBtn, busy = false;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Links simples: /quizz, /rastreio, /meu-pedido, /garantia e o e-mail de suporte ficam clicáveis.
  function fmt(s) {
    return esc(s)
      .replace(/(^|[\s(])(\/(?:quizz|rastreio|meu-pedido|garantia|produtos|checkout))(?=[\s).,!?]|$)/g, '$1<a href="$2">$2</a>')
      .replace(/(croca\.shop\/(?:rastreio|quizz|meu-pedido))/g, '<a href="https://www.$1">$1</a>')
      .replace(/(vendas@croca\.shop)/g, '<a href="mailto:$1">$1</a>');
  }

  function mount() {
    if (root) return;
    var st = el("style"); st.id = "cag-style"; st.textContent = CSS; document.head.appendChild(st);
    root = el("div", "cag"); root.setAttribute("data-agente", "");
    btn = el("button", "cag-btn", AVATAR + '<span class="cag-dot" aria-hidden="true"></span>');
    btn.type = "button"; btn.setAttribute("aria-label", "Abrir conversa com a Camila, da equipe Crocá");
    btn.addEventListener("click", function () { win ? closeChat(true) : openChat(); });
    root.appendChild(btn);
    document.body.appendChild(root);
    if (state.open) openChat();
    setInterval(placeAboveButtons, 1000);
    placeAboveButtons();
  }

  // No celular, sobe o botão se houver algo clicável no canto (barra de comprar, "Finalizar pedido"...).
  function placeAboveButtons() {
    if (!root) return;
    var base = 18, x = window.innerWidth - 40, off = base;
    if (isMobile()) {
      // Confere a borda de baixo e o meio do botão; sobe até nenhum dos dois cair em algo clicável.
      var ocupado = function (y) {
        var hit = (document.elementsFromPoint ? document.elementsFromPoint(x, y) : []).filter(function (n) { return !root.contains(n); })[0];
        return !!(hit && hit.closest && hit.closest("a,button,input,select,textarea,label,[role=button],[data-buybar],.buybar,.psc-footer"));
      };
      for (var tries = 0; tries < 16; tries++) {
        var baixo = window.innerHeight - off - 3;
        if (!ocupado(baixo) && !ocupado(baixo - 24)) break;
        off += 20;
      }
    }
    root.style.setProperty("--cag-bottom", off + "px");
  }

  function addBubble(text, who) {
    if (!msgsEl) return;
    var b = el("div", "cag-b " + (who === "cliente" ? "u" : "c"), fmt(text));
    msgsEl.appendChild(b);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }
  function showTyping() {
    var t = el("div", "cag-typing", "Camila está digitando<i></i><i></i><i></i>");
    if (msgsEl) { msgsEl.appendChild(t); msgsEl.scrollTop = msgsEl.scrollHeight; }
    return t;
  }

  function openChat() {
    mount();
    hidePeek();
    if (win) return;
    state.open = true; save();
    win = el("div", "cag-win");
    win.setAttribute("role", "dialog"); win.setAttribute("aria-label", "Conversa com a Camila, da equipe Crocá");
    win.innerHTML =
      '<div class="cag-head"><span class="cag-av">' + AVATAR + '<span class="cag-dot" aria-hidden="true"></span></span><div><strong>Camila • Equipe Crocá</strong><small>Responde em instantes</small></div><button type="button" class="cag-x" aria-label="Fechar conversa">×</button></div>' +
      '<div class="cag-msgs" aria-live="polite"></div>' +
      '<form class="cag-form"><input type="text" maxlength="600" autocomplete="off" placeholder="Escreva sua dúvida…" aria-label="Sua mensagem"><button class="cag-send" type="submit">Enviar</button></form>' +
      '<div class="cag-note">Assistente virtual da Crocá · equipe humana em vendas@croca.shop</div>';
    root.insertBefore(win, btn);
    msgsEl = win.querySelector(".cag-msgs");
    input = win.querySelector("input");
    sendBtn = win.querySelector(".cag-send");
    win.querySelector(".cag-x").addEventListener("click", function () { closeChat(true); });
    win.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); send(); });
    if (!state.msgs.length) state.msgs.push({ autor: "camila", texto: "Oi! Sou a Camila, da equipe Crocá. Se quiser ajuda pra escolher o sabor ou tirar dúvida de entrega, é só falar 😊" });
    state.msgs.forEach(function (m) { addBubble(m.texto, m.autor); });
    save();
    if (!isMobile()) setTimeout(function () { input && input.focus(); }, 50);
  }

  function closeChat(byUser) {
    if (win) { win.remove(); win = msgsEl = input = sendBtn = null; }
    state.open = false;
    if (byUser) state.closed = true;
    save();
  }

  function hidePeek() { if (peek) { peek.remove(); peek = null; } }

  async function send() {
    var text = (input && input.value || "").trim();
    if (!text || busy) return;
    busy = true; sendBtn.disabled = true; input.value = "";
    state.engaged = true;
    var historico = state.msgs.slice(-8);
    state.msgs.push({ autor: "cliente", texto: text }); save();
    addBubble(text, "cliente");
    var started = Date.now();
    var reqP = fetch("/api/chat-conversao", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mensagem: text, historico: historico, paginaAtual: location.pathname, gatilhoAtivo: state.ultimoGatilho || null, sessionId: state.sid }),
    }).then(function (r) { return r.json(); }).catch(function () { return null; });
    await wait(rand(TEMPOS.lendoMin, TEMPOS.lendoMax));
    var typing = showTyping();
    var data = await reqP;
    var respostas = (data && Array.isArray(data.respostas) && data.respostas.length) ? data.respostas : ["Ops, minha conexão oscilou aqui. Pode mandar de novo? Se preferir, a equipe responde em vendas@croca.shop."];
    for (var i = 0; i < respostas.length; i++) {
      var r = String(respostas[i]);
      var tempo = Math.min(TEMPOS.digitandoMax * 1000, Math.max(TEMPOS.digitandoMin * 1000, r.length * 38));
      var jaFoi = i === 0 ? Date.now() - started - TEMPOS.lendoMin * 1000 : 0;
      await wait(Math.max(400, tempo - Math.max(0, jaFoi)));
      if (typing.parentNode) typing.remove();
      addBubble(r, "camila");
      state.msgs.push({ autor: "camila", texto: r }); save();
      if (i < respostas.length - 1) { await wait(TEMPOS.entreBaloes * 1000); typing = showTyping(); }
    }
    if (typing.parentNode) typing.remove();
    busy = false; if (sendBtn) sendBtn.disabled = false; if (input && !isMobile()) input.focus();
  }

  // ---------- Gatilhos ----------
  function log(n) { if (DEBUG) console.info("[Agente Gatilho]: " + n); }

  function podeDisparar(nome) {
    if (state.fired[nome]) return false;
    if (win) return false;
    if (document.querySelector(".cx-exit-bg")) return false; // a oferta de saída está na tela
    if ((state.engaged || state.closed) && !PRIORITARIOS[nome]) return false;
    if (Date.now() - (state.last || 0) < TEMPOS.intervaloEntreGatilhos * 1000) return false;
    return true;
  }

  async function disparar(nome, forcar) {
    if (!forcar && !podeDisparar(nome)) return false;
    var texto = MENSAGENS[nome]; if (!texto) return false;
    state.fired[nome] = true; state.last = Date.now(); state.ultimoGatilho = nome; save();
    log(nome);
    mount();
    hidePeek();
    root.classList.remove("cag-pulse"); void root.offsetWidth; root.classList.add("cag-pulse");
    peek = el("div", "cag-peek", '<b>Camila • Equipe Crocá</b><span class="cag-typing" style="padding:0">digitando<i></i><i></i><i></i></span><button type="button" class="cag-x" aria-label="Fechar mensagem">×</button>');
    root.insertBefore(peek, btn);
    peek.querySelector(".cag-x").addEventListener("click", function (e) { e.stopPropagation(); hidePeek(); state.closed = true; save(); });
    await wait(rand(TEMPOS.digitandoGatilhoMin, TEMPOS.digitandoGatilhoMax));
    if (!peek) return true;
    peek.querySelector(".cag-typing").outerHTML = "<span>" + fmt(texto) + "</span>";
    state.msgs.push({ autor: "camila", texto: texto }); save();
    peek.addEventListener("click", function () { openChat(); });
    return true;
  }

  var page = {
    venda: path === "/" || /^\/(produto|produtos|quizz)(\/|$)/.test(path) || /\.html$/.test(path) && !/rastreio/.test(path),
    checkout: /^\/checkout(\/|$)/.test(path),
    pix: /^\/pix-gerado(\/|$)/.test(path),
  };
  var t0 = Date.now();
  var lastActivity = Date.now();
  var cartAtStart = cart().count;

  // 1. Saída rápida (primeiros segundos)
  document.addEventListener("mouseout", function (e) {
    if (e.relatedTarget || e.clientY > 10) return;
    if (page.checkout || page.pix) { disparar("saida_checkout"); return; }
    if (Date.now() - t0 > TEMPOS.saidaRapidaJanela * 1000) return;
    setTimeout(function () { disparar("saida_rapida"); }, 450); // deixa a oferta de saída aparecer primeiro, se for o caso
  });

  // 7 e 8. Volta para a aba
  var hiddenAt = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    var fora = hiddenAt ? Date.now() - hiddenAt : 0;
    var c = cart();
    if (c.pix && (page.pix || page.checkout) && fora > 3000) { disparar("pix_pendente"); return; }
    if (isMobile() && hiddenAt - t0 < TEMPOS.saidaRapidaJanela * 1000 && fora > 1500 && !page.checkout && !page.pix) { disparar("saida_rapida"); return; }
    if (fora >= TEMPOS.retornoAbaFora * 1000) disparar("retorno_aba");
  });

  // 2 e 6. Inatividade
  ["mousemove", "scroll", "touchstart", "keydown", "click"].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActivity = Date.now(); }, { passive: true });
  });

  // 3. Rolagem profunda
  var deepSince = 0;
  // 4. Indecisão entre sabores
  var SABORES = ["ao leite", "branco zero", "preto zero", "branco", "rubi", "limao", "70% cacau"];
  var trocas = [];
  var ultimoSabor = null;
  document.addEventListener("click", function (e) {
    var alvo = e.target && e.target.closest && e.target.closest("button,label,a,[role=radio],[role=option],[data-flavor]");
    if (!alvo || (root && root.contains(alvo))) return;
    var txt = (alvo.getAttribute("data-flavor") || alvo.getAttribute("aria-label") || alvo.textContent || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
    if (txt.length > 60) return;
    var sabor = SABORES.filter(function (s) { return txt.indexOf(s) !== -1; })[0];
    if (!sabor || /comprar|adicionar|carrinho/.test(txt)) return;
    if (sabor !== ultimoSabor) {
      if (ultimoSabor) trocas.push(Date.now());
      ultimoSabor = sabor;
    }
    var agora = Date.now();
    trocas = trocas.filter(function (t) { return agora - t < TEMPOS.indecisaoJanela * 1000; });
    if (trocas.length >= TEMPOS.indecisaoTrocas && cart().count <= cartAtStart) disparar("indecisao_sabores");
  }, true);

  // 5. Carrinho parado
  var cartOpenSince = 0;
  var pixSince = cart().pix ? Date.now() : 0;

  setInterval(function () {
    var agora = Date.now();
    var c = cart();
    if (c.count > cartAtStart) { deepSince = 0; trocas = []; }

    if (page.venda && agora - lastActivity >= TEMPOS.inatividade * 1000 && c.count <= cartAtStart) disparar("inatividade");

    if (page.venda) {
      var doc = document.documentElement;
      var lido = (window.scrollY + window.innerHeight) / Math.max(1, doc.scrollHeight) * 100;
      if (lido >= TEMPOS.rolagemPercentual && c.count <= cartAtStart) {
        if (!deepSince) deepSince = agora;
        if (agora - deepSince >= TEMPOS.rolagemParado * 1000) disparar("rolagem_profunda");
      }
    }

    var gaveta = document.querySelector(".psc.is-open");
    if (!page.checkout && !page.pix && gaveta && c.count > 0) {
      if (!cartOpenSince) cartOpenSince = agora;
      if (agora - cartOpenSince >= TEMPOS.carrinhoParado * 1000) disparar("abandono_carrinho");
    } else cartOpenSince = 0;

    if (page.checkout && !c.pix && agora - lastActivity >= TEMPOS.checkoutInativo * 1000) disparar("saida_checkout");

    if (c.pix && (page.pix || page.checkout)) {
      if (!pixSince) pixSince = agora;
      if (agora - pixSince >= TEMPOS.pixPendente * 1000) disparar("pix_pendente");
    } else pixSince = 0;
  }, 1000);

  window.crocaAgente = {
    gatilho: function (nome) { return disparar(nome, true); },
    abrir: openChat,
    reset: function () { state = { fired: {}, last: 0, engaged: false, closed: false, msgs: [], open: false, sid: state.sid }; save(); closeChat(false); hidePeek(); },
    tempos: TEMPOS,
    estado: function () { return JSON.parse(JSON.stringify(state)); },
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
