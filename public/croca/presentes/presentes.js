/* Coleção Presentes Crocá — animações da página e formulário de encomenda */
(function () {
  "use strict";
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NOMES = {
    "carta-secreta": "Carta Secreta Crocá",
    "noite-real": "Noite Real",
    "bau-dourado": "Baú Dourado Imperial",
    "lingote": "Lingote de Ouro",
    "tronco-nozes": "Tronco Real de Nozes",
    "bem-querer": "Bem-Querer",
    "orquidea": "Orquídea Parabéns",
    "coracao": "Amor em Pedaços"
  };

  function contar(evento, dados) {
    try { if (window.va) window.va("event", { name: evento, data: dados }); } catch (e) {}
    try { if (window.ttq && window.ttq.track) window.ttq.track("ClickButton", { content_name: dados && dados.produto }); } catch (e) {}
  }

  // Passos do ritual aparecem quando chegam na tela
  var revelar = document.querySelectorAll("[data-revelar]");
  if ("IntersectionObserver" in window && !calmo) {
    var io = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add("is-visto"); io.unobserve(it.target); } });
    }, { threshold: 0.3 });
    revelar.forEach(function (el) { io.observe(el); });
  } else {
    revelar.forEach(function (el) { el.classList.add("is-visto"); });
  }

  // Macro: zoom conforme rola e os detalhes surgem um a um
  var macro = document.querySelector("[data-macro]");
  var macroImg = macro && macro.querySelector(".pp-macro__lente");
  var pontos = macro ? Array.prototype.slice.call(macro.querySelectorAll("[data-ponto]")) : [];
  var parallax = document.querySelector("[data-parallax] img");
  var barra = document.querySelector("[data-barra]");
  var hero = document.querySelector(".pp-hero");
  var final = document.querySelector(".pp-final");
  var pendente = false;

  function quadro() {
    pendente = false;
    var vh = window.innerHeight;
    if (macro && macroImg && !calmo) {
      var r = macro.getBoundingClientRect();
      var total = Math.max(1, r.height - vh);
      var p = Math.min(1, Math.max(0, -r.top / total));
      var maxZoom = window.innerWidth < 768 ? 0.18 : 0.45; // no celular a foto já fica maior que a tela
      macroImg.style.setProperty("--pp-zoom", (1 + p * maxZoom).toFixed(3));
      var mostrar = Math.floor(p * (pontos.length + 1.5));
      pontos.forEach(function (pt, i) { pt.classList.toggle("is-visto", i < mostrar); });
    }
    if (parallax && !calmo) {
      var pr = parallax.parentElement.getBoundingClientRect();
      if (pr.bottom > -100 && pr.top < vh + 100) {
        // no máximo 3,5% da altura, dentro da folga do scale(1.08): nunca aparece borda vazia
        var lim = pr.height * 0.035;
        var desloc = Math.max(-lim, Math.min(lim, ((pr.top + pr.height / 2) - vh / 2) * -0.06));
        parallax.style.setProperty("--pp-y", desloc.toFixed(1) + "px");
      }
    }
    if (barra && hero) {
      var passouHero = hero.getBoundingClientRect().bottom < 0;
      var noFinal = final && final.getBoundingClientRect().top < vh * 0.6;
      barra.classList.toggle("is-visivel", passouHero && !noFinal);
      barra.setAttribute("aria-hidden", passouHero && !noFinal ? "false" : "true");
      var b = barra.querySelector("button");
      if (b) b.tabIndex = passouHero && !noFinal ? 0 : -1;
    }
  }
  function pedir() { if (!pendente) { pendente = true; requestAnimationFrame(quadro); } }
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  if (calmo) pontos.forEach(function (pt) { pt.classList.add("is-visto"); });
  quadro();

  // Cartões: tocar na foto mostra o macro
  document.querySelectorAll("[data-trocar]").forEach(function (btn) {
    var img = btn.querySelector("img");
    var normal = img.getAttribute("src");
    var perto = img.getAttribute("data-macro-src");
    if (!perto) return;
    var pre = new Image();
    btn.addEventListener("pointerenter", function () { if (!pre.src) pre.src = perto; }, { once: true });
    btn.addEventListener("click", function () {
      var macroAtivo = btn.classList.toggle("is-macro");
      img.style.opacity = "0";
      setTimeout(function () {
        img.src = macroAtivo ? perto : normal;
        img.style.opacity = "1";
      }, 180);
      btn.setAttribute("aria-pressed", macroAtivo ? "true" : "false");
    });
  });

  // Formulário de encomenda
  var modal = document.getElementById("pp-modal");
  if (!modal) return;
  var form = modal.querySelector("[data-form-encomenda]");
  var ok = modal.querySelector("[data-ok]");
  var erro = modal.querySelector("[data-erro]");
  var enviar = modal.querySelector("[data-enviar]");
  var data = form.querySelector('input[name="data"]');
  var hoje = new Date();
  hoje.setDate(hoje.getDate() + 2);
  data.min = hoje.toISOString().slice(0, 10);

  function abrir(produto) {
    form.hidden = false; ok.hidden = true; erro.hidden = true;
    if (produto && NOMES[produto]) form.produto.value = produto;
    modal.querySelector("#pp-modal-titulo").textContent = "Encomendar " + (NOMES[form.produto.value] || "");
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    contar("presentes_abrir_encomenda", { produto: form.produto.value });
    setTimeout(function () { form.quantidade.focus(); }, 50);
  }
  function fechar() { if (typeof modal.close === "function") modal.close(); else modal.removeAttribute("open"); }

  document.addEventListener("click", function (e) {
    var alvo = e.target.closest && e.target.closest("[data-encomendar]");
    if (alvo) { e.preventDefault(); abrir(alvo.getAttribute("data-encomendar")); }
  });
  modal.querySelectorAll("[data-fechar]").forEach(function (b) { b.addEventListener("click", fechar); });
  modal.addEventListener("click", function (e) { if (e.target === modal) fechar(); });
  form.produto.addEventListener("change", function () {
    modal.querySelector("#pp-modal-titulo").textContent = "Encomendar " + (NOMES[form.produto.value] || "");
  });
  form.cep.addEventListener("input", function () {
    var d = form.cep.value.replace(/\D/g, "").slice(0, 8);
    form.cep.value = d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d;
  });

  function falha(msg) { erro.textContent = msg; erro.hidden = false; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    erro.hidden = true;
    var dados = {
      produto: form.produto.value,
      quantidade: parseInt(form.quantidade.value, 10) || 0,
      data: form.data.value,
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      whatsapp: form.whatsapp.value.trim(),
      cep: form.cep.value.replace(/\D/g, ""),
      observacoes: form.observacoes.value.trim(),
      site: form.site.value
    };
    if (dados.quantidade < 1) return falha("Informe a quantidade.");
    if (!dados.data) return falha("Escolha a data em que você precisa.");
    if (dados.nome.length < 2) return falha("Informe o seu nome.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return falha("Confira o seu e-mail: é por ele que a equipe vai responder.");
    if (dados.cep.length !== 8) return falha("Informe o CEP de entrega com 8 números.");

    enviar.disabled = true; enviar.textContent = "Enviando...";
    fetch("/api/public/encomenda-presentes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(dados)
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.j && res.j.erro ? res.j.erro : "Não foi possível enviar agora.");
        form.hidden = true; ok.hidden = false;
        ok.querySelector("[data-ok-produto]").textContent = (dados.quantidade > 1 ? dados.quantidade + "× " : "") + NOMES[dados.produto];
        ok.querySelector("[data-ok-email]").textContent = dados.email;
        contar("presentes_encomenda_enviada", { produto: dados.produto, quantidade: dados.quantidade });
        try { if (window.ttq && window.ttq.track) window.ttq.track("SubmitForm", { content_name: dados.produto }); } catch (e2) {}
        form.reset(); form.produto.value = dados.produto;
      })
      .catch(function (err) {
        falha(((err && err.message) || "Não foi possível enviar agora.") + " Se preferir, escreva para vendas@croca.shop.");
      })
      .then(function () { enviar.disabled = false; enviar.textContent = "Enviar pedido de encomenda"; });
  });
})();
