// Bootstrapper isolado dos módulos comerciais da loja Crocá.
// Cada módulo é inicializado de forma independente e protegida (fail-safe)
// para nunca interferir no funcionamento original do site.

import { mountHeroVideo } from "./components/hero-video.js";
import { mountQuantityOffers } from "./components/quantity-offers.js";
import { mountCombosSection } from "./components/combos-section.js";
import { mountCustomKitBuilder } from "./components/custom-kit-builder.js";
import { mountGiftKitsSection } from "./components/gift-kits.js";
import { mountRecommendationsSection } from "./components/recommendations.js";
import { mountCartOffersObserver } from "./components/cart-offers.js";

function safeMount(fn) {
  try {
    return fn();
  } catch (err) {
    console.warn("[croca-commercial] módulo ignorado:", err);
    return null;
  }
}

function initCommercialModules() {
  // 1. Ofertas adicionais no carrinho (funciona em todas as páginas com o drawer)
  safeMount(() => mountCartOffersObserver());

  // 2. Vídeo "3 · Drageado" tocando assim que o cliente entra na página do produto
  safeMount(() => mountHeroVideo());

  // 3. Módulos comerciais da página principal do produto (montados apenas se os marcos existirem)
  const qtyRow = document.querySelector("#comprar .buy .qty-row");
  if (qtyRow) {
    safeMount(() => mountQuantityOffers(qtyRow));
  }

  const saboresSection = document.getElementById("sabores");
  if (saboresSection) {
    const recsEl = safeMount(() => mountRecommendationsSection(saboresSection)) || saboresSection;
    const combosEl = safeMount(() => mountCombosSection(recsEl)) || recsEl;
    const builderEl = safeMount(() => mountCustomKitBuilder(combosEl)) || combosEl;
    safeMount(() => mountGiftKitsSection(builderEl));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initCommercialModules);
} else {
  initCommercialModules();
}
