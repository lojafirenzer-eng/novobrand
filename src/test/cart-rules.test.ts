import { describe, expect, it } from "vitest";
// @ts-expect-error plain browser module without type declarations
import { addItem, setQty, summarize, normalizeCoupon, KITS, PRODUCT_NAME, FREE_SHIPPING_MIN } from "../../public/cart/cart-core.js";

describe("cart rules", () => {
  it("adding the same flavor twice increases its quantity", () => {
    const items = addItem(addItem([], "croca-leite"), "croca-leite");
    expect(items).toEqual([{ id: "croca-leite", qty: 2 }]);
  });

  it("adds several packs at once", () => {
    expect(addItem([], "croca-rubi", 3)).toEqual([{ id: "croca-rubi", qty: 3 }]);
  });

  it("every flavor costs R$35,89 for 100 g", () => {
    for (const k of KITS) expect(summarize([{ id: k.id, qty: 1 }]).subtotal).toBe(35.89);
  });

  it("coupon PRIMEIRA15 gives 15% off", () => {
    const s = summarize([{ id: "croca-leite", qty: 1 }, { id: "croca-rubi", qty: 2 }], { coupon: normalizeCoupon("primeira15") });
    expect(s.subtotal).toBe(107.67);
    expect(s.discount).toBe(16.15);
    expect(s.total).toBe(91.52);
  });

  it("2 pacotes are R$25,22 short of free shipping", () => {
    const s = summarize([{ id: "croca-leite", qty: 1 }, { id: "croca-branco", qty: 1 }]);
    expect(s.freeShipping).toBe(false);
    expect(s.remainingForFree).toBe(25.22);
  });

  it("free shipping threshold is R$97, reached with 3 pacotes", () => {
    expect(FREE_SHIPPING_MIN).toBe(97);
    const s = summarize([{ id: "croca-leite", qty: 1 }, { id: "croca-rubi", qty: 1 }, { id: "croca-limao", qty: 1 }]);
    expect(s.subtotal).toBe(107.67);
    expect(s.freeShipping).toBe(true);
    expect(s.shipping).toBe(0);
  });

  it("removing the last unit empties the cart", () => {
    expect(setQty([{ id: "croca-leite", qty: 1 }], "croca-leite", 0)).toEqual([]);
  });

  it("installments are up to 5x without interest", () => {
    expect(summarize([{ id: "croca-leite", qty: 1 }]).installment).toBe(7.18);
  });

  it("the 7 products are Crocá flavors with their own image", () => {
    expect(PRODUCT_NAME).toBe("Crocá");
    expect(KITS).toHaveLength(7);
    expect(KITS.map((k: { title: string }) => k.title)).toEqual([
      "Ao Leite", "Branco", "Rubi", "Limão Siciliano", "70% Cacau", "Preto Zero Açúcar & Vegano", "Branco Zero Açúcar & Vegano",
    ]);
    for (const k of KITS) expect(k.image).toMatch(/^\/croca\/embalagens\/.+\.webp$/);
  });
});

describe("checkout order", () => {
  it("prices in cents and total = products + shipping - discount", async () => {
    // @ts-expect-error plain browser module without type declarations
    const { buildOrder } = await import("../../public/cart/cart-core.js");
    const o = buildOrder([{ id: "croca-leite", qty: 1 }], { coupon: "PRIMEIRA15", cep: "01310000" }, "https://loja.com");
    expect(o.products[0]).toMatchObject({ code: "croca-leite", name: "Crocá (Ao Leite · 100 g)", unit_price: 3589, quantity: 1, image_url: "https://loja.com/croca/embalagens/leite.webp" });
    expect(o.totals).toMatchObject({ currency: "BRL", shipping: 990, discount: 538 });
    expect(o.totals.total).toBe(3589 + 990 - 538);
  });

  it("3 pacotes ship free, so the order is exactly R$107,67", async () => {
    // @ts-expect-error plain browser module without type declarations
    const { buildOrder } = await import("../../public/cart/cart-core.js");
    const o = buildOrder([{ id: "croca-70", qty: 3 }], { cep: "01310000" });
    expect(o.totals.shipping).toBe(0);
    expect(o.totals.total).toBe(10767);
  });

  it("accepts only valid CPFs and phones with DDD", async () => {
    // @ts-expect-error plain browser module without type declarations
    const { isValidCpf, isValidPhone } = await import("../../public/cart/cart-core.js");
    expect(isValidCpf("746.000.270-43")).toBe(true);
    expect(isValidCpf("111.111.111-11")).toBe(false);
    expect(isValidCpf("746.000.270-44")).toBe(false);
    expect(isValidPhone("(11) 99999-9999")).toBe(true);
    expect(isValidPhone("99999-9999")).toBe(false);
  });
});

describe("order bump", () => {
  it("adds +1 pacote Rubi at R$ 35,89, once per order", async () => {
    const s = summarize([{ id: "croca-leite", qty: 1 }, { id: "bump-1", qty: 3 }]);
    expect(s.subtotal).toBe(71.78);
  });
});

describe("kits (desconto progressivo)", () => {
  it("prices fixed kits from the flavor prices", async () => {
    const { BUNDLES, findKit } = await import("../../public/cart/cart-core.js");
    expect(BUNDLES).toHaveLength(6);
    expect(findKit("kit-dupla-classica").price).toBe(68.19); // 2 × 35,89 − 5%
    expect(findKit("kit-trio-favoritos").price).toBe(96.9); // 3 × 35,89 − 10%
    expect(findKit("kit-degustacao").price).toBe(200.98); // 7 × 35,89 − 20%
  });
  it("builds Leve 3 / Leve 5 only from valid flavors", async () => {
    const { findKit } = await import("../../public/cart/cart-core.js");
    expect(findKit("leve5:leite.leite.70.zero-preto.limao").price).toBe(152.53);
    expect(findKit("leve3:leite.branco")).toBeNull();
    expect(findKit("leve3:leite.xx.rubi")).toBeNull();
    expect(findKit("leve4:leite.branco.rubi.70")).toBeNull();
  });
  it("gives free shipping to kits with 3+ packs", () => {
    expect(summarize([{ id: "kit-trio-favoritos", qty: 1 }]).shipping).toBe(0);
    expect(summarize([{ id: "kit-dupla-classica", qty: 1 }], { cep: "01001000" }).shipping).toBe(9.9);
  });
});
