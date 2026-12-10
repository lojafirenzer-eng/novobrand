import { i as cart_core_exports } from "./cart-core-CDADGrDt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-BHDItRB3.js
var c = cart_core_exports;
var { KITS, BUNDLES, PACK_DISCOUNT, FLAVOR_SLUGS, FREE_CHOICE_SIZES, freeChoiceId, CATALOG_PRODUCTS, BUMP, MAX_INSTALLMENTS, COUPONS, PRODUCT_NAME, FREE_SHIPPING_MIN, DISPATCH_ORIGIN, SHIPPING_METHODS } = c;
var { findKit, findShippingMethod, addItem, setQty, normalizeCoupon, isValidCep, isValidCpf, isValidPhone, summarize, formatBRL } = c;
var thumb = (src) => src.startsWith("/images/") ? src.replace("/images/", "/images/thumbs/") : src;
var STORAGE_KEY = "ps-cart-v1";
var TRACKING_KEY = "ps-tracking-v1";
var VISITOR_KEY = "croca-recovery-vid-v1";
var PURCHASED_KEY = "croca-purchased-v1";
var PIX_TTL_MS = 36e5;
function loadCart() {
	try {
		const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
		const pix = s.pix && s.pix.pix && Date.now() - (s.pix.createdAt || 0) < PIX_TTL_MS ? s.pix : null;
		const recovery = s.recovery && typeof s.recovery.token === "string" && typeof s.recovery.code === "string" && typeof s.recovery.campaignId === "string" && typeof s.recovery.discountPct === "number" && typeof s.recovery.expiresAt === "number" && s.recovery.expiresAt > Date.now() ? s.recovery : null;
		return {
			items: Array.isArray(s.items) ? s.items : [],
			coupon: recovery ? null : s.coupon === "" ? "" : normalizeCoupon(s.coupon) || "PRIMEIRA15",
			cep: s.cep || "",
			pix,
			recovery
		};
	} catch {
		return {
			items: [],
			coupon: "PRIMEIRA15",
			cep: "",
			pix: null,
			recovery: null
		};
	}
}
function saveCart(state) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	} catch {}
}
function getRecoveryVisitorId() {
	try {
		const existing = localStorage.getItem(VISITOR_KEY);
		if (existing && existing.length >= 6) return existing;
		const generated = `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
		localStorage.setItem(VISITOR_KEY, generated);
		return generated;
	} catch {
		return `v_ephemeral_${Date.now().toString(36)}`;
	}
}
function markPurchaseCompletedLocally(orderCode) {
	try {
		localStorage.setItem(PURCHASED_KEY, JSON.stringify({
			at: Date.now(),
			orderCode: orderCode || null
		}));
	} catch {}
}
function readTracking() {
	try {
		const q = new URLSearchParams(location.search);
		const found = Object.fromEntries([
			"src",
			"utm_source",
			"utm_medium",
			"utm_campaign",
			"utm_content",
			"utm_term"
		].filter((k) => q.get(k)).map((k) => [k, (q.get(k) || "").slice(0, 200)]));
		if (Object.keys(found).length) sessionStorage.setItem(TRACKING_KEY, JSON.stringify(found));
		return JSON.parse(sessionStorage.getItem(TRACKING_KEY) || "{}");
	} catch {
		return {};
	}
}
//#endregion
export { summarize as C, setQty as S, loadCart as _, KITS as a, readTracking as b, SHIPPING_METHODS as c, findShippingMethod as d, formatBRL as f, isValidPhone as g, isValidCpf as h, FREE_SHIPPING_MIN as i, addItem as l, isValidCep as m, COUPONS as n, MAX_INSTALLMENTS as o, getRecoveryVisitorId as p, DISPATCH_ORIGIN as r, PRODUCT_NAME as s, BUMP as t, findKit as u, markPurchaseCompletedLocally as v, thumb as w, saveCart as x, normalizeCoupon as y };
