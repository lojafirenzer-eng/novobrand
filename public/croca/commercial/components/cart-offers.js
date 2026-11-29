// Módulo isolado: Ofertas pós-adição no Carrinho (250 g, 500 g, 1,25 kg e 2,5 kg) + Cross-sell.
// Observa .psc-body criado por /cart/ps-cart.js sem modificar ps-cart.js nem ps-cart.css.

import { DEFAULT_COUPON, formatBRL, getCartOffers } from "../offers-core.js";
import { addBundleToCart, esc, readCartState } from "../cart-bridge.js";

function renderWeightThumb(tier, imageSrc) {
  if (tier.packs >= 10) {
    return `<span class="cm-wcard__visual cm-wcard__visual--bulk" aria-hidden="true"><img src="/croca/embalagens/linha-completa.webp?v=3" alt="" width="56" height="56"><span class="cm-wcard__mult">10×</span></span>`;
  }
  const visible = Math.min(3, tier.packsVisual);
  const imgs = [];
  for (let i = 0; i < visible; i++) {
    imgs.push(
      `<img class="cm-wcard__img cm-wcard__img--${i + 1}" src="${esc(imageSrc)}" alt="" width="44" height="44">`,
    );
  }
  const badge = tier.packs >= 5 ? `<span class="cm-wcard__mult">${tier.packs}×</span>` : "";
  return `<span class="cm-wcard__visual cm-wcard__visual--${visible}" aria-hidden="true">${imgs.join("")}${badge}</span>`;
}

export function mountCartOffersObserver() {
  function attachToBody(pscBody) {
    if (!pscBody || pscBody.dataset.cmOffersBound === "1") return;
    pscBody.dataset.cmOffersBound = "1";

    const injectOffers = () => {
      // Only render inside active cart view (never on empty cart or Pix payment view)
      if (!pscBody.querySelector(".psc-items") || pscBody.querySelector(".psc-pix")) return;
      if (pscBody.querySelector("[data-cm-cart-offers]")) return;

      const state = readCartState();
      const offers = getCartOffers(state);
      if (offers.summary.count === 0) return;

      const wrap = document.createElement("div");
      wrap.className = "cm-cart-offers";
      wrap.setAttribute("data-cm-cart-offers", "");
      wrap.setAttribute("aria-label", "Opções por peso e ofertas adicionais no carrinho");

      const weightCardsHtml = offers.weightTiers
        .map((tier) => {
          const isCurrent = tier.status === "current";
          const isReached = tier.status === "reached";
          const disabled = isCurrent || isReached;

          const actionLabel = isCurrent
            ? "No carrinho ✓"
            : isReached
              ? "Já atingido ✓"
              : `+${tier.deltaPacks} ${tier.deltaPacks === 1 ? "pct" : "pcts"} · Levar`;

          return `
            <button
              type="button"
              class="cm-wcard ${isCurrent ? "is-current" : ""} ${isReached ? "is-reached" : ""} ${tier.highlight ? "is-highlight" : ""}"
              data-cm-weight-upgrade="${tier.deltaPacks}"
              data-cm-weight-flavor="${esc(tier.anchorFlavorId)}"
              ${disabled ? "disabled" : ""}
            >
              ${tier.badge ? `<span class="cm-wcard__badge">${esc(tier.badge)}</span>` : ""}
              ${renderWeightThumb(tier, tier.anchorImage)}
              <span class="cm-wcard__weight">${esc(tier.weightLabel)}</span>
              <span class="cm-wcard__packs">${esc(tier.subtitle)}</span>
              <span class="cm-wcard__price">${formatBRL(tier.pricing.subtotal)}</span>
              <span class="cm-wcard__coupon">c/ ${DEFAULT_COUPON}: ${formatBRL(tier.pricing.totalWithCoupon)}</span>
              <span class="cm-wcard__cta">${esc(actionLabel)}</span>
            </button>`;
        })
        .join("");

      const suggestionsHtml = offers.suggestions
        .map(
          ({ kit, reason }) => `
            <div class="cm-cart-addon">
              <img src="${esc(kit.image)}" alt="${esc(kit.title)}" width="42" height="42">
              <div class="cm-cart-addon__info">
                <p class="cm-cart-addon__name">Crocá ${esc(kit.title)}</p>
                <p class="cm-cart-addon__meta">${esc(reason)} · <strong>${formatBRL(kit.price)}</strong></p>
              </div>
              <button type="button" class="cm-cart-addon__btn" data-cm-cart-add="${esc(kit.id)}">+ Levar</button>
            </div>`,
        )
        .join("");

      wrap.innerHTML = `
        <div class="cm-cart-offers__banner ${offers.summary.freeShipping ? "is-unlocked" : ""}">
          <p class="cm-cart-offers__title">${esc(offers.milestoneTitle)}</p>
          <p class="cm-cart-offers__detail">${esc(offers.milestoneDetail)}</p>
        </div>
        <p class="cm-cart-offers__label">Turbine seu pedido por peso (250 g a 2,5 kg)</p>
        <div class="cm-cart-weights" role="group" aria-label="Opções de 250 g, 500 g, 1,25 kg e 2,5 kg">${weightCardsHtml}</div>
        <p class="cm-cart-offers__label">Complete seu mix com outro sabor</p>
        <div class="cm-cart-offers__list">${suggestionsHtml}</div>`;

      wrap.addEventListener("click", (e) => {
        const upgradeBtn = e.target.closest("[data-cm-weight-upgrade]");
        if (upgradeBtn && !upgradeBtn.disabled) {
          e.preventDefault();
          e.stopPropagation();
          const delta = Number(upgradeBtn.dataset.cmWeightUpgrade);
          const flavorId = upgradeBtn.dataset.cmWeightFlavor;
          if (delta > 0 && flavorId) {
            addBundleToCart([{ id: flavorId, qty: delta }]);
          }
          return;
        }

        const btn = e.target.closest("[data-cm-cart-add]");
        if (!btn) return;
        e.preventDefault();
        e.stopPropagation();
        addBundleToCart([{ id: btn.dataset.cmCartAdd, qty: 1 }]);
      });

      pscBody.appendChild(wrap);
    };

    const bodyObserver = new MutationObserver(injectOffers);
    bodyObserver.observe(pscBody, { childList: true });
    injectOffers();
  }

  // Wait until ps-cart.js appends .psc-body to document.body
  const existing = document.querySelector(".psc .psc-body");
  if (existing) {
    attachToBody(existing);
    return;
  }

  const rootObserver = new MutationObserver(() => {
    const pscBody = document.querySelector(".psc .psc-body");
    if (pscBody) {
      rootObserver.disconnect();
      attachToBody(pscBody);
    }
  });
  rootObserver.observe(document.body, { childList: true, subtree: true });
}
