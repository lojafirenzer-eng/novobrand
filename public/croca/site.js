// Crocá — page behaviour: gallery, flavor picker, quantity, mobile menu, sticky buy bar, cookie notice.
// The cart itself (add to cart, drawer, checkout) is handled by /cart/ps-cart.js.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const brl = (n) => "R$ " + Number(n).toFixed(2).replace(".", ",");
  const retrigger = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Gallery (crossfade between photos)
  const main = $("[data-gallery-main]");
  function showImage(src, alt) {
    if (!main || main.getAttribute("src") === src) return;
    if (reduce) { main.src = src; main.alt = alt; return; }
    main.classList.add("is-swapping");
    setTimeout(() => {
      main.src = src;
      main.alt = alt;
      const done = () => main.classList.remove("is-swapping");
      if (main.complete) requestAnimationFrame(done); else main.addEventListener("load", done, { once: true });
    }, 180);
  }
  $$("[data-gallery-thumb]").forEach((b) => {
    b.addEventListener("click", () => {
      showImage(b.dataset.src, b.dataset.alt || "");
      $$("[data-gallery-thumb]").forEach((x) => x.classList.toggle("is-active", x === b));
    });
  });

  // Flavor picker
  const picker = $("[data-flavor-picker]");
  function selectFlavor(btn) {
    if (!picker || !btn) return;
    $$(".flavor", picker).forEach((x) => {
      const on = x === btn;
      x.classList.toggle("is-selected", on);
      x.setAttribute("aria-checked", on ? "true" : "false");
    });
    const name = btn.dataset.name;
    const old = Number(btn.dataset.old), price = Number(btn.dataset.price);
    $$("[data-flavor-name]").forEach((el) => (el.textContent = name));
    $$("[data-price-old]").forEach((el) => { el.textContent = brl(old); retrigger(el, "is-ticking"); });
    $$("[data-price-off]").forEach((el) => { el.textContent = Math.round((1 - price / old) * 100) + "% OFF"; retrigger(el, "is-ticking"); });
    if (btn.dataset.coat) {
      document.documentElement.style.setProperty("--coat", btn.dataset.coat);
      document.documentElement.style.setProperty("--coat-hi", btn.dataset.coatHi || btn.dataset.coat);
    }
    if (btn.dataset.img) {
      showImage(btn.dataset.img, "Crocá " + name);
      $$("[data-gallery-thumb]").forEach((x) => x.classList.remove("is-active"));
    }
  }
  if (picker) {
    picker.addEventListener("click", (e) => selectFlavor(e.target.closest(".flavor")));
    picker.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
      const all = $$(".flavor", picker);
      const i = all.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const next = all[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length];
      next.focus();
      selectFlavor(next);
    });
  }
  // "Escolher" on the flavor catalog: pick it in the buy box and scroll there.
  $$("[data-pick]").forEach((b) =>
    b.addEventListener("click", () => {
      const target = picker && $(`.flavor[data-kit="${b.dataset.pick}"]`, picker);
      if (target) selectFlavor(target);
      $("#comprar")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }),
  );

  // Quantity
  const qv = $("[data-qty-value]");
  $$("[data-qty]").forEach((b) =>
    b.addEventListener("click", () => {
      if (!qv) return;
      const n = Math.min(20, Math.max(1, parseInt(qv.textContent, 10) + Number(b.dataset.qty)));
      qv.textContent = String(n);
    }),
  );

  // Mobile menu
  const menuBtn = $("[data-menu-btn]"), mobileNav = $("[data-mobile-nav]");
  menuBtn?.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("a", mobileNav || document.createElement("div")).forEach((a) => a.addEventListener("click", () => mobileNav.classList.remove("is-open")));

  // Sticky buy bar (mobile) appears once the main buy button scrolls out of view.
  const buybar = $("[data-buybar]"), mainBuy = $("[data-main-buy]");
  if (buybar && mainBuy && "IntersectionObserver" in window) {
    document.body.classList.add("has-buybar");
    new IntersectionObserver(([e]) => buybar.classList.toggle("is-visible", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(mainBuy);
  }

  // Cookie notice
  const cookie = $("[data-cookie]");
  try {
    if (cookie && !localStorage.getItem("croca-cookie-ok")) cookie.classList.add("is-open");
  } catch {}
  $("[data-cookie-ok]")?.addEventListener("click", () => {
    cookie.classList.remove("is-open");
    try { localStorage.setItem("croca-cookie-ok", "1"); } catch {}
  });

  // ---------------------------------------------------------------------------
  // Motion
  // ---------------------------------------------------------------------------
  const io = "IntersectionObserver" in window;

  // Reveal on scroll
  const reveals = $$("[data-reveal]");
  if (io && !reduce) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    reveals.forEach((el) => ro.observe(el));
  } else reveals.forEach((el) => el.classList.add("is-in"));

  // "crec" loop only runs while visible (saves CPU/GPU)
  const crack = $("[data-crack] .crack");
  if (crack && !reduce) {
    if (io) new IntersectionObserver(([e]) => crack.classList.toggle("is-playing", e.isIntersecting), { threshold: 0.2 }).observe(crack);
    else crack.classList.add("is-playing");
  }

  // Real "estalo" video: loads and plays only while visible; reduced motion keeps the poster
  const crackVideo = $("[data-crack-video]");
  if (crackVideo && !reduce) {
    const play = () => { crackVideo.preload = "auto"; const p = crackVideo.play(); if (p) p.catch(() => {}); };
    if (io) new IntersectionObserver(([e]) => (e.isIntersecting ? play() : crackVideo.pause()), { threshold: 0.25 }).observe(crackVideo);
    else play();
  }
  // Kits "Leve 3 / Leve 5": the chosen flavors define the cart item (the cart recomputes the price)
  $$("[data-choice-card]").forEach((card) => {
    const size = Number(card.dataset.choiceCard);
    const btn = $("[data-kit]", card), oldEl = $(".card__price s", card);
    const update = () => {
      const sel = $$("[data-choice-slot]", card);
      btn.dataset.kit = "leve" + size + ":" + sel.map((x) => x.value).join(".");
      const old = sel.reduce((t, x) => t + Number(x.selectedOptions[0].dataset.old || 0), 0);
      if (oldEl) oldEl.textContent = brl(Math.round(old * 100) / 100);
    };
    card.addEventListener("change", (e) => { if (e.target.matches("[data-choice-slot]")) update(); });
  });

  // Sound: browsers only allow audio after a tap, so the customer turns it on
  $$("[data-sound-toggle]").forEach((btn) => {
    const vid = btn.parentElement.querySelector("video");
    if (!vid) return;
    btn.addEventListener("click", () => {
      vid.muted = !vid.muted;
      if (!vid.muted) { vid.currentTime = 0; vid.preload = "auto"; const p = vid.play(); if (p) p.catch(() => {}); }
      btn.setAttribute("aria-pressed", String(!vid.muted));
      btn.querySelector(".sound-btn__icon").textContent = vid.muted ? "🔇" : "🔊";
      btn.querySelector("[data-sound-label]").textContent = vid.muted ? btn.dataset.labelOff : "Som ligado";
    });
  });

  // Final CTA burst
  const final = $(".final");
  if (final && io && !reduce) new IntersectionObserver(([e]) => final.classList.toggle("is-in", e.isIntersecting)).observe(final);

  // Process: illustration follows the active step
  const stage = $("[data-process]"), stepsList = $("[data-steps]");
  if (stage && stepsList) {
    const items = $$("li[data-step]", stepsList);
    const label = $("[data-process-label]");
    let current = "1", timer = null, userPicked = false, stageVisible = false;
    const pv = $("[data-process-video]", stage);
    const playPv = () => { if (!pv || reduce || !stageVisible) return; pv.preload = "auto"; const p = pv.play(); if (p) p.catch(() => {}); };
    const showVideo = (n) => {
      const li = items.find((x) => x.dataset.step === n);
      const key = li && li.dataset.video;
      if (!pv || !key || pv.dataset.key === key) return;
      pv.dataset.key = key;
      pv.poster = "/croca/video/processo-" + key + "-poster.webp";
      pv.src = "/croca/video/processo-" + key + ".mp4";
      playPv();
    };
    if (pv && io) new IntersectionObserver(([e]) => { stageVisible = e.isIntersecting; if (stageVisible) playPv(); else pv.pause(); }, { threshold: 0.25 }).observe(pv);
    const setStep = (n) => {
      if (n === current) return;
      current = n;
      stage.dataset.step = n;
      showVideo(n);
      items.forEach((li) => {
        const on = li.dataset.step === n;
        li.classList.toggle("is-active", on);
        if (on) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
        if (on && label) label.textContent = n + " · " + li.querySelector("strong").textContent;
      });
    };
    items.forEach((li) => {
      const pick = () => { userPicked = true; clearInterval(timer); setStep(li.dataset.step); };
      li.addEventListener("click", pick);
      li.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
    const desktop = window.matchMedia("(min-width: 861px)");
    if (io) {
      // Desktop: the step crossing the middle of the screen drives the illustration.
      const so = new IntersectionObserver((entries) => {
        if (!desktop.matches || userPicked) return;
        entries.forEach((e) => { if (e.isIntersecting) setStep(e.target.dataset.step); });
      }, { rootMargin: "-45% 0px -45% 0px" });
      items.forEach((li) => so.observe(li));
      // Mobile: plays through the steps while the section is on screen.
      if (!reduce) {
        new IntersectionObserver(([e]) => {
          clearInterval(timer);
          if (e.isIntersecting && !desktop.matches && !userPicked) {
            timer = setInterval(() => setStep(String((Number(current) % items.length) + 1)), 5200);
          }
        }, { threshold: 0.35 }).observe(stage);
      }
    }
  }

  // Add to cart: button confirms, cart badge bumps
  // The cart script handles the click in the capture phase on document, so listen on window (runs first).
  window.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".js-addtocart");
    if (!b || reduce || b.classList.contains("is-added")) return;
    const label = b.textContent;
    b.classList.add("is-added");
    b.textContent = "Adicionado ✓";
    setTimeout(() => { b.classList.remove("is-added"); b.textContent = label; }, 1400);
  }, true);
  const badge = $(".js-cart-widget-amount");
  if (badge && "MutationObserver" in window && !reduce) {
    let last = badge.textContent;
    new MutationObserver(() => { if (badge.textContent !== last) { last = badge.textContent; retrigger(badge, "is-bump"); } })
      .observe(badge, { childList: true, characterData: true, subtree: true });
  }
})();
