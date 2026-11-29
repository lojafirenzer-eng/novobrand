// Pure cart rules (no DOM). Shared by the cart drawer and its tests.
export const FREE_SHIPPING_MIN = 97;
export const FLAT_SHIPPING = 9.9;
export const MAX_INSTALLMENTS = 5;
export const COUPONS = { PRIMEIRA15: 0.15 };
export const PRODUCT_NAME = "Crocá";

// Crocá: morango liofilizado drageado, pacote de 100 g. Preços do anúncio original (TikTok Shop, 28/11/2026).
const IMG = "/croca/embalagens/";
export const KITS = [
  { id: "croca-leite", option: "Ao Leite", title: "Ao Leite", packs: 1, dose: "100 g", price: 35.89, oldPrice: 57.08, image: IMG + "leite.webp" },
  { id: "croca-branco", option: "Branco", title: "Branco", packs: 1, dose: "100 g", price: 35.89, oldPrice: 62.37, image: IMG + "branco.webp" },
  { id: "croca-rubi", option: "Rubi", title: "Rubi", packs: 1, dose: "100 g", price: 35.89, oldPrice: 62.37, image: IMG + "rubi.webp" },
  { id: "croca-limao", option: "Limão Siciliano", title: "Limão Siciliano", packs: 1, dose: "100 g", price: 35.89, oldPrice: 62.37, image: IMG + "limao.webp" },
  { id: "croca-70", option: "70% Cacau", title: "70% Cacau", packs: 1, dose: "100 g", price: 35.89, oldPrice: 58.14, image: IMG + "70-cacau.webp" },
  { id: "croca-zero-preto", option: "Preto Zero Açúcar & Vegano", title: "Preto Zero Açúcar & Vegano", packs: 1, dose: "100 g", price: 35.89, oldPrice: 66.6, image: IMG + "zero-preto.webp" },
  { id: "croca-zero-branco", option: "Branco Zero Açúcar & Vegano", title: "Branco Zero Açúcar & Vegano", packs: 1, dose: "100 g", price: 35.89, oldPrice: 66.6, image: IMG + "zero-branco.webp" },
];

// Order bump offered on the checkout payment step (one per order): mais um pacote Rubi, pelo mesmo preço do site.
export const BUMP = { id: "bump-1", option: "Oferta", title: "+1 pacote Rubi", packs: 1, dose: "100 g", price: 35.89, oldPrice: 62.37, image: IMG + "rubi.webp" };

export function findKit(idOrOption) {
  if (idOrOption === BUMP.id) return BUMP;
  return KITS.find((k) => k.id === idOrOption || k.option.toLowerCase() === String(idOrOption || "").toLowerCase()) || null;
}

export function addItem(items, kitId, qty = 1) {
  const kit = findKit(kitId);
  if (!kit) return items;
  const existing = items.find((i) => i.id === kit.id);
  if (existing) return items.map((i) => (i.id === kit.id ? { ...i, qty: i.qty + qty } : i));
  return [...items, { id: kit.id, qty }];
}

export function setQty(items, kitId, qty) {
  if (qty <= 0) return items.filter((i) => i.id !== kitId);
  return items.map((i) => (i.id === kitId ? { ...i, qty } : i));
}

export function normalizeCoupon(code) {
  const c = String(code || "").trim().toUpperCase();
  return COUPONS[c] ? c : null;
}

export function isValidCep(cep) {
  return /^\d{8}$/.test(String(cep || "").replace(/\D/g, ""));
}

const round2 = (n) => Math.round(n * 100) / 100;

export const DISPATCH_ORIGIN = "São Paulo - SP";

export const SHIPPING_METHODS = [
  {
    id: "correios-gratis",
    carrier: "Correios",
    name: "Correios Grátis",
    service: "Envio Econômico",
    eta: "11 a 14 dias úteis",
    price: 0,
    logo: "/croca/frete/correios-real.webp",
    badge: null,
  },
  {
    id: "sedex",
    carrier: "Correios e-SEDEX",
    name: "Correios SEDEX",
    service: "Envio SEDEX",
    eta: "9 a 12 dias úteis",
    price: 25.45,
    logo: "/croca/frete/sedex-real.webp",
    badge: null,
  },
  {
    id: "correios-expresso",
    carrier: "Correios",
    name: "Correios Expresso",
    service: "Envio Prioritário",
    eta: "6 a 8 dias úteis",
    price: 27.36,
    logo: "/croca/frete/correios-real.webp",
    badge: "Mais rápido",
  },
];

