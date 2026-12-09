import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, S as setQty, _ as loadCart, c as SHIPPING_METHODS, f as formatBRL, i as FREE_SHIPPING_MIN, l as addItem, m as isValidCep, o as MAX_INSTALLMENTS, r as DISPATCH_ORIGIN, x as saveCart } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as STORE_REVIEWS_SUMMARY, r as STORE_REVIEWS } from "./catalog-Dk2xhBSZ.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ensureStoreCartAssets, t as ProductImage } from "./StoreChrome-CdcPArHm.mjs";
import { f as getFlavorKit, n as FLAVOR_PROFILES, p as getFlavorProfile } from "./quizz-DRfMBv7o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/novidas-d1uYUqWs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var NOVIDAS_Q1_OPTIONS = [
	{
		value: "leite",
		title: "Chocolate ao Leite Clássico",
		subtitle: "Cremoso, equilibrado e impossível comer um só.",
		image: "/croca/embalagens/leite.webp?v=3",
		swatch: "#7A4A2E"
	},
	{
		value: "branco",
		title: "Chocolate Branco Aveludado",
		subtitle: "Doce na medida certa com o contraste azedinho do morango.",
		image: "/croca/embalagens/branco.webp?v=3",
		swatch: "#E9D9BC"
	},
	{
		value: "intenso",
		title: "Chocolate Intenso / Meio Amargo",
		subtitle: "Sofisticado, marcante e menos doce.",
		image: "/croca/embalagens/70-cacau.webp?v=3",
		swatch: "#4A2A1F"
	},
	{
		value: "diferentes",
		title: "Gosto de Sabores Diferentes / Surpreendentes",
		subtitle: "Quero experimentar combinações exclusivas.",
		image: "/croca/embalagens/rubi.webp?v=3",
		swatch: "#D45F75"
	}
];
var NOVIDAS_Q2_OPTIONS = [
	{
		value: "crocancia",
		title: "Explosão de Crocância",
		subtitle: "Sentir o morango inteiro desmanchar crocante na boca.",
		image: "/croca/embalagens/pov-corte.webp"
	},
	{
		value: "contraste",
		title: "Contraste Doce + Azedinho Natural",
		subtitle: "O frescor da fruta de verdade quebrando o doce do chocolate.",
		image: "/croca/embalagens/detalhe.webp"
	},
	{
		value: "cremosidade",
		title: "Cremosidade Máxima",
		subtitle: "Camada generosa de chocolate derretendo primeiro.",
		image: "/croca/embalagens/pov-sabores.webp"
	}
];
var NOVIDAS_Q3_OPTIONS = [
	{
		value: "ritual",
		title: "Meu ritual diário",
		subtitle: "Depois do almoço, com café ou no meio da tarde."
	},
	{
		value: "serie",
		title: "Maratonar série / Filme à noite",
		subtitle: "Aquele pacote que você abre e não consegue parar."
	},
	{
		value: "presentear",
		title: "Presentear alguém especial",
		subtitle: "Quero surpreender com algo diferente e memorável."
	},
	{
		value: "compartilhar",
		title: "Compartilhar com família ou amigos",
		subtitle: "Para colocar na mesa e todo mundo elogiar."
	}
];
var NOVIDAS_Q4_OPTIONS = [{
	value: "mix-3",
	title: "Quero montar meu Mix Completo (3 sabores)",
	subtitle: "Mais vantajoso · Desbloqueia Frete Grátis acima de R$ 97",
	highlight: "Mais escolhido"
}, {
	value: "single-1",
	title: "Quero começar com 1 sabor certeiro (250g)",
	subtitle: "Ideal para experimentar meu perfil."
}];
var NOVIDAS_ANALYSIS_STEPS = [
	"Analisando suas preferências de cacau e contraste...",
	"Selecionando entre os 7 sabores artesanais da Crocá...",
	"Verificando disponibilidade de envio e condição de Frete Grátis..."
];
var NOVIDAS_LYOPHILIZATION_PILLARS = [
	{
		step: "01",
		title: "Morango selecionado",
		description: "Morangos inteiros escolhidos no ponto certo e congelados rapidamente para preservar estrutura e aroma.",
		videoSrc: "/croca/video/processo-liofilizacao.mp4",
		poster: "/croca/video/processo-liofilizacao-poster.webp"
	},
	{
		step: "02",
		title: "Desidratado a frio (liofilização)",
		description: "A água sai em baixa pressão sem cozinhar, mantendo 100% do sabor natural e criando a crocância aerada.",
		videoSrc: "/croca/video/processo-drageado.mp4",
		poster: "/croca/video/processo-drageado-poster.webp"
	},
	{
		step: "03",
		title: "Banhado no chocolate e selado",
		description: "Cada morango recebe camadas cremosas de chocolate e vai para o pacote de 250 g com validade de 24 meses.",
		videoSrc: "/croca/video/processo-pacote.mp4",
		poster: "/croca/video/processo-pacote-poster.webp"
	}
];
function computeNovidasResult(answers) {
	const chocolate = answers.chocolate ?? "leite";
	const sensation = answers.sensation ?? "crocancia";
	const moment = answers.moment ?? "ritual";
	let primaryId = "croca-leite";
	let compIds = ["croca-rubi", "croca-limao"];
	let compatibilityPct = 98;
	if (chocolate === "leite") {
		primaryId = "croca-leite";
		compIds = sensation === "contraste" ? ["croca-rubi", "croca-limao"] : sensation === "cremosidade" ? ["croca-branco", "croca-rubi"] : ["croca-70", "croca-rubi"];
		compatibilityPct = 98;
	} else if (chocolate === "branco") {
		primaryId = sensation === "crocancia" && moment === "ritual" ? "croca-zero-branco" : "croca-branco";
		compIds = primaryId === "croca-zero-branco" ? ["croca-branco", "croca-rubi"] : ["croca-rubi", "croca-leite"];
		compatibilityPct = 98;
	} else if (chocolate === "intenso") {
		primaryId = sensation === "crocancia" && moment === "ritual" ? "croca-zero-preto" : "croca-70";
		compIds = primaryId === "croca-zero-preto" ? ["croca-70", "croca-zero-branco"] : ["croca-zero-preto", "croca-leite"];
		compatibilityPct = 99;
	} else {
		primaryId = sensation === "contraste" ? "croca-limao" : "croca-rubi";
		compIds = primaryId === "croca-limao" ? ["croca-rubi", "croca-branco"] : ["croca-limao", "croca-leite"];
		compatibilityPct = 98;
	}
	const sensationPhrase = sensation === "crocancia" ? "destaca o estalo leve do morango inteiro liofilizado logo na primeira mordida" : sensation === "contraste" ? "equilibra o azedinho natural da fruta com a cobertura sem nunca ficar enjoativo" : "entrega uma casquinha generosa que derrete devagar antes de revelar o morango crocante";
	const momentPhrase = moment === "ritual" ? "Perfeito para o seu ritual diário com café ou depois do almoço — fica no armário por até 24 meses." : moment === "serie" ? "Ideal para abrir no sofá durante o filme ou série: o pacote de 250 g rende bastante e não derrete na mão." : moment === "presentear" ? "A embalagem stand-up de 250 g chega selada e impecável, criando um presente diferente e memorável." : "Ótimo para colocar na mesa e dividir com família ou amigos — os 3 sabores agradam todos os paladares.";
	const primary = getFlavorProfile(primaryId);
	const c1 = getFlavorProfile(compIds[0]);
	const c2 = getFlavorProfile(compIds[1]);
	const chocolatePhrase = chocolate === "leite" ? "quem ama chocolate ao leite clássico" : chocolate === "branco" ? "quem adora a cremosidade do chocolate branco" : chocolate === "intenso" ? "quem prefere notas intensas e menos doces" : "quem gosta de descobrir combinações surpreendentes";
	return {
		primary,
		complementary: [c1, c2],
		mixIds: [
			primary.kitId,
			c1.kitId,
			c2.kitId
		],
		compatibilityPct,
		personalizedExplanation: `Criado sob medida para ${chocolatePhrase}, o ${primary.name} ${sensationPhrase}.`,
		momentNote: momentPhrase
	};
}
var _jsxFileName = "/app/applet/src/routes/novidas.tsx?tsr-split=component";
function playSoftStepTone(freq = 540) {
	if (typeof window === "undefined") return;
	try {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return;
		const ctx = new AudioCtx();
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(freq, ctx.currentTime);
		gain.gain.setValueAtTime(.03, ctx.currentTime);
		gain.gain.exponentialRampToValueAtTime(1e-4, ctx.currentTime + .14);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start();
		osc.stop(ctx.currentTime + .15);
		setTimeout(() => {
			ctx.close().catch(() => {});
		}, 250);
	} catch {}
}
function formatCepMask(raw) {
	const digits = raw.replace(/\D/g, "").slice(0, 8);
	if (digits.length <= 5) return digits;
	return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
function FiveStars({ className = "size-3.5" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "inline-flex items-center gap-0.5 text-[#C21A35]",
		"aria-hidden": "true",
		"data-tsd-source": "/src/routes/novidas.tsx:98:5",
		children: Array.from({ length: 5 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			className,
			viewBox: "0 0 20 20",
			fill: "currentColor",
			"data-tsd-source": "/src/routes/novidas.tsx:100:9",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.176 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z",
				"data-tsd-source": "/src/routes/novidas.tsx:101:11"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 11
			}, this)
		}, idx, false, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 24
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 44,
		columnNumber: 10
	}, this);
}
function ConsultantHeader({ prompt }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-2xl",
		"data-tsd-source": "/src/routes/novidas.tsx:110:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-3",
			"data-tsd-source": "/src/routes/novidas.tsx:111:7",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2 shadow-xs",
				"data-tsd-source": "/src/routes/novidas.tsx:112:9",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: "/croca/symbol.svg",
					alt: "",
					width: "28",
					height: "28",
					className: "size-full object-contain",
					"data-tsd-source": "/src/routes/novidas.tsx:113:11"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 60,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 59,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "text-left",
				"data-tsd-source": "/src/routes/novidas.tsx:115:9",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm font-extrabold text-[#3A1D18]",
					"data-tsd-source": "/src/routes/novidas.tsx:116:11",
					children: "Consultor Crocá"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 63,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-xs font-medium text-[#1E7A4C]",
					"data-tsd-source": "/src/routes/novidas.tsx:117:11",
					children: "Online · Consultoria de sabor"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 64,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 62,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 58,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
			className: "mt-4 text-left text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-3xl",
			style: { textWrap: "balance" },
			"data-tsd-source": "/src/routes/novidas.tsx:121:7",
			children: prompt
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 68,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 57,
		columnNumber: 10
	}, this);
}
function NovidasFunnelPage() {
	const navigate = useNavigate();
	const heroVideoRef = (0, import_react.useRef)(null);
	const processVideoRef = (0, import_react.useRef)(null);
	const [step, setStep] = (0, import_react.useState)(0);
	const [heroMuted, setHeroMuted] = (0, import_react.useState)(true);
	const [soundFx, setSoundFx] = (0, import_react.useState)(true);
	const [answers, setAnswers] = (0, import_react.useState)({
		chocolate: null,
		sensation: null,
		moment: null,
		packIntent: null
	});
	const [analysisDoneCount, setAnalysisDoneCount] = (0, import_react.useState)(0);
	const [mixSlots, setMixSlots] = (0, import_react.useState)([
		"croca-leite",
		"croca-rubi",
		"croca-limao"
	]);
	const [editingSlotIdx, setEditingSlotIdx] = (0, import_react.useState)(null);
	const [activePillarIdx, setActivePillarIdx] = (0, import_react.useState)(0);
	const [processMuted, setProcessMuted] = (0, import_react.useState)(true);
	const [drawerOpen, setDrawerOpen] = (0, import_react.useState)(false);
	const [drawerItems, setDrawerItems] = (0, import_react.useState)([]);
	const [cep, setCep] = (0, import_react.useState)("");
	const [cepInfo, setCepInfo] = (0, import_react.useState)({ status: "idle" });
	const [shippingMethod, setShippingMethod] = (0, import_react.useState)("correios-gratis");
	const [storeCartCount, setStoreCartCount] = (0, import_react.useState)(0);
	const result = (0, import_react.useMemo)(() => computeNovidasResult(answers), [answers]);
	(0, import_react.useEffect)(() => {
		setMixSlots(result.mixIds);
	}, [result.mixIds]);
	(0, import_react.useEffect)(() => {
		ensureStoreCartAssets();
		const saved = loadCart();
		setStoreCartCount(summarize(saved.items).count);
		if (saved.cep && isValidCep(saved.cep)) setCep(formatCepMask(saved.cep));
		const onCartUpdate = () => {
			setStoreCartCount(summarize(loadCart().items).count);
		};
		window.addEventListener("croca:cart-updated", onCartUpdate);
		return () => window.removeEventListener("croca:cart-updated", onCartUpdate);
	}, []);
	(0, import_react.useEffect)(() => {
		if (step !== 5) return;
		if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setAnalysisDoneCount(3);
			const doneTimer = setTimeout(() => setStep(6), 250);
			return () => clearTimeout(doneTimer);
		}
		setAnalysisDoneCount(0);
		const t1 = setTimeout(() => setAnalysisDoneCount(1), 500);
		const t2 = setTimeout(() => setAnalysisDoneCount(2), 1100);
		const t3 = setTimeout(() => setAnalysisDoneCount(3), 1600);
		const tEnd = setTimeout(() => {
			if (soundFx) playSoftStepTone(660);
			setStep(6);
			window.scrollTo({
				top: 0,
				behavior: "smooth"
			});
		}, 1850);
		return () => {
			clearTimeout(t1);
			clearTimeout(t2);
			clearTimeout(t3);
			clearTimeout(tEnd);
		};
	}, [step, soundFx]);
	(0, import_react.useEffect)(() => {
		const clean = cep.replace(/\D/g, "");
		if (!isValidCep(clean)) {
			setCepInfo({ status: "idle" });
			return;
		}
		let cancelled = false;
		setCepInfo({ status: "loading" });
		fetch(`https://viacep.com.br/ws/${clean}/json/`).then((r) => r.json()).then((data) => {
			if (cancelled) return;
			if (!data || data.erro) {
				setCepInfo({ status: "error" });
				return;
			}
			setCepInfo({
				status: "ok",
				city: data.localidade || "",
				uf: data.uf || ""
			});
		}).catch(() => {
			if (!cancelled) setCepInfo({ status: "ok" });
		});
		return () => {
			cancelled = true;
		};
	}, [cep]);
	(0, import_react.useEffect)(() => {
		const vid = processVideoRef.current;
		if (!vid) return;
		vid.muted = processMuted;
		const p = vid.play();
		if (p) p.catch(() => {});
	}, [
		activePillarIdx,
		processMuted,
		step
	]);
	(0, import_react.useEffect)(() => {
		if (!drawerOpen) return;
		const onKey = (e) => {
			if (e.key === "Escape") setDrawerOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [drawerOpen]);
	const advanceStep = (0, import_react.useCallback)((next, toneFreq = 520) => {
		if (soundFx) playSoftStepTone(toneFreq);
		setStep(next);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, [soundFx]);
	const handleBack = () => {
		if (step === 0) {
			window.location.href = "/";
			return;
		}
		if (step === 6 || step === 5) {
			setStep(4);
			return;
		}
		setStep((prev) => Math.max(0, prev - 1));
	};
	const pickQ1 = (value) => {
		setAnswers((prev) => ({
			...prev,
			chocolate: value
		}));
		setTimeout(() => advanceStep(2, 520), 170);
	};
	const pickQ2 = (value) => {
		setAnswers((prev) => ({
			...prev,
			sensation: value
		}));
		setTimeout(() => advanceStep(3, 560), 170);
	};
	const pickQ3 = (value) => {
		setAnswers((prev) => ({
			...prev,
			moment: value
		}));
		setTimeout(() => advanceStep(4, 600), 170);
	};
	const pickQ4 = (value) => {
		setAnswers((prev) => ({
			...prev,
			packIntent: value
		}));
		setTimeout(() => advanceStep(5, 640), 170);
	};
	const primaryKit = getFlavorKit(result.primary.kitId);
	const singlePix = (0, import_react.useMemo)(() => summarize([{
		id: result.primary.kitId,
		qty: 1
	}], { coupon: "PRIMEIRA15" }), [result.primary.kitId]);
	const singleCard = (0, import_react.useMemo)(() => summarize([{
		id: result.primary.kitId,
		qty: 1
	}], {
		coupon: null,
		method: "card"
	}), [result.primary.kitId]);
	const mixCartItems = (0, import_react.useMemo)(() => {
		let items = [];
		for (const id of mixSlots) items = addItem(items, id, 1);
		return items;
	}, [mixSlots]);
	const mixSummary = (0, import_react.useMemo)(() => summarize(mixCartItems, { coupon: "PRIMEIRA15" }), [mixCartItems]);
	const mixCardSummary = (0, import_react.useMemo)(() => summarize(mixCartItems, {
		coupon: null,
		method: "card"
	}), [mixCartItems]);
	const drawerPixSummary = (0, import_react.useMemo)(() => summarize(drawerItems, {
		coupon: "PRIMEIRA15",
		cep: isValidCep(cep) ? cep : null,
		shippingMethod: isValidCep(cep) ? shippingMethod : null
	}), [
		drawerItems,
		cep,
		shippingMethod
	]);
	const drawerCardSummary = (0, import_react.useMemo)(() => summarize(drawerItems, {
		coupon: null,
		method: "card",
		cep: isValidCep(cep) ? cep : null,
		shippingMethod: isValidCep(cep) ? shippingMethod : null
	}), [
		drawerItems,
		cep,
		shippingMethod
	]);
	const syncItemsToStore = (items) => {
		const existing = loadCart();
		const cleanCep = cep.replace(/\D/g, "");
		const nextCart = {
			...existing,
			items,
			coupon: existing.recovery ? null : "PRIMEIRA15",
			cep: isValidCep(cleanCep) ? cleanCep : existing.cep,
			pix: null
		};
		saveCart(nextCart);
		try {
			sessionStorage.setItem("ps-checkout-shipping-v1", shippingMethod);
		} catch {}
		const count = summarize(nextCart.items).count;
		setStoreCartCount(count);
		window.dispatchEvent(new CustomEvent("croca:cart-updated", { detail: { count } }));
		window.__crocaCart?.sync?.();
	};
	const openHumanizedDrawerWith = (items) => {
		if (soundFx) playSoftStepTone(680);
		setDrawerItems(items);
		syncItemsToStore(items);
		setDrawerOpen(true);
	};
	const handleDrawerSetQty = (id, nextQty) => {
		setDrawerItems((prev) => {
			const updated = setQty(prev, id, nextQty);
			syncItemsToStore(updated);
			return updated;
		});
	};
	const handleDrawerAddFlavor = (id) => {
		setDrawerItems((prev) => {
			const updated = addItem(prev, id, 1);
			syncItemsToStore(updated);
			return updated;
		});
	};
	const handleGoCheckout = () => {
		if (drawerItems.length === 0) return;
		syncItemsToStore(drawerItems);
		setDrawerOpen(false);
		navigate({ to: "/checkout" });
	};
	const toggleHeroSound = () => {
		const vid = heroVideoRef.current;
		if (!vid) return;
		const nextMuted = !heroMuted;
		vid.muted = nextMuted;
		if (!nextMuted) {
			vid.currentTime = 0;
			const p = vid.play();
			if (p) p.catch(() => {});
		}
		setHeroMuted(nextMuted);
	};
	const progressPct = step === 0 ? 8 : step === 1 ? 24 : step === 2 ? 44 : step === 3 ? 64 : step === 4 ? 82 : step === 5 ? 94 : 100;
	const activePillar = NOVIDAS_LYOPHILIZATION_PILLARS[activePillarIdx] ?? NOVIDAS_LYOPHILIZATION_PILLARS[0];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen flex-col bg-[#FFF8F1] text-[#2A1512]",
		"data-tsd-source": "/src/routes/novidas.tsx:437:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
				className: "sticky top-0 z-40 border-b border-[#EFDFD6] bg-[#FFF8F1]/95 backdrop-blur-md",
				"data-tsd-source": "/src/routes/novidas.tsx:439:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "h-1 w-full bg-[#F3E6DE]",
					role: "progressbar",
					"aria-valuenow": progressPct,
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					"aria-label": "Progresso da consultoria de sabor",
					"data-tsd-source": "/src/routes/novidas.tsx:440:9",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-full bg-[#C21A35] transition-all duration-300 ease-out",
						style: { width: `${progressPct}%` },
						"data-tsd-source": "/src/routes/novidas.tsx:441:11"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 373,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 372,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto flex h-15 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6",
					"data-tsd-source": "/src/routes/novidas.tsx:447:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							onClick: handleBack,
							className: "inline-flex h-10 items-center gap-1.5 text-xs font-bold text-[#6E5650] transition-colors hover:text-[#3A1D18] sm:text-sm whitespace-nowrap shrink-0",
							"data-tsd-source": "/src/routes/novidas.tsx:448:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
								width: "16",
								height: "16",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								"aria-hidden": "true",
								"data-tsd-source": "/src/routes/novidas.tsx:453:13",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									d: "M15 18l-6-6 6-6",
									"data-tsd-source": "/src/routes/novidas.tsx:454:15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 381,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 380,
								columnNumber: 13
							}, this), step === 0 ? "Loja" : "Voltar"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 379,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							className: "shrink-0",
							"aria-label": "Crocá — página inicial",
							"data-tsd-source": "/src/routes/novidas.tsx:459:11",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: "/croca/logo.svg",
								alt: "Crocá",
								width: "112",
								height: "32",
								className: "h-7 w-auto sm:h-8",
								"data-tsd-source": "/src/routes/novidas.tsx:460:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 387,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 386,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-2 shrink-0",
							"data-tsd-source": "/src/routes/novidas.tsx:463:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => setSoundFx((s) => !s),
								"aria-label": soundFx ? "Desativar feedback sonoro" : "Ativar feedback sonoro",
								"aria-pressed": soundFx,
								className: "hidden h-9 items-center gap-1.5 rounded-full border border-[#EFDFD6] bg-white px-3 text-[11px] font-semibold text-[#6E5650] transition-colors hover:border-[#C21A35] hover:text-[#3A1D18] sm:inline-flex",
								"data-tsd-source": "/src/routes/novidas.tsx:464:13",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"data-tsd-source": "/src/routes/novidas.tsx:471:15",
									children: soundFx ? "Som ativo" : "Sem som"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 392,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 391,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => {
									const current = loadCart().items;
									setDrawerItems(current.length ? current : drawerItems);
									setDrawerOpen(true);
								},
								"aria-label": `Abrir sacola (${storeCartCount} itens)`,
								className: "relative inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0]",
								"data-tsd-source": "/src/routes/novidas.tsx:474:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									width: "22",
									height: "22",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									"data-tsd-source": "/src/routes/novidas.tsx:484:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
											d: "M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20 8H7",
											"data-tsd-source": "/src/routes/novidas.tsx:485:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 401,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
											cx: "9.5",
											cy: "19.5",
											r: "1.3",
											"data-tsd-source": "/src/routes/novidas.tsx:486:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 402,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
											cx: "17",
											cy: "19.5",
											r: "1.3",
											"data-tsd-source": "/src/routes/novidas.tsx:487:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 403,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 400,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C21A35] px-1 text-[10px] font-bold tabular-nums text-white",
									"data-tsd-source": "/src/routes/novidas.tsx:489:15",
									children: storeCartCount
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 405,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 395,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 390,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 378,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 371,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "flex-1",
				"data-tsd-source": "/src/routes/novidas.tsx:497:7",
				children: [
					step === 0 && /* @__PURE__ */ (void 0)("section", {
						className: "relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden bg-[#1D0B08]",
						"aria-labelledby": "novidas-hero-title",
						"data-tsd-source": "/src/routes/novidas.tsx:502:11",
						children: [
							/* @__PURE__ */ (void 0)("video", {
								ref: heroVideoRef,
								src: "/croca/video/estalo.mp4?v=2",
								poster: "/croca/video/estalo-poster.webp?v=2",
								autoPlay: true,
								muted: heroMuted,
								playsInline: true,
								loop: true,
								preload: "auto",
								"aria-label": "Vídeo macro do morango Crocá sendo partido ao meio, mostrando a casca de chocolate e o interior liofilizado crocante",
								className: "absolute inset-0 size-full object-cover",
								"data-tsd-source": "/src/routes/novidas.tsx:507:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 419,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "absolute inset-0 bg-gradient-to-r from-[#190906]/92 via-[#190906]/72 to-[#190906]/45",
								"aria-hidden": "true",
								"data-tsd-source": "/src/routes/novidas.tsx:520:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 421,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "absolute inset-0 bg-gradient-to-t from-[#190906]/85 via-transparent to-[#190906]/35",
								"aria-hidden": "true",
								"data-tsd-source": "/src/routes/novidas.tsx:524:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 422,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "relative z-10 mx-auto grid w-full max-w-[1160px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20",
								"data-tsd-source": "/src/routes/novidas.tsx:529:13",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "max-w-2xl text-[#FFF8F1]",
									"data-tsd-source": "/src/routes/novidas.tsx:530:15",
									children: [
										/* @__PURE__ */ (void 0)("p", {
											className: "text-xs font-bold tracking-[0.12em] text-[#F4A6B1] sm:text-[13px]",
											"data-tsd-source": "/src/routes/novidas.tsx:531:17",
											children: "Consultoria de sabor Crocá · 30 segundos"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 426,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("h1", {
											id: "novidas-hero-title",
											className: "mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white",
											style: { textWrap: "balance" },
											"data-tsd-source": "/src/routes/novidas.tsx:535:17",
											children: [
												"Você ainda não experimentou um",
												" ",
												/* @__PURE__ */ (void 0)("em", {
													className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
													"data-tsd-source": "/src/routes/novidas.tsx:541:19",
													children: "morango assim"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 434,
													columnNumber: 19
												}, this),
												"."
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 430,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("p", {
											className: "mt-5 max-w-xl text-base leading-relaxed text-[#FFF8F1]/90 sm:text-lg",
											"data-tsd-source": "/src/routes/novidas.tsx:547:17",
											children: "A crocância real do morango liofilizado inteiro envolto em chocolate de verdade. Responda 4 perguntas rápidas e descubra qual dos nossos 7 sabores foi feito para o seu paladar."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 440,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center",
											"data-tsd-source": "/src/routes/novidas.tsx:551:17",
											children: [/* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: () => advanceStep(1, 500),
												className: "inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_14px_34px_rgb(194_26_53_/_0.42)] transition-all duration-150 hover:scale-[1.01] hover:bg-[#D82240] active:scale-[0.99] whitespace-nowrap shrink-0",
												"data-tsd-source": "/src/routes/novidas.tsx:552:19",
												children: ["Descobrir meu Crocá ideal", /* @__PURE__ */ (void 0)("svg", {
													width: "18",
													height: "18",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2.4",
													strokeLinecap: "round",
													strokeLinejoin: "round",
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/novidas.tsx:558:21",
													children: /* @__PURE__ */ (void 0)("path", {
														d: "M5 12h14M13 5l7 7-7 7",
														"data-tsd-source": "/src/routes/novidas.tsx:559:23"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 448,
														columnNumber: 23
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 447,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 445,
												columnNumber: 19
											}, this), /* @__PURE__ */ (void 0)("a", {
												href: "/#comprar",
												className: "inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-[#FFF8F1] backdrop-blur-xs transition-colors hover:bg-white/20 whitespace-nowrap shrink-0",
												"data-tsd-source": "/src/routes/novidas.tsx:563:19",
												children: "Já sei meu sabor · comprar direto"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 452,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 444,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#FFF8F1]/85 sm:text-sm",
											"data-tsd-source": "/src/routes/novidas.tsx:572:17",
											children: [
												/* @__PURE__ */ (void 0)(FiveStars, {
													className: "size-4",
													"data-tsd-source": "/src/routes/novidas.tsx:573:19"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 459,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("strong", {
													className: "font-extrabold text-white tabular-nums",
													"data-tsd-source": "/src/routes/novidas.tsx:574:19",
													children: [STORE_REVIEWS_SUMMARY.rating, " / 5"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 460,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/novidas.tsx:575:19",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 461,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/novidas.tsx:576:19",
													children: STORE_REVIEWS_SUMMARY.ordersCount
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 462,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/novidas.tsx:577:19",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 463,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/novidas.tsx:578:19",
													children: STORE_REVIEWS_SUMMARY.repeatRate
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 464,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 458,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 425,
									columnNumber: 15
								}, this), /* @__PURE__ */ (void 0)("div", {
									className: "flex flex-col items-start gap-4 lg:items-end",
									"data-tsd-source": "/src/routes/novidas.tsx:583:15",
									children: [/* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: toggleHeroSound,
										"aria-pressed": !heroMuted,
										className: "inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#190906]/70 px-5 text-xs font-bold text-[#FFF8F1] backdrop-blur-md transition-colors hover:bg-[#190906]/90",
										"data-tsd-source": "/src/routes/novidas.tsx:584:17",
										children: [/* @__PURE__ */ (void 0)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/novidas.tsx:590:19",
											children: heroMuted ? /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("path", {
												d: "M11 5L6 9H2v6h4l5 4V5z",
												"data-tsd-source": "/src/routes/novidas.tsx:593:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 473,
												columnNumber: 25
											}, this), /* @__PURE__ */ (void 0)("path", {
												d: "M23 9l-6 6M17 9l6 6",
												"data-tsd-source": "/src/routes/novidas.tsx:594:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 474,
												columnNumber: 25
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 472,
												columnNumber: 34
											}, this) : /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("path", {
												d: "M11 5L6 9H2v6h4l5 4V5z",
												"data-tsd-source": "/src/routes/novidas.tsx:598:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 476,
												columnNumber: 25
											}, this), /* @__PURE__ */ (void 0)("path", {
												d: "M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14",
												"data-tsd-source": "/src/routes/novidas.tsx:599:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 477,
												columnNumber: 25
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 475,
												columnNumber: 29
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 471,
											columnNumber: 19
										}, this), heroMuted ? "Ouvir o estalo real" : "Som do estalo ligado"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 470,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "w-full max-w-sm rounded-3xl border border-white/15 bg-[#190906]/70 p-4 text-[#FFF8F1] backdrop-blur-md",
										"data-tsd-source": "/src/routes/novidas.tsx:606:17",
										children: /* @__PURE__ */ (void 0)("div", {
											className: "flex items-center gap-3.5",
											"data-tsd-source": "/src/routes/novidas.tsx:607:19",
											children: [/* @__PURE__ */ (void 0)("div", {
												className: "size-16 shrink-0 overflow-hidden rounded-2xl bg-white p-1.5",
												"data-tsd-source": "/src/routes/novidas.tsx:608:21",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: "/croca/embalagens/linha-completa.webp?v=3",
													alt: "Os 7 sabores Crocá",
													fallbackTitle: "7 sabores Crocá",
													width: 160,
													height: 160,
													className: "size-full object-contain",
													"data-tsd-source": "/src/routes/novidas.tsx:609:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 486,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 485,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("div", {
												"data-tsd-source": "/src/routes/novidas.tsx:618:21",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold text-[#F4A6B1]",
													"data-tsd-source": "/src/routes/novidas.tsx:619:23",
													children: "7 sabores · 250 g"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 489,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: "mt-0.5 text-sm font-extrabold leading-snug text-white",
													"data-tsd-source": "/src/routes/novidas.tsx:620:23",
													children: "Do Ao Leite ao Rubi, Limão Siciliano e Zero Açúcar."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 490,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 488,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 484,
											columnNumber: 19
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 483,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 469,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 424,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 417,
						columnNumber: 24
					}, this),
					step === 1 && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						"data-tsd-source": "/src/routes/novidas.tsx:635:11",
						children: [
							/* @__PURE__ */ (void 0)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								"data-tsd-source": "/src/routes/novidas.tsx:636:13",
								children: "Pergunta 1 de 4 · Base de chocolate"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 504,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)(ConsultantHeader, {
								prompt: "Vamos encontrar sua combinação perfeita! Primeiro: qual chocolate faz seus olhos brilharem?",
								"data-tsd-source": "/src/routes/novidas.tsx:639:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 507,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2",
								role: "radiogroup",
								"aria-label": "Base de chocolate favorita",
								"data-tsd-source": "/src/routes/novidas.tsx:641:13",
								children: NOVIDAS_Q1_OPTIONS.map((opt) => {
									const active = answers.chocolate === opt.value;
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ1(opt.value),
										className: `group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${active ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										"data-tsd-source": "/src/routes/novidas.tsx:645:19",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "aspect-[16/10] w-full overflow-hidden bg-[#FFF8F1] p-4",
											"data-tsd-source": "/src/routes/novidas.tsx:657:21",
											children: /* @__PURE__ */ (void 0)(ProductImage, {
												src: opt.image,
												alt: opt.title,
												fallbackTitle: opt.title,
												width: 420,
												height: 280,
												className: "size-full object-contain transition-transform duration-200 group-hover:scale-[1.04]",
												"data-tsd-source": "/src/routes/novidas.tsx:658:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 514,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 513,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)("div", {
											className: "flex flex-1 flex-col p-4 sm:p-5",
											"data-tsd-source": "/src/routes/novidas.tsx:667:21",
											children: [/* @__PURE__ */ (void 0)("div", {
												className: "flex items-center gap-2",
												"data-tsd-source": "/src/routes/novidas.tsx:668:23",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "inline-block size-3 shrink-0 rounded-full border border-black/15",
													style: { backgroundColor: opt.swatch },
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/novidas.tsx:669:25"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 518,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "text-base font-extrabold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/novidas.tsx:674:25",
													children: opt.title
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 521,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 517,
												columnNumber: 23
											}, this), /* @__PURE__ */ (void 0)("p", {
												className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
												"data-tsd-source": "/src/routes/novidas.tsx:676:23",
												children: opt.subtitle
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 523,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 516,
											columnNumber: 21
										}, this)]
									}, opt.value, true, {
										fileName: _jsxFileName,
										lineNumber: 512,
										columnNumber: 20
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 509,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 503,
						columnNumber: 24
					}, this),
					step === 2 && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						"data-tsd-source": "/src/routes/novidas.tsx:689:11",
						children: [
							/* @__PURE__ */ (void 0)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								"data-tsd-source": "/src/routes/novidas.tsx:690:13",
								children: "Pergunta 2 de 4 · Sensação favorita"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 534,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)(ConsultantHeader, {
								prompt: "Quando você morde um Crocá, o que mais te dá vontade?",
								"data-tsd-source": "/src/routes/novidas.tsx:693:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 537,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4",
								role: "radiogroup",
								"aria-label": "Sensação favorita na mordida",
								"data-tsd-source": "/src/routes/novidas.tsx:695:13",
								children: NOVIDAS_Q2_OPTIONS.map((opt) => {
									const active = answers.sensation === opt.value;
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ2(opt.value),
										className: `group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] sm:flex-row sm:items-center ${active ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										"data-tsd-source": "/src/routes/novidas.tsx:699:19",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#FFF8F1] sm:aspect-square sm:w-36",
												"data-tsd-source": "/src/routes/novidas.tsx:711:21",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: opt.image,
													alt: opt.title,
													fallbackTitle: opt.title,
													width: 320,
													height: 320,
													className: "size-full object-cover transition-transform duration-200 group-hover:scale-[1.04]",
													"data-tsd-source": "/src/routes/novidas.tsx:712:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 544,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 543,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex-1 p-5",
												"data-tsd-source": "/src/routes/novidas.tsx:721:21",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "block text-base font-extrabold text-[#3A1D18] sm:text-lg",
													"data-tsd-source": "/src/routes/novidas.tsx:722:23",
													children: opt.title
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 547,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
													"data-tsd-source": "/src/routes/novidas.tsx:723:23",
													children: opt.subtitle
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 548,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 546,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												className: "hidden pr-5 text-[#C21A35] sm:inline-block",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/novidas.tsx:725:21",
												children: "→"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 550,
												columnNumber: 21
											}, this)
										]
									}, opt.value, true, {
										fileName: _jsxFileName,
										lineNumber: 542,
										columnNumber: 20
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 539,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 533,
						columnNumber: 24
					}, this),
					step === 3 && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						"data-tsd-source": "/src/routes/novidas.tsx:739:11",
						children: [
							/* @__PURE__ */ (void 0)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								"data-tsd-source": "/src/routes/novidas.tsx:740:13",
								children: "Pergunta 3 de 4 · Momento de consumo"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 562,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)(ConsultantHeader, {
								prompt: "Qual vai ser o cenário do seu próximo momento Crocá?",
								"data-tsd-source": "/src/routes/novidas.tsx:743:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 565,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-3.5 sm:grid-cols-2",
								role: "radiogroup",
								"aria-label": "Cenário do próximo momento Crocá",
								"data-tsd-source": "/src/routes/novidas.tsx:745:13",
								children: NOVIDAS_Q3_OPTIONS.map((opt, idx) => {
									const active = answers.moment === opt.value;
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ3(opt.value),
										className: `flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${active ? "border-[#C21A35] bg-[#FDEEF0]/40 ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										"data-tsd-source": "/src/routes/novidas.tsx:749:19",
										children: /* @__PURE__ */ (void 0)("div", {
											"data-tsd-source": "/src/routes/novidas.tsx:761:21",
											children: [
												/* @__PURE__ */ (void 0)("span", {
													className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
													"data-tsd-source": "/src/routes/novidas.tsx:762:23",
													children: ["0", idx + 1]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 572,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													className: "mt-2 block text-base font-extrabold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/novidas.tsx:763:23",
													children: opt.title
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 573,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
													"data-tsd-source": "/src/routes/novidas.tsx:764:23",
													children: opt.subtitle
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 574,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 571,
											columnNumber: 21
										}, this)
									}, opt.value, false, {
										fileName: _jsxFileName,
										lineNumber: 570,
										columnNumber: 20
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 567,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 561,
						columnNumber: 24
					}, this),
					step === 4 && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						"data-tsd-source": "/src/routes/novidas.tsx:777:11",
						children: [
							/* @__PURE__ */ (void 0)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								"data-tsd-source": "/src/routes/novidas.tsx:778:13",
								children: "Pergunta 4 de 4 · Como você prefere pedir"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 585,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)(ConsultantHeader, {
								prompt: "Para fechar seu diagnóstico: como você prefere pedir hoje?",
								"data-tsd-source": "/src/routes/novidas.tsx:781:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 588,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4",
								role: "radiogroup",
								"aria-label": "Preferência de pedido",
								"data-tsd-source": "/src/routes/novidas.tsx:783:13",
								children: NOVIDAS_Q4_OPTIONS.map((opt) => {
									const active = answers.packIntent === opt.value;
									const isMix = opt.value === "mix-3";
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ4(opt.value),
										className: `group flex flex-col gap-4 rounded-3xl border p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] sm:flex-row sm:items-center sm:p-6 ${isMix ? "border-2 border-[#C21A35] bg-white shadow-[0_10px_28px_rgb(194_26_53_/_0.09)]" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/60"}`,
										"data-tsd-source": "/src/routes/novidas.tsx:788:19",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "size-20 shrink-0 overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-2",
												"data-tsd-source": "/src/routes/novidas.tsx:800:21",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: isMix ? "/croca/embalagens/mix-3-sabores.webp?v=3" : "/croca/embalagens/leite.webp?v=3",
													alt: opt.title,
													fallbackTitle: opt.title,
													width: 180,
													height: 180,
													className: "size-full object-contain",
													"data-tsd-source": "/src/routes/novidas.tsx:801:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 596,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 595,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex-1",
												"data-tsd-source": "/src/routes/novidas.tsx:810:21",
												children: [
													opt.highlight && /* @__PURE__ */ (void 0)("p", {
														className: "text-xs font-extrabold tracking-[0.06em] text-[#1E7A4C]",
														"data-tsd-source": "/src/routes/novidas.tsx:812:25",
														children: [opt.highlight, " · 750 g · Frete Grátis"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 599,
														columnNumber: 41
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "mt-1 block text-base font-extrabold text-[#3A1D18] sm:text-lg",
														"data-tsd-source": "/src/routes/novidas.tsx:816:23",
														children: opt.title
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 602,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-1 text-sm leading-relaxed text-[#6E5650]",
														"data-tsd-source": "/src/routes/novidas.tsx:819:23",
														children: opt.subtitle
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 605,
														columnNumber: 23
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 598,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												className: "hidden text-lg font-bold text-[#C21A35] sm:inline-block",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/novidas.tsx:821:21",
												children: "→"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 607,
												columnNumber: 21
											}, this)
										]
									}, opt.value, true, {
										fileName: _jsxFileName,
										lineNumber: 594,
										columnNumber: 20
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 590,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 584,
						columnNumber: 24
					}, this),
					step === 5 && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:px-6",
						"data-tsd-source": "/src/routes/novidas.tsx:835:11",
						children: [
							/* @__PURE__ */ (void 0)("div", {
								className: "flex size-16 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-3.5 shadow-sm",
								"data-tsd-source": "/src/routes/novidas.tsx:836:13",
								children: /* @__PURE__ */ (void 0)("img", {
									src: "/croca/symbol.svg",
									alt: "",
									width: "36",
									height: "36",
									className: "size-full object-contain",
									"data-tsd-source": "/src/routes/novidas.tsx:837:15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 620,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 619,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("p", {
								className: "mt-5 text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/novidas.tsx:840:13",
								children: "Diagnóstico sensorial"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 623,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("h1", {
								className: "mt-2 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
								"data-tsd-source": "/src/routes/novidas.tsx:841:13",
								children: "Montando sua combinação Crocá…"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 624,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("ul", {
								className: "mt-8 w-full space-y-3 text-left",
								"aria-live": "polite",
								"data-tsd-source": "/src/routes/novidas.tsx:845:13",
								children: NOVIDAS_ANALYSIS_STEPS.map((label, idx) => {
									const done = analysisDoneCount > idx;
									return /* @__PURE__ */ (void 0)("li", {
										className: `flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-sm transition-all duration-300 ${done ? "border-[#1E7A4C]/30 bg-white font-semibold text-[#3A1D18] shadow-xs" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#7D6660]"}`,
										"data-tsd-source": "/src/routes/novidas.tsx:849:19",
										children: [/* @__PURE__ */ (void 0)("span", {
											className: `inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${done ? "bg-[#1E7A4C] text-white" : "border border-[#DFC9BE] bg-white text-[#7D6660]"}`,
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/novidas.tsx:857:21",
											children: done ? "✓" : idx + 1
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 632,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/novidas.tsx:865:21",
											children: label
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 635,
											columnNumber: 21
										}, this)]
									}, label, true, {
										fileName: _jsxFileName,
										lineNumber: 631,
										columnNumber: 20
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 628,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 618,
						columnNumber: 24
					}, this),
					step === 6 && /* @__PURE__ */ (void 0)("div", {
						"data-tsd-source": "/src/routes/novidas.tsx:877:11",
						children: [
							/* @__PURE__ */ (void 0)("section", {
								className: "mx-auto max-w-[1160px] px-4 pb-10 pt-8 sm:px-6 md:pb-14 md:pt-12",
								"aria-labelledby": "novidas-result-title",
								"data-tsd-source": "/src/routes/novidas.tsx:879:13",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "mx-auto max-w-2xl text-center",
									"data-tsd-source": "/src/routes/novidas.tsx:880:15",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-extrabold tracking-[0.08em] text-[#1E7A4C]",
										"data-tsd-source": "/src/routes/novidas.tsx:881:17",
										children: [result.compatibilityPct, "% de compatibilidade com seu paladar"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 648,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("h1", {
										id: "novidas-result-title",
										className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
										style: { textWrap: "balance" },
										"data-tsd-source": "/src/routes/novidas.tsx:884:17",
										children: [
											"Sua combinação nº 1 é o",
											" ",
											/* @__PURE__ */ (void 0)("em", {
												className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
												"data-tsd-source": "/src/routes/novidas.tsx:890:19",
												children: result.primary.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 655,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 651,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 647,
									columnNumber: 15
								}, this), /* @__PURE__ */ (void 0)("div", {
									className: "mt-8 grid items-stretch gap-6 rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_12px_32px_rgb(58_29_24_/_0.06)] sm:p-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10",
									"data-tsd-source": "/src/routes/novidas.tsx:896:15",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "flex flex-col justify-between rounded-2xl border border-[#F3E6DE] bg-[#FFF8F1] p-6",
										"data-tsd-source": "/src/routes/novidas.tsx:897:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex items-center justify-between text-xs font-semibold text-[#7D6660]",
												"data-tsd-source": "/src/routes/novidas.tsx:898:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "font-bold text-[#C21A35]",
													"data-tsd-source": "/src/routes/novidas.tsx:899:21",
													children: "Sabor recomendado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 664,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/novidas.tsx:900:21",
													children: "Pacote selado 250 g"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 665,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 663,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mx-auto my-4 aspect-square w-full max-w-[320px]",
												"data-tsd-source": "/src/routes/novidas.tsx:902:19",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: result.primary.image,
													alt: result.primary.name,
													fallbackTitle: result.primary.name,
													width: 700,
													height: 700,
													loading: "eager",
													className: "size-full object-contain",
													"data-tsd-source": "/src/routes/novidas.tsx:903:21"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 668,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 667,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "text-center text-xs italic text-[#6E5650]",
												"data-tsd-source": "/src/routes/novidas.tsx:913:19",
												children: result.primary.tastingNote
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 670,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 662,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "flex flex-col justify-between",
										"data-tsd-source": "/src/routes/novidas.tsx:916:17",
										children: [/* @__PURE__ */ (void 0)("div", {
											"data-tsd-source": "/src/routes/novidas.tsx:917:19",
											children: [
												/* @__PURE__ */ (void 0)("div", {
													className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660]",
													"data-tsd-source": "/src/routes/novidas.tsx:918:21",
													children: [
														/* @__PURE__ */ (void 0)("span", {
															className: "font-bold text-[#1E7A4C]",
															"data-tsd-source": "/src/routes/novidas.tsx:919:23",
															children: [result.compatibilityPct, "% compatível"]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 676,
															columnNumber: 23
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"aria-hidden": "true",
															"data-tsd-source": "/src/routes/novidas.tsx:922:23",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 679,
															columnNumber: 23
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"data-tsd-source": "/src/routes/novidas.tsx:923:23",
															children: "Morango inteiro liofilizado"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 680,
															columnNumber: 23
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"aria-hidden": "true",
															"data-tsd-source": "/src/routes/novidas.tsx:924:23",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 681,
															columnNumber: 23
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"data-tsd-source": "/src/routes/novidas.tsx:925:23",
															children: "Validade 24 meses"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 682,
															columnNumber: 23
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 675,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("h2", {
													className: "mt-2.5 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
													"data-tsd-source": "/src/routes/novidas.tsx:928:21",
													children: result.primary.name
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 685,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													className: "mt-1 text-sm font-semibold text-[#C21A35]",
													"data-tsd-source": "/src/routes/novidas.tsx:931:21",
													children: result.primary.tagline
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 688,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													className: "mt-4 text-[15px] leading-relaxed text-[#3A1D18] sm:text-base",
													"data-tsd-source": "/src/routes/novidas.tsx:933:21",
													children: result.personalizedExplanation
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 690,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													className: "mt-2.5 text-sm leading-relaxed text-[#6E5650]",
													"data-tsd-source": "/src/routes/novidas.tsx:936:21",
													children: result.momentNote
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 693,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("div", {
													className: "mt-6 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4 sm:p-5",
													"data-tsd-source": "/src/routes/novidas.tsx:940:21",
													children: [/* @__PURE__ */ (void 0)("div", {
														className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
														"data-tsd-source": "/src/routes/novidas.tsx:941:23",
														children: [
															/* @__PURE__ */ (void 0)("span", {
																className: "text-3xl font-extrabold text-[#3A1D18]",
																"data-tsd-source": "/src/routes/novidas.tsx:942:25",
																children: formatBRL(primaryKit.price)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 699,
																columnNumber: 25
															}, this),
															/* @__PURE__ */ (void 0)("span", {
																className: "text-xs font-bold text-[#6E5650]",
																"data-tsd-source": "/src/routes/novidas.tsx:945:25",
																children: "Pacote de 250 g"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 702,
																columnNumber: 25
															}, this),
															/* @__PURE__ */ (void 0)("span", {
																className: "text-xs text-[#7D6660] line-through",
																"data-tsd-source": "/src/routes/novidas.tsx:946:25",
																children: formatBRL(singleCard.subtotal)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 703,
																columnNumber: 25
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 698,
														columnNumber: 23
													}, this), /* @__PURE__ */ (void 0)("p", {
														className: "mt-1.5 text-xs text-[#523E39] tabular-nums sm:text-[13px]",
														"data-tsd-source": "/src/routes/novidas.tsx:950:23",
														children: [
															/* @__PURE__ */ (void 0)("strong", {
																className: "font-bold text-[#1E7A4C]",
																"data-tsd-source": "/src/routes/novidas.tsx:951:25",
																children: [formatBRL(singlePix.total), " no Pix"]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 708,
																columnNumber: 25
															}, this),
															" ",
															"com cupom PRIMEIRA15 aplicado automaticamente · ou ",
															MAX_INSTALLMENTS,
															"x de",
															" ",
															formatBRL(singleCard.installment),
															" no cartão"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 707,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 697,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 674,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("div", {
											className: "mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3E6DE] pt-4 text-xs text-[#6E5650]",
											"data-tsd-source": "/src/routes/novidas.tsx:960:19",
											children: [/* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/novidas.tsx:961:21",
												children: "Quer ver o mix com Frete Grátis abaixo?"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 718,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: () => advanceStep(1, 480),
												className: "font-bold text-[#C21A35] underline-offset-4 hover:underline",
												"data-tsd-source": "/src/routes/novidas.tsx:962:21",
												children: "Refazer diagnóstico"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 719,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 717,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 673,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 661,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 646,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("section", {
								className: "border-t border-[#EFDFD6] bg-[#FDEEF0] py-12 md:py-16",
								"aria-labelledby": "novidas-mix-title",
								"data-tsd-source": "/src/routes/novidas.tsx:975:13",
								children: /* @__PURE__ */ (void 0)("div", {
									className: "mx-auto max-w-[1040px] px-4 sm:px-6",
									"data-tsd-source": "/src/routes/novidas.tsx:976:15",
									children: /* @__PURE__ */ (void 0)("div", {
										className: "rounded-3xl border-2 border-[#1E7A4C] bg-white p-5 shadow-[0_14px_36px_rgb(30_122_76_/_0.12)] sm:p-8",
										"data-tsd-source": "/src/routes/novidas.tsx:977:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-xs",
												"data-tsd-source": "/src/routes/novidas.tsx:978:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "font-extrabold tracking-[0.06em] text-[#1E7A4C]",
													"data-tsd-source": "/src/routes/novidas.tsx:979:21",
													children: "Upgrade inteligente · Frete Grátis liberado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 732,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "font-bold tabular-nums text-[#6E5650]",
													"data-tsd-source": "/src/routes/novidas.tsx:982:21",
													children: "3 pacotes · 750 g"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 735,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 731,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("h2", {
												id: "novidas-mix-title",
												className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
												"data-tsd-source": "/src/routes/novidas.tsx:985:19",
												children: [
													"Seu Mix Recomendado",
													" ",
													/* @__PURE__ */ (void 0)("em", {
														className: "font-['Lora',Georgia,serif] font-semibold italic text-[#1E7A4C]",
														"data-tsd-source": "/src/routes/novidas.tsx:990:21",
														children: "com Frete Grátis"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 740,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 738,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-2 text-sm leading-relaxed text-[#523E39]",
												"data-tsd-source": "/src/routes/novidas.tsx:994:19",
												children: "Unimos o seu sabor principal a 2 sabores complementares para o seu paladar. Clique em qualquer pacote para trocar entre os 7 sabores da loja."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 744,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mt-5 rounded-2xl border border-[#1E7A4C]/25 bg-[#1E7A4C]/[0.06] p-4",
												"data-tsd-source": "/src/routes/novidas.tsx:999:19",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-[#1E7A4C] sm:text-sm",
													"data-tsd-source": "/src/routes/novidas.tsx:1000:21",
													children: [/* @__PURE__ */ (void 0)("span", {
														"data-tsd-source": "/src/routes/novidas.tsx:1001:23",
														children: [
															"Você atingiu ",
															formatBRL(mixSummary.subtotal),
															" (acima de ",
															formatBRL(FREE_SHIPPING_MIN),
															") — Frete Grátis garantido!"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 751,
														columnNumber: 23
													}, this), /* @__PURE__ */ (void 0)("span", {
														className: "tabular-nums",
														"data-tsd-source": "/src/routes/novidas.tsx:1004:23",
														children: "100%"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 754,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 750,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("div", {
													className: "mt-2 h-2 w-full overflow-hidden rounded-full bg-[#1E7A4C]/15",
													"data-tsd-source": "/src/routes/novidas.tsx:1006:21",
													children: /* @__PURE__ */ (void 0)("div", {
														className: "h-full w-full rounded-full bg-[#1E7A4C]",
														"data-tsd-source": "/src/routes/novidas.tsx:1007:23"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 757,
														columnNumber: 23
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 756,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 749,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3",
												"data-tsd-source": "/src/routes/novidas.tsx:1012:19",
												children: mixSlots.map((kitId, idx) => {
													const prof = getFlavorProfile(kitId);
													const isEditing = editingSlotIdx === idx;
													return /* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => setEditingSlotIdx(isEditing ? null : idx),
														"aria-expanded": isEditing,
														className: `flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all sm:flex-col sm:text-center ${isEditing ? "border-[#C21A35] bg-[#FDEEF0]/50 ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] bg-[#FFF8F1] hover:border-[#C21A35]/60"}`,
														"data-tsd-source": "/src/routes/novidas.tsx:1017:25",
														children: [/* @__PURE__ */ (void 0)("div", {
															className: "size-20 shrink-0 overflow-hidden rounded-xl bg-white p-2 sm:size-28",
															"data-tsd-source": "/src/routes/novidas.tsx:1028:27",
															children: /* @__PURE__ */ (void 0)(ProductImage, {
																src: prof.image,
																alt: prof.name,
																fallbackTitle: prof.shortName,
																width: 240,
																height: 240,
																className: "size-full object-contain",
																"data-tsd-source": "/src/routes/novidas.tsx:1029:29"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 768,
																columnNumber: 29
															}, this)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 767,
															columnNumber: 27
														}, this), /* @__PURE__ */ (void 0)("div", {
															className: "min-w-0 flex-1",
															"data-tsd-source": "/src/routes/novidas.tsx:1038:27",
															children: [
																/* @__PURE__ */ (void 0)("span", {
																	className: "block text-[11px] font-bold text-[#7D6660]",
																	"data-tsd-source": "/src/routes/novidas.tsx:1039:29",
																	children: idx === 0 ? "1 · Sabor Principal" : `${idx + 1} · Complementar`
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 771,
																	columnNumber: 29
																}, this),
																/* @__PURE__ */ (void 0)("span", {
																	className: "mt-0.5 block text-sm font-extrabold text-[#3A1D18]",
																	"data-tsd-source": "/src/routes/novidas.tsx:1042:29",
																	children: prof.name
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 774,
																	columnNumber: 29
																}, this),
																/* @__PURE__ */ (void 0)("span", {
																	className: "mt-1 inline-block text-xs font-bold text-[#C21A35]",
																	"data-tsd-source": "/src/routes/novidas.tsx:1045:29",
																	children: isEditing ? "Fechar seletor" : "Trocar sabor"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 777,
																	columnNumber: 29
																}, this)
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 770,
															columnNumber: 27
														}, this)]
													}, `${idx}-${kitId}`, true, {
														fileName: _jsxFileName,
														lineNumber: 766,
														columnNumber: 26
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 762,
												columnNumber: 19
											}, this),
											editingSlotIdx !== null && /* @__PURE__ */ (void 0)("div", {
												className: "mt-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
												"data-tsd-source": "/src/routes/novidas.tsx:1056:21",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex items-center justify-between gap-2",
													"data-tsd-source": "/src/routes/novidas.tsx:1057:23",
													children: [/* @__PURE__ */ (void 0)("p", {
														className: "text-xs font-extrabold text-[#3A1D18] sm:text-sm",
														"data-tsd-source": "/src/routes/novidas.tsx:1058:25",
														children: [
															"Escolha qual dos 7 sabores colocar no pacote ",
															editingSlotIdx + 1,
															":"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 788,
														columnNumber: 25
													}, this), /* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => setEditingSlotIdx(null),
														className: "text-xs font-bold text-[#6E5650] hover:text-[#3A1D18]",
														"data-tsd-source": "/src/routes/novidas.tsx:1061:25",
														children: "Fechar"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 791,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 787,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("div", {
													className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7",
													"data-tsd-source": "/src/routes/novidas.tsx:1069:23",
													children: FLAVOR_PROFILES.map((flavor) => {
														return /* @__PURE__ */ (void 0)("button", {
															type: "button",
															onClick: () => {
																setMixSlots((prev) => {
																	const next = [...prev];
																	next[editingSlotIdx] = flavor.kitId;
																	return next;
																});
																setEditingSlotIdx(null);
																if (soundFx) playSoftStepTone(580);
															},
															className: `flex flex-col items-center rounded-xl border bg-white p-2 text-center transition-all ${mixSlots[editingSlotIdx] === flavor.kitId ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"}`,
															"data-tsd-source": "/src/routes/novidas.tsx:1073:29",
															children: [/* @__PURE__ */ (void 0)("div", {
																className: "size-14",
																"data-tsd-source": "/src/routes/novidas.tsx:1091:31",
																children: /* @__PURE__ */ (void 0)(ProductImage, {
																	src: flavor.image,
																	alt: flavor.shortName,
																	fallbackTitle: flavor.shortName,
																	width: 120,
																	height: 120,
																	className: "size-full object-contain",
																	"data-tsd-source": "/src/routes/novidas.tsx:1092:33"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 808,
																	columnNumber: 33
																}, this)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 807,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("span", {
																className: "mt-1.5 text-[11px] font-bold leading-tight text-[#3A1D18]",
																"data-tsd-source": "/src/routes/novidas.tsx:1101:31",
																children: flavor.shortName
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 810,
																columnNumber: 31
															}, this)]
														}, flavor.kitId, true, {
															fileName: _jsxFileName,
															lineNumber: 798,
															columnNumber: 28
														}, this);
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 795,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 786,
												columnNumber: 47
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mt-7 border-t border-[#F3E6DE] pt-6 text-center",
												"data-tsd-source": "/src/routes/novidas.tsx:1112:19",
												children: [
													/* @__PURE__ */ (void 0)("div", {
														className: "flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 tabular-nums",
														"data-tsd-source": "/src/routes/novidas.tsx:1113:21",
														children: [/* @__PURE__ */ (void 0)("span", {
															className: "text-3xl font-extrabold text-[#1E7A4C] sm:text-4xl",
															"data-tsd-source": "/src/routes/novidas.tsx:1114:23",
															children: formatBRL(mixSummary.subtotal)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 821,
															columnNumber: 23
														}, this), /* @__PURE__ */ (void 0)("span", {
															className: "text-sm font-bold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1117:23",
															children: [
																"(",
																formatBRL(mixSummary.total),
																" no Pix com PRIMEIRA15)"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 824,
															columnNumber: 23
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 820,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-1 text-xs text-[#6E5650] tabular-nums sm:text-sm",
														"data-tsd-source": "/src/routes/novidas.tsx:1121:21",
														children: [
															"Economize até ",
															formatBRL(Math.max(0, mixCardSummary.subtotal - mixSummary.total)),
															" no Pix · ou",
															" ",
															MAX_INSTALLMENTS,
															"x de ",
															formatBRL(mixCardSummary.installment),
															" no cartão"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 828,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => openHumanizedDrawerWith(mixCartItems),
														className: "mt-5 inline-flex h-14 w-full max-w-xl items-center justify-center rounded-full bg-[#1E7A4C] px-7 text-sm font-extrabold tracking-[0.02em] text-white shadow-[0_12px_28px_rgb(30_122_76_/_0.28)] transition-all hover:bg-[#16623C] active:scale-[0.99] sm:text-base",
														"data-tsd-source": "/src/routes/novidas.tsx:1126:21",
														children: ["Garantir meu mix com frete grátis — ", formatBRL(mixSummary.subtotal)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 833,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("div", {
														className: "mt-4",
														"data-tsd-source": "/src/routes/novidas.tsx:1134:21",
														children: /* @__PURE__ */ (void 0)("button", {
															type: "button",
															onClick: () => openHumanizedDrawerWith([{
																id: result.primary.kitId,
																qty: 1
															}]),
															className: "text-sm font-bold text-[#6E5650] underline decoration-[#D8C1B6] underline-offset-4 transition-colors hover:text-[#C21A35] hover:decoration-[#C21A35]",
															"data-tsd-source": "/src/routes/novidas.tsx:1135:23",
															children: [
																"Levar apenas 1 pacote de ",
																result.primary.name,
																" por ",
																formatBRL(primaryKit.price),
																" (",
																formatBRL(singlePix.total),
																" no Pix)"
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 838,
															columnNumber: 23
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 837,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 819,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 730,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 729,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 728,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("section", {
								className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-18",
								"aria-labelledby": "novidas-process-title",
								"data-tsd-source": "/src/routes/novidas.tsx:1149:13",
								children: /* @__PURE__ */ (void 0)("div", {
									className: "mx-auto max-w-[1160px] px-4 sm:px-6",
									"data-tsd-source": "/src/routes/novidas.tsx:1150:15",
									children: /* @__PURE__ */ (void 0)("div", {
										className: "grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
										"data-tsd-source": "/src/routes/novidas.tsx:1151:17",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]",
											"data-tsd-source": "/src/routes/novidas.tsx:1152:19",
											children: [/* @__PURE__ */ (void 0)("div", {
												className: "aspect-video w-full overflow-hidden lg:aspect-[4/3]",
												"data-tsd-source": "/src/routes/novidas.tsx:1153:21",
												children: /* @__PURE__ */ (void 0)("video", {
													ref: processVideoRef,
													src: activePillar.videoSrc,
													poster: activePillar.poster,
													autoPlay: true,
													muted: processMuted,
													playsInline: true,
													loop: true,
													preload: "metadata",
													"aria-label": `Processo Crocá: ${activePillar.title}`,
													className: "size-full object-cover",
													"data-tsd-source": "/src/routes/novidas.tsx:1154:23"
												}, activePillar.videoSrc, false, {
													fileName: _jsxFileName,
													lineNumber: 856,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 855,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs",
												"data-tsd-source": "/src/routes/novidas.tsx:1168:21",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "font-bold text-[#FDEEF0]",
													"data-tsd-source": "/src/routes/novidas.tsx:1169:23",
													children: [
														activePillar.step,
														" · ",
														activePillar.title
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 859,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: () => setProcessMuted((m) => !m),
													className: "rounded-full border border-white/20 px-3 py-1 font-bold text-[#FFF8F1] hover:bg-white/10",
													"data-tsd-source": "/src/routes/novidas.tsx:1172:23",
													children: processMuted ? "Ouvir vídeo" : "Som ligado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 862,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 858,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 854,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("div", {
											"data-tsd-source": "/src/routes/novidas.tsx:1182:19",
											children: [
												/* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
													"data-tsd-source": "/src/routes/novidas.tsx:1183:21",
													children: "Processo de liofilização"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 869,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("h2", {
													id: "novidas-process-title",
													className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-4xl",
													style: { textWrap: "balance" },
													"data-tsd-source": "/src/routes/novidas.tsx:1184:21",
													children: [
														"Morango inteiro de verdade,",
														" ",
														/* @__PURE__ */ (void 0)("em", {
															className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
															"data-tsd-source": "/src/routes/novidas.tsx:1190:23",
															children: "crocante sem cozinhar"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 874,
															columnNumber: 23
														}, this),
														"."
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 870,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (void 0)("div", {
													className: "mt-6 space-y-2.5",
													"data-tsd-source": "/src/routes/novidas.tsx:1196:21",
													children: NOVIDAS_LYOPHILIZATION_PILLARS.map((pillar, idx) => {
														const active = idx === activePillarIdx;
														return /* @__PURE__ */ (void 0)("button", {
															type: "button",
															onClick: () => setActivePillarIdx(idx),
															"aria-pressed": active,
															className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${active ? "border-[#F4A6B1]/60 bg-white/12 text-white" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25"}`,
															"data-tsd-source": "/src/routes/novidas.tsx:1200:27",
															children: [/* @__PURE__ */ (void 0)("span", {
																className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${active ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
																"data-tsd-source": "/src/routes/novidas.tsx:1211:29",
																children: pillar.step
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 884,
																columnNumber: 29
															}, this), /* @__PURE__ */ (void 0)("span", {
																"data-tsd-source": "/src/routes/novidas.tsx:1218:29",
																children: [/* @__PURE__ */ (void 0)("strong", {
																	className: "block text-sm font-extrabold text-white",
																	"data-tsd-source": "/src/routes/novidas.tsx:1219:31",
																	children: pillar.title
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 888,
																	columnNumber: 31
																}, this), /* @__PURE__ */ (void 0)("span", {
																	className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75",
																	"data-tsd-source": "/src/routes/novidas.tsx:1220:31",
																	children: pillar.description
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 889,
																	columnNumber: 31
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 887,
																columnNumber: 29
															}, this)]
														}, pillar.step, true, {
															fileName: _jsxFileName,
															lineNumber: 883,
															columnNumber: 28
														}, this);
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 880,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 868,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 853,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 852,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 851,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("section", {
								className: "bg-white py-14 md:py-16",
								"aria-labelledby": "novidas-reviews-title",
								"data-tsd-source": "/src/routes/novidas.tsx:1234:13",
								children: /* @__PURE__ */ (void 0)("div", {
									className: "mx-auto max-w-[1160px] px-4 sm:px-6",
									"data-tsd-source": "/src/routes/novidas.tsx:1235:15",
									children: [
										/* @__PURE__ */ (void 0)("div", {
											className: "mx-auto max-w-2xl text-center",
											"data-tsd-source": "/src/routes/novidas.tsx:1236:17",
											children: [
												/* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
													"data-tsd-source": "/src/routes/novidas.tsx:1237:19",
													children: "Quem provou recomenda"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 905,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("h2", {
													id: "novidas-reviews-title",
													className: "mt-2 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
													"data-tsd-source": "/src/routes/novidas.tsx:1238:19",
													children: [
														"Nota ",
														STORE_REVIEWS_SUMMARY.rating,
														" em ",
														STORE_REVIEWS_SUMMARY.ordersCount,
														"."
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 906,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													className: "mt-2 flex items-center justify-center gap-2 text-xs text-[#6E5650] sm:text-sm",
													"data-tsd-source": "/src/routes/novidas.tsx:1241:19",
													children: [
														/* @__PURE__ */ (void 0)(FiveStars, {
															className: "size-3.5",
															"data-tsd-source": "/src/routes/novidas.tsx:1242:21"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 910,
															columnNumber: 21
														}, this),
														/* @__PURE__ */ (void 0)("strong", {
															className: "text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1243:21",
															children: STORE_REVIEWS_SUMMARY.ratingLabel
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 911,
															columnNumber: 21
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"aria-hidden": "true",
															"data-tsd-source": "/src/routes/novidas.tsx:1244:21",
															children: "·"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 912,
															columnNumber: 21
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															"data-tsd-source": "/src/routes/novidas.tsx:1245:21",
															children: STORE_REVIEWS_SUMMARY.repeatRate
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 913,
															columnNumber: 21
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 909,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 904,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "mt-8 grid gap-5 md:grid-cols-3",
											"data-tsd-source": "/src/routes/novidas.tsx:1249:17",
											children: STORE_REVIEWS.map((review) => /* @__PURE__ */ (void 0)("figure", {
												className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
												"data-tsd-source": "/src/routes/novidas.tsx:1251:21",
												children: [/* @__PURE__ */ (void 0)("div", {
													"data-tsd-source": "/src/routes/novidas.tsx:1255:23",
													children: [/* @__PURE__ */ (void 0)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														"data-tsd-source": "/src/routes/novidas.tsx:1256:25",
														children: [/* @__PURE__ */ (void 0)(FiveStars, {
															className: "size-3.5",
															"data-tsd-source": "/src/routes/novidas.tsx:1257:27"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 921,
															columnNumber: 27
														}, this), /* @__PURE__ */ (void 0)("span", {
															className: "text-xs font-bold text-[#7D6660]",
															"data-tsd-source": "/src/routes/novidas.tsx:1258:27",
															children: review.flavor
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 922,
															columnNumber: 27
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 920,
														columnNumber: 25
													}, this), /* @__PURE__ */ (void 0)("blockquote", {
														className: "mt-4 text-sm leading-relaxed text-[#3A1D18] sm:text-[15px]",
														"data-tsd-source": "/src/routes/novidas.tsx:1260:25",
														children: review.text
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 924,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 919,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("figcaption", {
													className: "mt-5 border-t border-[#EFDFD6] pt-3 text-xs text-[#6E5650]",
													"data-tsd-source": "/src/routes/novidas.tsx:1264:23",
													children: [
														/* @__PURE__ */ (void 0)("strong", {
															className: "font-bold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1265:25",
															children: review.author
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 929,
															columnNumber: 25
														}, this),
														" · ",
														review.city,
														" · Compra verificada"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 928,
													columnNumber: 23
												}, this)]
											}, review.author, true, {
												fileName: _jsxFileName,
												lineNumber: 918,
												columnNumber: 48
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 917,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "mt-10 grid gap-3 border-t border-[#EFDFD6] pt-8 text-center text-xs text-[#523E39] sm:grid-cols-3 sm:text-sm",
											"data-tsd-source": "/src/routes/novidas.tsx:1272:17",
											children: [
												/* @__PURE__ */ (void 0)("p", {
													"data-tsd-source": "/src/routes/novidas.tsx:1273:19",
													children: [
														/* @__PURE__ */ (void 0)("strong", {
															className: "block font-extrabold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1274:21",
															children: "Despacho em até 24 h úteis"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 937,
															columnNumber: 21
														}, this),
														"Saindo de ",
														DISPATCH_ORIGIN,
														" com código de rastreio"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 936,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													"data-tsd-source": "/src/routes/novidas.tsx:1277:19",
													children: [/* @__PURE__ */ (void 0)("strong", {
														className: "block font-extrabold text-[#3A1D18]",
														"data-tsd-source": "/src/routes/novidas.tsx:1278:21",
														children: "Pagamento 100% seguro"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 941,
														columnNumber: 21
													}, this), "Pix com 15% OFF automático ou Cartão em até 5x"]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 940,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (void 0)("p", {
													"data-tsd-source": "/src/routes/novidas.tsx:1281:19",
													children: [
														/* @__PURE__ */ (void 0)("strong", {
															className: "block font-extrabold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1282:21",
															children: "Garantia de satisfação Crocá"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 945,
															columnNumber: 21
														}, this),
														"Atendimento humano e",
														" ",
														/* @__PURE__ */ (void 0)("a", {
															href: "/garantia",
															className: "font-semibold text-[#C21A35] underline underline-offset-2",
															"data-tsd-source": "/src/routes/novidas.tsx:1284:21",
															children: "troca facilitada"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 947,
															columnNumber: 21
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 944,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 935,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 903,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 902,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 644,
						columnNumber: 24
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 413,
				columnNumber: 7
			}, this),
			drawerOpen && /* @__PURE__ */ (void 0)("div", {
				className: "fixed inset-0 z-50 flex justify-end bg-[#1D0B08]/55 backdrop-blur-xs",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "novidas-drawer-title",
				onClick: (e) => {
					if (e.target === e.currentTarget) setDrawerOpen(false);
				},
				"data-tsd-source": "/src/routes/novidas.tsx:1299:9",
				children: /* @__PURE__ */ (void 0)("div", {
					className: "flex h-full w-full max-w-md flex-col bg-[#FFF8F1] shadow-2xl",
					"data-tsd-source": "/src/routes/novidas.tsx:1308:11",
					children: [
						/* @__PURE__ */ (void 0)("div", {
							className: "flex items-start justify-between gap-4 border-b border-[#EFDFD6] bg-white px-5 py-4",
							"data-tsd-source": "/src/routes/novidas.tsx:1310:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								"data-tsd-source": "/src/routes/novidas.tsx:1311:15",
								children: [/* @__PURE__ */ (void 0)("p", {
									className: "text-xs font-bold text-[#C21A35]",
									"data-tsd-source": "/src/routes/novidas.tsx:1312:17",
									children: "Resumo do seu pedido"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 967,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("h2", {
									id: "novidas-drawer-title",
									className: "mt-0.5 text-lg font-extrabold text-[#3A1D18]",
									"data-tsd-source": "/src/routes/novidas.tsx:1313:17",
									children: "Seu momento Crocá está quase pronto!"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 968,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 966,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("button", {
								type: "button",
								onClick: () => setDrawerOpen(false),
								"aria-label": "Fechar sacola",
								className: "inline-flex size-9 items-center justify-center rounded-full text-[#3A1D18] hover:bg-[#FDEEF0]",
								"data-tsd-source": "/src/routes/novidas.tsx:1317:15",
								children: /* @__PURE__ */ (void 0)("svg", {
									width: "20",
									height: "20",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									strokeLinecap: "round",
									"aria-hidden": "true",
									"data-tsd-source": "/src/routes/novidas.tsx:1323:17",
									children: /* @__PURE__ */ (void 0)("path", {
										d: "M6 6l12 12M18 6L6 18",
										"data-tsd-source": "/src/routes/novidas.tsx:1324:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 974,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 973,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 972,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 965,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "border-b border-[#EFDFD6] bg-[#FDEEF0]/60 px-5 py-3",
							"data-tsd-source": "/src/routes/novidas.tsx:1330:13",
							children: [drawerPixSummary.freeShipping ? /* @__PURE__ */ (void 0)("p", {
								className: "text-xs font-extrabold text-[#1E7A4C]",
								"data-tsd-source": "/src/routes/novidas.tsx:1332:17",
								children: [
									"Frete Grátis garantido! Seu pedido ultrapassou ",
									formatBRL(FREE_SHIPPING_MIN),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 981,
								columnNumber: 48
							}, this) : /* @__PURE__ */ (void 0)("p", {
								className: "text-xs font-semibold text-[#3A1D18]",
								"data-tsd-source": "/src/routes/novidas.tsx:1336:17",
								children: [
									"Faltam ",
									/* @__PURE__ */ (void 0)("strong", {
										className: "font-extrabold text-[#C21A35] tabular-nums",
										"data-tsd-source": "/src/routes/novidas.tsx:1337:26",
										children: formatBRL(drawerPixSummary.remainingForFree)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 984,
										columnNumber: 26
									}, this),
									" para liberar Frete Grátis acima de ",
									formatBRL(FREE_SHIPPING_MIN),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 983,
								columnNumber: 24
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white",
								"data-tsd-source": "/src/routes/novidas.tsx:1340:15",
								children: /* @__PURE__ */ (void 0)("div", {
									className: `h-full rounded-full transition-all duration-300 ${drawerPixSummary.freeShipping ? "bg-[#1E7A4C]" : "bg-[#C21A35]"}`,
									style: { width: `${Math.round(drawerPixSummary.progress * 100)}%` },
									"data-tsd-source": "/src/routes/novidas.tsx:1341:17"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 987,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 986,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 980,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "flex-1 space-y-5 overflow-y-auto px-5 py-5",
							"data-tsd-source": "/src/routes/novidas.tsx:1351:13",
							children: [
								drawerPixSummary.lines.length === 0 ? /* @__PURE__ */ (void 0)("div", {
									className: "rounded-2xl border border-[#EFDFD6] bg-white p-6 text-center",
									"data-tsd-source": "/src/routes/novidas.tsx:1353:17",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-sm font-semibold text-[#523E39]",
										"data-tsd-source": "/src/routes/novidas.tsx:1354:19",
										children: "Sua sacola está vazia."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 996,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => handleDrawerAddFlavor(result.primary.kitId),
										className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white",
										"data-tsd-source": "/src/routes/novidas.tsx:1355:19",
										children: ["Adicionar ", result.primary.name]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 997,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 995,
									columnNumber: 54
								}, this) : /* @__PURE__ */ (void 0)("ul", {
									className: "space-y-3",
									"data-tsd-source": "/src/routes/novidas.tsx:1364:17",
									children: drawerPixSummary.lines.map((line) => /* @__PURE__ */ (void 0)("li", {
										className: "flex items-center gap-3.5 rounded-2xl border border-[#EFDFD6] bg-white p-3",
										"data-tsd-source": "/src/routes/novidas.tsx:1366:21",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "size-15 shrink-0 overflow-hidden rounded-xl bg-[#FFF8F1] p-1",
												"data-tsd-source": "/src/routes/novidas.tsx:1370:23",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: line.kit.image,
													alt: line.kit.title,
													fallbackTitle: line.kit.title,
													width: 120,
													height: 120,
													className: "size-full object-contain",
													"data-tsd-source": "/src/routes/novidas.tsx:1371:25"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1003,
													columnNumber: 25
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1002,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "min-w-0 flex-1",
												"data-tsd-source": "/src/routes/novidas.tsx:1380:23",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "truncate text-sm font-extrabold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/novidas.tsx:1381:25",
													children: ["Crocá ", line.kit.title]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1006,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: "text-xs text-[#7D6660] tabular-nums",
													"data-tsd-source": "/src/routes/novidas.tsx:1384:25",
													children: ["250 g · ", formatBRL(line.kit.price)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1009,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1005,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5",
												"data-tsd-source": "/src/routes/novidas.tsx:1388:23",
												children: [
													/* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => handleDrawerSetQty(line.id, line.qty - 1),
														"aria-label": `Diminuir ${line.kit.title}`,
														className: "inline-flex size-7 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
														"data-tsd-source": "/src/routes/novidas.tsx:1389:25",
														children: "−"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1014,
														columnNumber: 25
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "min-w-6 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]",
														"data-tsd-source": "/src/routes/novidas.tsx:1397:25",
														children: line.qty
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1017,
														columnNumber: 25
													}, this),
													/* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => handleDrawerSetQty(line.id, Math.min(20, line.qty + 1)),
														"aria-label": `Aumentar ${line.kit.title}`,
														className: "inline-flex size-7 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
														"data-tsd-source": "/src/routes/novidas.tsx:1400:25",
														children: "+"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1020,
														columnNumber: 25
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1013,
												columnNumber: 23
											}, this)
										]
									}, line.id, true, {
										fileName: _jsxFileName,
										lineNumber: 1001,
										columnNumber: 55
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1e3,
									columnNumber: 26
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									"data-tsd-source": "/src/routes/novidas.tsx:1415:15",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-bold text-[#6E5650]",
										"data-tsd-source": "/src/routes/novidas.tsx:1416:17",
										children: "Adicionar mais um sabor (250 g):"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1029,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "mt-2 flex flex-wrap gap-1.5",
										"data-tsd-source": "/src/routes/novidas.tsx:1417:17",
										children: FLAVOR_PROFILES.map((f) => /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => handleDrawerAddFlavor(f.kitId),
											className: "rounded-lg border border-[#EFDFD6] bg-white px-2.5 py-1 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
											"data-tsd-source": "/src/routes/novidas.tsx:1419:21",
											children: ["+ ", f.shortName]
										}, f.kitId, true, {
											fileName: _jsxFileName,
											lineNumber: 1031,
											columnNumber: 45
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1030,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1028,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "rounded-2xl border border-[#EFDFD6] bg-white p-4",
									"data-tsd-source": "/src/routes/novidas.tsx:1432:15",
									children: [
										/* @__PURE__ */ (void 0)("label", {
											htmlFor: "novidas-drawer-cep",
											className: "block text-xs font-extrabold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/novidas.tsx:1433:17",
											children: "Calcular prazo de entrega pelo CEP"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1039,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (void 0)("input", {
											id: "novidas-drawer-cep",
											type: "text",
											inputMode: "numeric",
											placeholder: "00000-000",
											value: cep,
											onChange: (e) => setCep(formatCepMask(e.target.value)),
											className: "mt-2 h-10 w-full rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-3.5 text-sm font-semibold tabular-nums text-[#3A1D18] outline-none focus:border-[#C21A35] focus:bg-white",
											"data-tsd-source": "/src/routes/novidas.tsx:1436:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1042,
											columnNumber: 17
										}, this),
										cepInfo.status === "loading" && /* @__PURE__ */ (void 0)("p", {
											className: "mt-2 text-xs text-[#6E5650]",
											"data-tsd-source": "/src/routes/novidas.tsx:1447:19",
											children: "Consultando prazo…"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1044,
											columnNumber: 50
										}, this),
										cepInfo.status === "error" && /* @__PURE__ */ (void 0)("p", {
											className: "mt-2 text-xs font-semibold text-[#C21A35]",
											"data-tsd-source": "/src/routes/novidas.tsx:1450:19",
											children: "CEP não localizado. Você poderá ajustar no checkout."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1045,
											columnNumber: 48
										}, this),
										cepInfo.status === "ok" && /* @__PURE__ */ (void 0)("div", {
											className: "mt-3 space-y-1.5",
											"data-tsd-source": "/src/routes/novidas.tsx:1455:19",
											children: [cepInfo.city && /* @__PURE__ */ (void 0)("p", {
												className: "text-xs font-bold text-[#1E7A4C]",
												"data-tsd-source": "/src/routes/novidas.tsx:1457:23",
												children: [
													"Entrega para ",
													cepInfo.city,
													" - ",
													cepInfo.uf
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1049,
												columnNumber: 38
											}, this), SHIPPING_METHODS.map((m) => {
												return /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: () => setShippingMethod(m.id),
													className: `flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${shippingMethod === m.id ? "border-[#C21A35] bg-[#FDEEF0]/50" : "border-[#EFDFD6] bg-[#FFF8F1]/60"}`,
													"data-tsd-source": "/src/routes/novidas.tsx:1464:25",
													children: [/* @__PURE__ */ (void 0)("span", {
														"data-tsd-source": "/src/routes/novidas.tsx:1474:27",
														children: [/* @__PURE__ */ (void 0)("strong", {
															className: "block font-bold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/novidas.tsx:1475:29",
															children: m.name
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1056,
															columnNumber: 29
														}, this), /* @__PURE__ */ (void 0)("span", {
															className: "text-[#6E5650]",
															"data-tsd-source": "/src/routes/novidas.tsx:1476:29",
															children: m.eta
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 1057,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 1055,
														columnNumber: 27
													}, this), /* @__PURE__ */ (void 0)("strong", {
														className: `tabular-nums ${m.price === 0 ? "text-[#1E7A4C]" : "text-[#3A1D18]"}`,
														"data-tsd-source": "/src/routes/novidas.tsx:1478:27",
														children: m.price === 0 ? "Grátis" : formatBRL(m.price)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1059,
														columnNumber: 27
													}, this)]
												}, m.id, true, {
													fileName: _jsxFileName,
													lineNumber: 1054,
													columnNumber: 24
												}, this);
											})]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1048,
											columnNumber: 45
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1038,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 994,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "border-t border-[#EFDFD6] bg-white px-5 py-4",
							"data-tsd-source": "/src/routes/novidas.tsx:1490:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "space-y-1.5 text-xs tabular-nums",
								"data-tsd-source": "/src/routes/novidas.tsx:1491:15",
								children: [
									/* @__PURE__ */ (void 0)("div", {
										className: "flex justify-between text-[#523E39]",
										"data-tsd-source": "/src/routes/novidas.tsx:1492:17",
										children: [/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/novidas.tsx:1493:19",
											children: [
												"Subtotal (",
												drawerPixSummary.count,
												" ",
												drawerPixSummary.count === 1 ? "pacote" : "pacotes",
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1072,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/novidas.tsx:1494:19",
											children: formatBRL(drawerPixSummary.subtotal)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1073,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1071,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "flex justify-between text-[#1E7A4C]",
										"data-tsd-source": "/src/routes/novidas.tsx:1496:17",
										children: [/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/novidas.tsx:1497:19",
											children: "Cupom PRIMEIRA15 (15% OFF Pix)"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1076,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "font-bold",
											"data-tsd-source": "/src/routes/novidas.tsx:1498:19",
											children: ["− ", formatBRL(drawerPixSummary.discount)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 1077,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1075,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "flex items-baseline justify-between border-t border-[#F3E6DE] pt-2 text-sm",
										"data-tsd-source": "/src/routes/novidas.tsx:1500:17",
										children: [/* @__PURE__ */ (void 0)("strong", {
											className: "font-extrabold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/novidas.tsx:1501:19",
											children: "Total no Pix"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1080,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("strong", {
											className: "text-xl font-extrabold text-[#C21A35]",
											"data-tsd-source": "/src/routes/novidas.tsx:1502:19",
											children: formatBRL(drawerPixSummary.total)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1081,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1079,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "text-right text-[11px] text-[#6E5650]",
										"data-tsd-source": "/src/routes/novidas.tsx:1506:17",
										children: [
											"ou ",
											MAX_INSTALLMENTS,
											"x de ",
											formatBRL(drawerCardSummary.installment),
											" no cartão"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1085,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1070,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("button", {
								type: "button",
								disabled: drawerItems.length === 0,
								onClick: handleGoCheckout,
								className: "mt-4 inline-flex h-13 w-full items-center justify-center rounded-full bg-[#1E7A4C] px-6 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-[#16623C] disabled:opacity-45",
								"data-tsd-source": "/src/routes/novidas.tsx:1511:15",
								children: "Finalizar meu pedido agora →"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1090,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1069,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 963,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 960,
				columnNumber: 22
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 369,
		columnNumber: 10
	}, this);
}
//#endregion
export { NovidasFunnelPage as component };
