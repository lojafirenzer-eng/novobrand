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

const round2 = (n) => Math.round(n * 100) / 100;

// Kits: desconto progressivo pelo número de pacotes (aprovado pelo cliente em 28/11/2026).
export const PACK_DISCOUNT = { 2: 0.05, 3: 0.1, 5: 0.15, 7: 0.2 };
const FLAVOR_BY_SLUG = Object.fromEntries(KITS.map((k) => [k.id.replace("croca-", ""), k]));
export const FLAVOR_SLUGS = Object.keys(FLAVOR_BY_SLUG);

function makeBundle(id, title, slugs, image) {
  const flavors = slugs.map((s) => FLAVOR_BY_SLUG[s]);
  if (flavors.some((f) => !f) || !PACK_DISCOUNT[slugs.length]) return null;
  const sum = flavors.reduce((t, f) => t + f.price, 0);
  return {
    id, option: title, title, packs: slugs.length, dose: `${slugs.length} × 100 g`,
    price: round2(sum * (1 - PACK_DISCOUNT[slugs.length])),
    oldPrice: round2(flavors.reduce((t, f) => t + f.oldPrice, 0)),
    image, flavors: slugs, bundle: true,
  };
}

export const BUNDLES = [
  makeBundle("kit-dupla-classica", "Dupla Clássica", ["leite", "branco"], IMG + "kit-dupla-classica.webp"),
  makeBundle("kit-dupla-frutada", "Dupla Frutada", ["rubi", "limao"], IMG + "kit-dupla-frutada.webp"),
  makeBundle("kit-trio-favoritos", "Trio Favoritos", ["leite", "branco", "rubi"], IMG + "kit-trio-favoritos.webp"),
  makeBundle("kit-trio-zero", "Trio Intenso & Zero", ["70", "zero-preto", "zero-branco"], IMG + "kit-trio-zero.webp"),
  makeBundle("kit-presente", "Kit Presente", ["rubi", "branco", "limao"], IMG + "kit-presente.webp"),
  makeBundle("kit-degustacao", "Degustação 7 sabores", FLAVOR_SLUGS, IMG + "kit-degustacao.webp"),
];

// "Leve 3" / "Leve 5": o cliente escolhe os sabores. Id = "leve3:leite.branco.rubi".
export const FREE_CHOICE_SIZES = [3, 5];
export function freeChoiceId(size, slugs) {
  return `leve${size}:${slugs.join(".")}`;
}
function parseFreeChoice(id) {
  const m = /^leve(3|5):([a-z0-9.-]+)$/.exec(String(id || ""));
  if (!m) return null;
  const size = Number(m[1]);
  const slugs = m[2].split(".");
  if (slugs.length !== size || slugs.some((s) => !FLAVOR_BY_SLUG[s])) return null;
  const counts = slugs.reduce((m, s) => m.set(s, (m.get(s) || 0) + 1), new Map());
  const names = [...counts].map(([s, n]) => (n > 1 ? `${n}× ` : "") + FLAVOR_BY_SLUG[s].title).join(", ");
  return makeBundle(id, `Leve ${size} · ${names}`, slugs, IMG + `kit-leve-${size}.webp`);
}

// Order bump offered on the checkout payment step (one per order): mais um pacote Rubi, pelo mesmo preço do site.
export const BUMP = { id: "bump-1", option: "Oferta", title: "+1 pacote Rubi", packs: 1, dose: "100 g", price: 35.89, oldPrice: 62.37, image: IMG + "rubi.webp" };

export function findKit(idOrOption) {
  if (idOrOption === BUMP.id) return BUMP;
  const all = [...KITS, ...BUNDLES];
  return all.find((k) => k.id === idOrOption || k.option.toLowerCase() === String(idOrOption || "").toLowerCase())
    || parseFreeChoice(idOrOption) || null;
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

export function summarize(items, { coupon = null, cep = null } = {}) {
  const lines = items
    .map((i) => ({ ...i, kit: findKit(i.id) }))
    .filter((l) => l.kit && l.qty > 0)
    .map((l) => (l.kit.id === BUMP.id ? { ...l, qty: 1 } : l));
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = round2(lines.reduce((s, l) => s + l.kit.price * l.qty, 0));
  const oldSubtotal = round2(lines.reduce((s, l) => s + l.kit.oldPrice * l.qty, 0));
  const rate = coupon && COUPONS[coupon] ? COUPONS[coupon] : 0;
  const discount = round2(subtotal * rate);
  const hasFreeKit = lines.some((l) => l.kit.bundle && l.kit.packs >= 3); // kits de 3+ pacotes: frete grátis
  const freeShipping = count > 0 && (hasFreeKit || subtotal >= FREE_SHIPPING_MIN);
  const remainingForFree = freeShipping ? 0 : round2(Math.max(0, FREE_SHIPPING_MIN - subtotal));
  const progress = freeShipping ? 1 : Math.min(1, subtotal / FREE_SHIPPING_MIN);
  let shipping = null; // null = not calculated yet
  if (count > 0 && freeShipping) shipping = 0;
  else if (count > 0 && isValidCep(cep)) shipping = FLAT_SHIPPING;
  const total = round2(Math.max(0, subtotal - discount + (shipping || 0)));
  const installment = round2(total / MAX_INSTALLMENTS);
  return { lines, count, subtotal, oldSubtotal, discount, freeShipping, remainingForFree, progress, shipping, total, installment };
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
export function buildOrder(items, { coupon = null, cep = null } = {}, origin = "") {
  const summary = summarize(items, { coupon, cep });
  const products = summary.lines.map(({ kit, qty }) => ({
    code: kit.id,
    name: `${PRODUCT_NAME} (${kit.title} · ${kit.dose})`,
    unit_price: toCents(kit.price),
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
