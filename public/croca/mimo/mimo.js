/* Páginas /mimo/*: abas com progresso, checklists salvos, mini-quiz, copiar texto e "colocar no carrinho".
 * Tudo fica no localStorage do navegador do cliente (chave por página: data-mimo no <body>). */
(function () {
  "use strict";
  var page = document.body.getAttribute("data-mimo") || "mimo";
  var KEY = "croca-mimo-" + page;
  var store = (function () {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  // Toast discreto (em vez de alert, que trava a página)
  var toastEl;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }
  window.mimoToast = toast;

  // Abas
  var tabs = [].slice.call(document.querySelectorAll(".tab-btn"));
  var sections = [].slice.call(document.querySelectorAll(".section"));
  var pText = document.getElementById("pText");
  var pFill = document.getElementById("pFill");
  function goTab(i, rolar) {
    if (!sections.length) return;
    i = Math.max(0, Math.min(sections.length - 1, i));
    sections.forEach(function (s, x) { s.classList.toggle("active", x === i); });
    tabs.forEach(function (b, x) { b.classList.toggle("active", x === i); b.setAttribute("aria-selected", x === i ? "true" : "false"); });
    // "Combinação ideal" só aparece no último capítulo da página.
    [].slice.call(document.querySelectorAll(".sticky-combo")).forEach(function (c) { c.hidden = i !== sections.length - 1; });
    if (pText) pText.textContent = "Capítulo " + (i + 1) + " de " + sections.length;
    if (pFill) pFill.style.width = ((i + 1) / sections.length) * 100 + "%";
    store.tab = i; save();
    if (rolar) window.scrollTo({ top: 0, behavior: "smooth" });
    if (tabs[i] && tabs[i].scrollIntoView) tabs[i].scrollIntoView({ block: "nearest", inline: "center" });
  }
  window.mimoGoTab = goTab;
  tabs.forEach(function (b, i) { b.setAttribute("role", "tab"); b.addEventListener("click", function () { goTab(i); }); });
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-go]") : null;
    if (t) { e.preventDefault(); goTab(Number(t.getAttribute("data-go")) || 0, true); }
  });
  goTab(typeof store.tab === "number" ? store.tab : 0);

  // Checklists: <div class="checklist" data-key="x" data-items='["a","b"]'></div>
  [].slice.call(document.querySelectorAll(".checklist")).forEach(function (box) {
    var key = "chk_" + (box.getAttribute("data-key") || "lista");
    var items = [];
    try { items = JSON.parse(box.getAttribute("data-items") || "[]"); } catch (e) {}
    var done = store[key] || {};
    function render() {
      box.innerHTML = "";
      items.forEach(function (t, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "check-item" + (done[i] ? " done" : "");
        b.setAttribute("aria-pressed", done[i] ? "true" : "false");
        b.innerHTML = '<span class="check-box" aria-hidden="true">' + (done[i] ? "✓" : "") + '</span><span class="check-text"></span>';
        b.querySelector(".check-text").textContent = t;
        b.addEventListener("click", function () { done[i] = !done[i]; store[key] = done; save(); render(); });
        box.appendChild(b);
      });
      var n = items.filter(function (_, i) { return done[i]; }).length;
      var c = document.createElement("p");
      c.className = "check-count";
      c.textContent = n === items.length ? "Tudo pronto! ✨" : n + " de " + items.length + " feitos";
      box.appendChild(c);
    }
    render();
  });

  // Mini-quiz: <div class="quiz" data-key="q"> <button class="option" data-result="...">..</button> ... <div class="result"></div></div>
  [].slice.call(document.querySelectorAll(".quiz")).forEach(function (q) {
    var key = "quiz_" + (q.getAttribute("data-key") || "q");
    var res = q.querySelector(".result");
    var opts = [].slice.call(q.querySelectorAll(".option"));
    function show(i) {
      opts.forEach(function (o, x) { o.classList.toggle("picked", x === i); o.setAttribute("aria-pressed", x === i ? "true" : "false"); });
      var o = opts[i];
      if (!o || !res) return;
      res.innerHTML = "";
      var p = document.createElement("p");
      p.innerHTML = o.getAttribute("data-result") || "";
      res.appendChild(p);
      var kit = o.getAttribute("data-kit");
      if (kit) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "btn-primary btn-berry mini-add";
        b.setAttribute("data-add-kit", kit);
        b.textContent = (o.getAttribute("data-kit-label") || "Colocar no carrinho").replace(/R\$ /g, "R$\u00a0");
        res.appendChild(b);
      }
      res.classList.add("show");
    }
    opts.forEach(function (o, i) { o.type = "button"; o.addEventListener("click", function () { store[key] = i; save(); show(i); }); });
    if (typeof store[key] === "number") show(store[key]);
  });

  // Copiar texto: <button class="phrase" data-copy>...</button>
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-copy]") : null;
    if (!t) return;
    var txt = t.getAttribute("data-copy") || t.textContent.trim();
    var ok = function () { toast("Copiado! É só colar na mensagem 💌"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { toast("Não consegui copiar. Segure o texto para copiar."); });
    else toast("Segure o texto para copiar.");
  });

  // Colocar kit no carrinho do site: <button data-add-kit="kit-presente">
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-add-kit]") : null;
    if (!t) return;
    e.preventDefault();
    var id = t.getAttribute("data-add-kit");
    var ok = false;
    try {
      if (window.__crocaCart && typeof window.__crocaCart.add === "function") ok = window.__crocaCart.add(id, 1, true) !== false;
      else {
        var c = JSON.parse(localStorage.getItem("ps-cart-v1") || "{}");
        var items = Array.isArray(c.items) ? c.items : [];
        var it = items.filter(function (x) { return x.id === id; })[0];
        if (it) it.qty = (Number(it.qty) || 0) + 1; else items.push({ id: id, qty: 1 });
        c.items = items;
        localStorage.setItem("ps-cart-v1", JSON.stringify(c));
        ok = true;
        location.href = "/checkout";
      }
    } catch (err) {}
    toast(ok ? "Coloquei no seu carrinho 🛒" : "Não consegui adicionar agora. Tenta pela loja.");
  });

  // Bloco fixo: "Voltar ao início"
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-inicio]") : null;
    if (!t) return;
    e.preventDefault();
    if (sections.length) goTab(0, true); else window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
