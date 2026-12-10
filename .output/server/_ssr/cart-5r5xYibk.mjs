import { i as cart_core_exports } from "./cart-core-DaGw_MhM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-5r5xYibk.js
var COMPANY_INFO = {
	brandName: "Crocá",
	legalName: "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA",
	cnpj: "48.277.183/0001-13",
	cnpjFormatted: "CNPJ: 48.277.183/0001-13",
	salesPhone: "(11) 91578-7024",
	salesPhoneHref: "tel:+5511915787024",
	landlinePhone: "(11) 3271-5444",
	landlinePhoneHref: "tel:+551132715444",
	supportEmail: "vendas@ibericacomercio.com",
	adminEmail: "admin@ibericacomercio.com",
	privacyEmail: "admin@ibericacomercio.com",
	dpoLabel: "Encarregado pelo Tratamento de Dados (DPO)",
	distributionLabel: "Centro de distribuição",
	districtLabel: "Zona Cerealista – São Paulo Capital",
	streetAddress: "R. Visconde de Parnaíba, 79 – Brás, São Paulo – SP, 03045-000",
	physicalStoreNote: "Não temos loja física",
	address: "R. Visconde de Parnaíba, 79 – Brás, São Paulo – SP, 03045-000",
	supportHours: "Segunda a sexta-feira, das 9h às 18h (exceto feriados)",
	paymentBrands: [
		"Visa",
		"Mastercard",
		"Elo",
		"American Express",
		"Hipercard"
	],
	shippingRuleShort: "Correios Grátis para todo o Brasil",
	shippingRuleFull: "Correios Grátis (Envio Econômico, 11 a 14 dias úteis) para todo o Brasil em qualquer pedido, com opções pagas de Correios SEDEX e Correios Expresso no checkout.",
	dispatchRule: "Despacho de São Paulo – SP em até 24 horas úteis após a confirmação do pagamento."
};
var BRAND_TRANSPARENCY_PILLARS = [
	{
		num: "01",
		tag: "Processo real",
		title: "Morango inteiro liofilizado e coberto com chocolate",
		description: "A liofilização remove a água da fruta em baixa pressão, sem cozinhar, preservando formato, cor e sabor antes do banho de chocolate nos 7 sabores."
	},
	{
		num: "02",
		tag: "Rotulagem clara",
		title: "Informações completas no rótulo de cada pacote",
		description: "Cada embalagem stand-up selada de 250 g informa peso líquido, lista de ingredientes, tabela nutricional, avisos de alergênicos, validade e conservação."
	},
	{
		num: "03",
		tag: "Compra segura",
		title: "Envio rastreável e direito de arrependimento garantido",
		description: "Despacho do nosso centro de distribuição em São Paulo – SP em até 24 h úteis com código de rastreio, Correios Grátis para todo o Brasil e devolução garantida em até 7 dias corridos (art. 49 do CDC)."
	}
];
var c = cart_core_exports;
var { KITS, BUNDLES, PACK_DISCOUNT, FLAVOR_SLUGS, FREE_CHOICE_SIZES, freeChoiceId, CATALOG_PRODUCTS, BUMP, MAX_INSTALLMENTS, COUPONS, PRODUCT_NAME, FREE_SHIPPING_MIN, DISPATCH_ORIGIN, SHIPPING_METHODS } = c;
var { findKit, isSellableKit, findShippingMethod, addItem, setQty, normalizeCoupon, isValidCep, isValidCpf, isValidPhone, summarize, formatBRL } = c;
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
			items: (Array.isArray(s.items) ? s.items : []).filter((item) => item && typeof item.id === "string" && isSellableKit(item.id)),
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
export { setQty as C, saveCart as S, thumb as T, isValidPhone as _, DISPATCH_ORIGIN as a, normalizeCoupon as b, PRODUCT_NAME as c, findKit as d, findShippingMethod as f, isValidCpf as g, isValidCep as h, COUPONS as i, SHIPPING_METHODS as l, getRecoveryVisitorId as m, BUMP as n, KITS as o, formatBRL as p, COMPANY_INFO as r, MAX_INSTALLMENTS as s, BRAND_TRANSPARENCY_PILLARS as t, addItem as u, loadCart as v, summarize as w, readTracking as x, markPurchaseCompletedLocally as y };
