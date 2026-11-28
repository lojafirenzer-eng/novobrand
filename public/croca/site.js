// Crocá — page behaviour: gallery, flavor picker, quantity, mobile menu, sticky buy bar, cookie notice.
// The cart itself (add to cart, drawer, checkout) is handled by /cart/ps-cart.js.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const brl = (n) => "R$ " + Number(n).toFixed(2).replace(".", ",");

  // Gallery
  const main = $("[data-gallery-main]");
  $$("[data-gallery-thumb]").forEach((b) => {
    b.addEventListener("click", () => {
      if (!main) return;
      main.src = b.dataset.src;
      main.alt = b.dataset.alt || "";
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
    $$("[data-price-old]").forEach((el) => (el.textContent = brl(old)));
    $$("[data-price-off]").forEach((el) => (el.textContent = Math.round((1 - price / old) * 100) + "% OFF"));
    if (main && btn.dataset.img) {
      main.src = btn.dataset.img;
      main.alt = "Crocá " + name;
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
})();
