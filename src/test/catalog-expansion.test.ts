import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  NEW_PRODUCTS,
  STORE_REVIEWS,
  STORE_REVIEWS_SUMMARY,
  computeTestPixPrice,
  findCatalogProductBySlug,
  getRelatedProducts,
} from "@/lib/catalog";
// @ts-expect-error plain browser module without type declarations
import { KITS, CATALOG_PRODUCTS, findKit, addItem, setQty, summarize, buildOrder } from "../../public/cart/cart-core.js";

const EXPECTED_SLUGS = [
  "raspberry-white",
  "grape-noir",
  "banana-bites",
  "almond-crunch",
  "pistachio-dark",
  "fruit-mix",
  "mango-crisps",
  "date-pistachio",
  "fruit-selection",
  "yogurt-cubes",
];

describe("Crocá 10-product catalog expansion", () => {
  it("registers exactly 10 individual products with 6 real gallery photos, 3 experience cards, 4 craft steps, and all assets on disk", () => {
    expect(NEW_PRODUCTS).toHaveLength(10);
    expect(CATALOG_PRODUCTS).toHaveLength(10);
    expect(NEW_PRODUCTS.map((p) => p.slug)).toEqual(EXPECTED_SLUGS);

    // Verified store reviews (Quem provou recomenda)
    expect(STORE_REVIEWS_SUMMARY.rating).toBe("4,9");
    expect(STORE_REVIEWS_SUMMARY.ratingLabel).toBe("4,9 / 5");
    expect(STORE_REVIEWS_SUMMARY.repeatRate).toBe("98% dizem que comprariam de novo");
    expect(STORE_REVIEWS).toHaveLength(3);
    expect(STORE_REVIEWS.map((r) => r.author)).toEqual([
      "Camila Ferreira",
      "Rafael Nogueira",
      "Juliana Prado",
    ]);

    const publicDir = path.resolve(process.cwd(), "public");
    for (const product of NEW_PRODUCTS) {
      expect(findCatalogProductBySlug(product.slug)?.id).toBe(product.id);
      expect(product.name).toMatch(/^Crocá /);
      expect(product.seoTitle.length).toBeGreaterThanOrEqual(25);
      expect(product.seoDescription.length).toBeGreaterThanOrEqual(80);
      expect(product.highlights.length).toBeGreaterThanOrEqual(3);
      expect(product.faqs.length).toBeGreaterThanOrEqual(3);
      expect(product.consumptionMoments.length).toBe(4);
      expect(product.gallery).toHaveLength(6);
      expect(product.experienceCards).toHaveLength(3);
      expect(product.howItIsMade.steps).toHaveLength(4);

      // Temporary test pricing must NEVER silently copy strawberry R$ 35.89
      expect(product.promoPrice).not.toBe(35.89);
      expect(product.priceStatus).toBe("temporario_teste");
      expect(product.weightStatus).toBe("referencia_teste");

      // Unconfirmed technical fields must remain honestly null/pending
      expect(product.ingredients).toBeNull();
      expect(product.nutritionalInfo).toBeNull();
      expect(product.allergens).toBeNull();
      expect(product.shelfLife).toBeNull();
      expect(product.storage).toBeNull();

      // Verify every referenced image exists under /public
      const mainFile = path.join(publicDir, product.mainImage.replace(/^\//, ""));
      expect(fs.existsSync(mainFile)).toBe(true);
      for (const item of product.gallery) {
        const galFile = path.join(publicDir, item.src.replace(/^\//, ""));
        expect(fs.existsSync(galFile)).toBe(true);
        expect(item.alt.trim().length).toBeGreaterThan(10);
      }
      for (const card of product.experienceCards) {
        const expFile = path.join(publicDir, card.image.replace(/^\//, ""));
        expect(fs.existsSync(expFile)).toBe(true);
        expect(card.alt.trim().length).toBeGreaterThan(10);
      }
      for (const step of product.howItIsMade.steps) {
        const stepFile = path.join(publicDir, step.image.replace(/^\//, ""));
        expect(fs.existsSync(stepFile)).toBe(true);
        expect(step.imageAlt.trim().length).toBeGreaterThan(10);
      }

      // Related products always resolve to 4 distinct valid items
      const related = getRelatedProducts(product);
      expect(related).toHaveLength(4);
      expect(related.every((r) => r.slug !== product.slug)).toBe(true);
    }
  });

  it("enforces Crocá Grape Noir provisional description with grape preparation kept pending", () => {
    const grape = findCatalogProductBySlug("grape-noir");
    expect(grape).not.toBeNull();
    expect(grape!.fullDescription).toBe(
      "Uvas combinadas com cobertura de chocolate amargo, em uma experiência que une sabor frutado e intensidade do cacau.",
    );
    expect(grape!.preparationNote).toMatch(/pendente/i);
    // Description and craft steps must not falsely claim fresh, dried, or freeze-dried grape
    expect(grape!.fullDescription.toLowerCase()).not.toMatch(/liofilizad|passa|fresca|seca/);
    const stepTwoText = grape!.howItIsMade.steps[1]?.description ?? "";
    expect(stepTwoText).toMatch(/pendente|fornecedor/i);
  });

  it("preserves the 7 original strawberry flavors untouched in KITS while integrating all 10 new SKUs into cart & checkout", () => {
    expect(KITS).toHaveLength(7);

    for (const product of NEW_PRODUCTS) {
      const kit = findKit(product.id);
      expect(kit).not.toBeNull();
      expect(kit.image).toBe(product.mainImage);
      expect(kit.price).toBe(product.promoPrice);
      expect(kit.oldPrice).toBe(product.price);

      const items = addItem([], product.id, 2);
      expect(items).toEqual([{ id: product.id, qty: 2 }]);

      const summary = summarize(items, { coupon: "PRIMEIRA15", cep: "01310000" });
      expect(summary.count).toBe(2);
      expect(summary.subtotal).toBe(Math.round(product.promoPrice * 2 * 100) / 100);
      expect(summary.discount).toBe(Math.round(summary.subtotal * 0.15 * 100) / 100);

      const singlePix = summarize([{ id: product.id, qty: 1 }], { coupon: "PRIMEIRA15" });
      expect(computeTestPixPrice(product.promoPrice)).toBe(singlePix.total);

      const order = buildOrder(items, { coupon: "PRIMEIRA15", cep: "01310000", shippingMethod: "correios-gratis" }, "https://croca.test");
      expect(order.products).toHaveLength(1);
      expect(order.products[0].code).toBe(product.id);
      expect(order.totals.total).toBe(order.totals.products + order.totals.shipping - order.totals.discount);
    }

    // Mixing an original strawberry flavor and a new catalog product in the same cart
    let mixed = addItem([], "croca-leite", 1);
    mixed = addItem(mixed, "croca-pistachio-dark", 2);
    const mixedSummary = summarize(mixed, { coupon: "PRIMEIRA15", cep: "01310000" });
    expect(mixedSummary.count).toBe(3);
    expect(mixedSummary.subtotal).toBe(Math.round((35.89 + 49.9 * 2) * 100) / 100);
    expect(mixedSummary.freeShipping).toBe(true);
    expect(mixedSummary.shipping).toBe(0);

    // Quantity update and removal work identically
    mixed = setQty(mixed, "croca-pistachio-dark", 1);
    expect(summarize(mixed).count).toBe(2);
    mixed = setQty(mixed, "croca-pistachio-dark", 0);
    expect(mixed).toEqual([{ id: "croca-leite", qty: 1 }]);
  });

  it("keeps home page intact while adding the subtle /produtos link", async () => {
    const mod = await import("@/site/index.html?raw");
    const html = mod.default;
    expect(html).toContain('href="/produtos"');
    expect(html).toContain("croca-leite");
    expect(html).toContain("croca-zero-branco");
    expect(html).toContain('class="buybar is-visible"');
  });
});