export function findShippingMethod(id) {
  return SHIPPING_METHODS.find((m) => m.id === id) || null;
}

export function summarize(items, { coupon = null, cep = null, method = "pix", shippingMethod = null } = {}) {
  const isCard = method === "card";
  const lines = items
    .map((i) => ({ ...i, kit: findKit(i.id) }))
    .filter((l) => l.kit && l.qty > 0)
    .map((l) => (l.kit.id === BUMP.id ? { ...l, qty: 1 } : l));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const promoSubtotal = round2(lines.reduce((s, l) => s + l.kit.price * l.qty, 0));
  const oldSubtotal = round2(lines.reduce((s, l) => s + l.kit.oldPrice * l.qty, 0));
  const subtotal = isCard ? oldSubtotal : promoSubtotal;
  const rate = !isCard && coupon && COUPONS[coupon] ? COUPONS[coupon] : 0;
  const discount = round2(subtotal * rate);
  const hasFreeKit = false; // Crocá: frete grátis só pelo valor (R$97)
  const freeShipping = count > 0 && (hasFreeKit || promoSubtotal >= FREE_SHIPPING_MIN);
  const remainingForFree = freeShipping ? 0 : round2(Math.max(0, FREE_SHIPPING_MIN - promoSubtotal));
  const progress = freeShipping ? 1 : Math.min(1, promoSubtotal / FREE_SHIPPING_MIN);
  const selectedShip = shippingMethod ? findShippingMethod(shippingMethod) : null;
  let shipping = null; // null = not calculated yet
  if (count > 0 && selectedShip && isValidCep(cep)) shipping = selectedShip.price;
  else if (count > 0 && freeShipping && !selectedShip) shipping = 0;
  else if (count > 0 && isValidCep(cep)) shipping = FLAT_SHIPPING;
  const total = round2(Math.max(0, subtotal - discount + (shipping || 0)));
  const installment = round2(total / MAX_INSTALLMENTS);
  return {
    lines,
    count,
    subtotal,
    oldSubtotal,
    discount,
    freeShipping,
    remainingForFree,
    progress,
    shipping,
    shippingMethod: selectedShip ? selectedShip.id : null,
    total,
    installment,
  };
}

export function formatBRL(n) {
  return "R$ " + Number(n || 0).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// ---- Checkout order (payment gateway) ----
export const toCents = (n) => Math.round(Number(n || 0) * 100);

export function isValidCpf(value) {
  const d = String(value || "").replace(/\D/g, "");
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const check = (len) => {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i);
    const r = (sum * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return check(9) === Number(d[9]) && check(10) === Number(d[10]);
}

export function isValidPhone(value) {
  return /^\d{10,11}$/.test(String(value || "").replace(/\D/g, ""));
}

// Builds the priced order sent to the payment gateway. Values are in cents and
// totals.total always equals products + shipping - discount.
export function buildOrder(items, { coupon = null, cep = null, method = "pix", shippingMethod = null } = {}, origin = "") {
  const isCard = method === "card";
  const summary = summarize(items, { coupon: isCard ? null : coupon, cep, method, shippingMethod });
  const products = summary.lines.map(({ kit, qty }) => ({
    code: kit.id,
    name: `${PRODUCT_NAME} (${kit.title} · ${kit.dose})`,
    unit_price: toCents(isCard ? kit.oldPrice : kit.price),
    quantity: qty,
    image_url: /^https?:/.test(kit.image) ? kit.image : origin + kit.image,
  }));
  const productsCents = products.reduce((s, p) => s + p.unit_price * p.quantity, 0);
  const shipping = toCents(summary.shipping || 0);
  const discount = toCents(summary.discount);
  return {
    summary,
    products,
    totals: { products: productsCents, shipping, discount, total: productsCents + shipping - discount, currency: "BRL" },
  };
}
