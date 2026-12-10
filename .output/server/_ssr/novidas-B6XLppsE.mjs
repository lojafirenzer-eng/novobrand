import { i as __toESM } from "../_runtime.mjs";
import { C as setQty, S as saveCart, a as DISPATCH_ORIGIN, h as isValidCep, l as SHIPPING_METHODS, p as formatBRL, r as COMPANY_INFO, s as MAX_INSTALLMENTS, t as BRAND_TRANSPARENCY_PILLARS, u as addItem, v as loadCart, w as summarize } from "./cart-5r5xYibk.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as ensureStoreCartAssets, t as ProductImage } from "./StoreChrome-CFv25nSB.mjs";
import { f as getFlavorKit, n as FLAVOR_PROFILES, p as getFlavorProfile } from "./quizz-CDY0aPKR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/novidas-B6XLppsE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	subtitle: "3 sabores (750 g) para comparar texturas · Correios Grátis em qualquer pedido",
	highlight: "Mix 3 sabores"
}, {
	value: "single-1",
	title: "Quero começar com 1 sabor certeiro (250g)",
	subtitle: "Ideal para experimentar meu perfil."
}];
var NOVIDAS_ANALYSIS_STEPS = [
	"Analisando suas preferências de cacau e contraste...",
	"Selecionando entre os 7 sabores oficiais da Crocá...",
	"Verificando envio com Correios Grátis para todo o Brasil..."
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
		description: "Cada morango recebe camadas cremosas de chocolate e vai para o pacote selado de 250 g com lote, ingredientes e validade impressos no rótulo.",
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
	const momentPhrase = moment === "ritual" ? "Perfeito para o seu ritual diário com café ou depois do almoço — guardado em local fresco e seco conforme a validade impressa no rótulo." : moment === "serie" ? "Ideal para abrir no sofá durante o filme ou série: o pacote de 250 g rende bastante e não derrete na mão." : moment === "presentear" ? "A embalagem stand-up de 250 g chega selada e impecável, criando um presente diferente e memorável." : "Ótimo para colocar na mesa e dividir com família ou amigos — os 3 sabores agradam todos os paladares.";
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
function ConsultantHeader({ prompt }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2 shadow-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/croca/symbol.svg",
					alt: "",
					width: "28",
					height: "28",
					className: "size-full object-contain"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold text-[#3A1D18]",
					children: "Consultor Crocá"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-[#1E7A4C]",
					children: "Online · Consultoria de sabor"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-4 text-left text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-3xl",
			style: { textWrap: "balance" },
			children: prompt
		})]
	});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-[#FFF8F1] text-[#2A1512]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-[#EFDFD6] bg-[#FFF8F1]/95 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-1 w-full bg-[#F3E6DE]",
					role: "progressbar",
					"aria-valuenow": progressPct,
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					"aria-label": "Progresso da consultoria de sabor",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-[#C21A35] transition-all duration-300 ease-out",
						style: { width: `${progressPct}%` }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-15 max-w-[1160px] items-center justify-between gap-4 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleBack,
							className: "inline-flex h-10 items-center gap-1.5 text-xs font-bold text-[#6E5650] transition-colors hover:text-[#3A1D18] sm:text-sm whitespace-nowrap shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								width: "16",
								height: "16",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 18l-6-6 6-6" })
							}), step === 0 ? "Loja" : "Voltar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							className: "shrink-0",
							"aria-label": "Crocá — página inicial",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/croca/logo.svg",
								alt: "Crocá",
								width: "112",
								height: "32",
								className: "h-7 w-auto sm:h-8"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSoundFx((s) => !s),
								"aria-label": soundFx ? "Desativar feedback sonoro" : "Ativar feedback sonoro",
								"aria-pressed": soundFx,
								className: "hidden h-9 items-center gap-1.5 rounded-full border border-[#EFDFD6] bg-white px-3 text-[11px] font-semibold text-[#6E5650] transition-colors hover:border-[#C21A35] hover:text-[#3A1D18] sm:inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: soundFx ? "Som ativo" : "Sem som" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const current = loadCart().items;
									setDrawerItems(current.length ? current : drawerItems);
									setDrawerOpen(true);
								},
								"aria-label": `Abrir sacola (${storeCartCount} itens)`,
								className: "relative inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									width: "22",
									height: "22",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20 8H7" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "9.5",
											cy: "19.5",
											r: "1.3"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "17",
											cy: "19.5",
											r: "1.3"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#C21A35] px-1 text-[10px] font-bold tabular-nums text-white",
									children: storeCartCount
								})]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "flex-1",
				children: [
					step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden bg-[#1D0B08]",
						"aria-labelledby": "novidas-hero-title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								ref: heroVideoRef,
								src: "/croca/video/estalo.mp4?v=2",
								poster: "/croca/video/estalo-poster.webp?v=2",
								autoPlay: true,
								muted: heroMuted,
								playsInline: true,
								loop: true,
								preload: "auto",
								"aria-label": "Vídeo macro do morango Crocá sendo partido ao meio, mostrando a casca de chocolate e o interior liofilizado crocante",
								className: "absolute inset-0 size-full object-cover"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 bg-gradient-to-r from-[#190906]/92 via-[#190906]/72 to-[#190906]/45",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 bg-gradient-to-t from-[#190906]/85 via-transparent to-[#190906]/35",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 mx-auto grid w-full max-w-[1160px] items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "max-w-2xl text-[#FFF8F1]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold tracking-[0.12em] text-[#F4A6B1] sm:text-[13px]",
											children: "Consultoria de sabor Crocá · 30 segundos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
											id: "novidas-hero-title",
											className: "mt-4 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white",
											style: { textWrap: "balance" },
											children: [
												"Você ainda não experimentou um",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
													className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
													children: "morango assim"
												}),
												"."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-5 max-w-xl text-base leading-relaxed text-[#FFF8F1]/90 sm:text-lg",
											children: "A crocância real do morango liofilizado inteiro envolto em chocolate de verdade. Responda 4 perguntas rápidas e descubra qual dos nossos 7 sabores foi feito para o seu paladar."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => advanceStep(1, 500),
												className: "inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_14px_34px_rgb(194_26_53_/_0.42)] transition-all duration-150 hover:scale-[1.01] hover:bg-[#D82240] active:scale-[0.99] whitespace-nowrap shrink-0",
												children: ["Descobrir meu Crocá ideal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													width: "18",
													height: "18",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2.4",
													strokeLinecap: "round",
													strokeLinejoin: "round",
													"aria-hidden": "true",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 5l7 7-7 7" })
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/#comprar",
												className: "inline-flex h-14 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-bold text-[#FFF8F1] backdrop-blur-xs transition-colors hover:bg-white/20 whitespace-nowrap shrink-0",
												children: "Já sei meu sabor · comprar direto"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#FFF8F1]/85 sm:text-sm",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-extrabold text-white",
													children: "7 sabores oficiais (250 g)"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "15% OFF no Pix (PRIMEIRA15)" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correios Grátis para todo o Brasil" })
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-start gap-4 lg:items-end",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: toggleHeroSound,
										"aria-pressed": !heroMuted,
										className: "inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#190906]/70 px-5 text-xs font-bold text-[#FFF8F1] backdrop-blur-md transition-colors hover:bg-[#190906]/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											children: heroMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 5L6 9H2v6h4l5 4V5z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M23 9l-6 6M17 9l6 6" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 5L6 9H2v6h4l5 4V5z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" })] })
										}), heroMuted ? "Ouvir o estalo real" : "Som do estalo ligado"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "w-full max-w-sm rounded-3xl border border-white/15 bg-[#190906]/70 p-4 text-[#FFF8F1] backdrop-blur-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "size-16 shrink-0 overflow-hidden rounded-2xl bg-white p-1.5",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
													src: "/croca/embalagens/linha-completa.webp?v=3",
													alt: "Os 7 sabores Crocá",
													fallbackTitle: "7 sabores Crocá",
													width: 160,
													height: 160,
													className: "size-full object-contain"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#F4A6B1]",
												children: "7 sabores · 250 g"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-sm font-extrabold leading-snug text-white",
												children: "Do Ao Leite ao Rubi, Limão Siciliano e Zero Açúcar."
											})] })]
										})
									})]
								})]
							})
						]
					}),
					step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								children: "Pergunta 1 de 4 · Base de chocolate"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultantHeader, { prompt: "Vamos encontrar sua combinação perfeita! Primeiro: qual chocolate faz seus olhos brilharem?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2",
								role: "radiogroup",
								"aria-label": "Base de chocolate favorita",
								children: NOVIDAS_Q1_OPTIONS.map((opt) => {
									const active = answers.chocolate === opt.value;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ1(opt.value),
										className: `group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${active ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "aspect-[16/10] w-full overflow-hidden bg-[#FFF8F1] p-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: opt.image,
												alt: opt.title,
												fallbackTitle: opt.title,
												width: 420,
												height: 280,
												className: "size-full object-contain transition-transform duration-200 group-hover:scale-[1.04]"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-1 flex-col p-4 sm:p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "inline-block size-3 shrink-0 rounded-full border border-black/15",
													style: { backgroundColor: opt.swatch },
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base font-extrabold text-[#3A1D18]",
													children: opt.title
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
												children: opt.subtitle
											})]
										})]
									}, opt.value);
								})
							})
						]
					}),
					step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								children: "Pergunta 2 de 4 · Sensação favorita"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultantHeader, { prompt: "Quando você morde um Crocá, o que mais te dá vontade?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4",
								role: "radiogroup",
								"aria-label": "Sensação favorita na mordida",
								children: NOVIDAS_Q2_OPTIONS.map((opt) => {
									const active = answers.sensation === opt.value;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ2(opt.value),
										className: `group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] sm:flex-row sm:items-center ${active ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "aspect-[16/9] w-full shrink-0 overflow-hidden bg-[#FFF8F1] sm:aspect-square sm:w-36",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
													src: opt.image,
													alt: opt.title,
													fallbackTitle: opt.title,
													width: 320,
													height: 320,
													className: "size-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1 p-5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-base font-extrabold text-[#3A1D18] sm:text-lg",
													children: opt.title
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
													children: opt.subtitle
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden pr-5 text-[#C21A35] sm:inline-block",
												"aria-hidden": "true",
												children: "→"
											})
										]
									}, opt.value);
								})
							})
						]
					}),
					step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								children: "Pergunta 3 de 4 · Momento de consumo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultantHeader, { prompt: "Qual vai ser o cenário do seu próximo momento Crocá?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-3.5 sm:grid-cols-2",
								role: "radiogroup",
								"aria-label": "Cenário do próximo momento Crocá",
								children: NOVIDAS_Q3_OPTIONS.map((opt, idx) => {
									const active = answers.moment === opt.value;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ3(opt.value),
										className: `flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] ${active ? "border-[#C21A35] bg-[#FDEEF0]/40 ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/60"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
												children: ["0", idx + 1]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-2 block text-base font-extrabold text-[#3A1D18]",
												children: opt.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
												children: opt.subtitle
											})
										] })
									}, opt.value);
								})
							})
						]
					}),
					step === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[920px] px-4 py-10 sm:px-6 md:py-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mb-3 max-w-2xl text-xs font-bold tracking-[0.08em] text-[#C21A35] tabular-nums",
								children: "Pergunta 4 de 4 · Como você prefere pedir"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultantHeader, { prompt: "Para fechar seu diagnóstico: como você prefere pedir hoje?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto mt-8 grid max-w-2xl gap-4",
								role: "radiogroup",
								"aria-label": "Preferência de pedido",
								children: NOVIDAS_Q4_OPTIONS.map((opt) => {
									const active = answers.packIntent === opt.value;
									const isMix = opt.value === "mix-3";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": active,
										onClick: () => pickQ4(opt.value),
										className: `group flex flex-col gap-4 rounded-3xl border p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] sm:flex-row sm:items-center sm:p-6 ${isMix ? "border-2 border-[#C21A35] bg-white shadow-[0_10px_28px_rgb(194_26_53_/_0.09)]" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/60"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "size-20 shrink-0 overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
													src: isMix ? "/croca/embalagens/mix-3-sabores.webp?v=3" : "/croca/embalagens/leite.webp?v=3",
													alt: opt.title,
													fallbackTitle: opt.title,
													width: 180,
													height: 180,
													className: "size-full object-contain"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex-1",
												children: [
													opt.highlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-extrabold tracking-[0.06em] text-[#1E7A4C]",
														children: [opt.highlight, " · 750 g · Correios Grátis"]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mt-1 block text-base font-extrabold text-[#3A1D18] sm:text-lg",
														children: opt.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-sm leading-relaxed text-[#6E5650]",
														children: opt.subtitle
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden text-lg font-bold text-[#C21A35] sm:inline-block",
												"aria-hidden": "true",
												children: "→"
											})
										]
									}, opt.value);
								})
							})
						]
					}),
					step === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-14 text-center sm:px-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex size-16 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-3.5 shadow-sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/croca/symbol.svg",
									alt: "",
									width: "36",
									height: "36",
									className: "size-full object-contain"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Diagnóstico sensorial"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
								children: "Montando sua combinação Crocá…"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 w-full space-y-3 text-left",
								"aria-live": "polite",
								children: NOVIDAS_ANALYSIS_STEPS.map((label, idx) => {
									const done = analysisDoneCount > idx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: `flex items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-sm transition-all duration-300 ${done ? "border-[#1E7A4C]/30 bg-white font-semibold text-[#3A1D18] shadow-xs" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#7D6660]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors ${done ? "bg-[#1E7A4C] text-white" : "border border-[#DFC9BE] bg-white text-[#7D6660]"}`,
											"aria-hidden": "true",
											children: done ? "✓" : idx + 1
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
									}, label);
								})
							})
						]
					}),
					step === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mx-auto max-w-[1160px] px-4 pb-10 pt-8 sm:px-6 md:pb-14 md:pt-12",
							"aria-labelledby": "novidas-result-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-2xl text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-extrabold tracking-[0.08em] text-[#1E7A4C]",
									children: [result.compatibilityPct, "% de compatibilidade com seu paladar"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									id: "novidas-result-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									children: [
										"Sua combinação nº 1 é o",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: result.primary.name
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 grid items-stretch gap-6 rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_12px_32px_rgb(58_29_24_/_0.06)] sm:p-8 lg:grid-cols-[0.95fr_1.15fr] lg:gap-10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-between rounded-2xl border border-[#F3E6DE] bg-[#FFF8F1] p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-xs font-semibold text-[#7D6660]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#C21A35]",
												children: "Sabor recomendado"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pacote selado 250 g" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mx-auto my-4 aspect-square w-full max-w-[320px]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: result.primary.image,
												alt: result.primary.name,
												fallbackTitle: result.primary.name,
												width: 700,
												height: 700,
												loading: "eager",
												className: "size-full object-contain"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-center text-xs italic text-[#6E5650]",
											children: result.primary.tastingNote
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-[#1E7A4C]",
													children: [result.compatibilityPct, "% compatível"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Morango inteiro liofilizado" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Validade impressa no rótulo" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-2.5 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
											children: result.primary.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm font-semibold text-[#C21A35]",
											children: result.primary.tagline
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-4 text-[15px] leading-relaxed text-[#3A1D18] sm:text-base",
											children: result.personalizedExplanation
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2.5 text-sm leading-relaxed text-[#6E5650]",
											children: result.momentNote
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-6 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4 sm:p-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-3xl font-extrabold text-[#C21A35]",
														children: formatBRL(singlePix.total)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-[#3A1D18]",
														children: "no Pix (15% OFF · PRIMEIRA15)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#7D6660] line-through",
														children: formatBRL(primaryKit.price)
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1.5 text-xs text-[#523E39] tabular-nums sm:text-[13px]",
												children: [
													"Preço normal ",
													formatBRL(primaryKit.price),
													" · economia de ",
													formatBRL(singlePix.discount),
													" na 1ª compra no Pix · ou",
													" ",
													MAX_INSTALLMENTS,
													"x de ",
													formatBRL(singleCard.installment),
													" no cartão"
												]
											})]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3E6DE] pt-4 text-xs text-[#6E5650]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Quer montar um mix com 3 sabores abaixo?" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => advanceStep(1, 480),
											className: "font-bold text-[#C21A35] underline-offset-4 hover:underline",
											children: "Refazer diagnóstico"
										})]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "border-t border-[#EFDFD6] bg-[#FDEEF0] py-12 md:py-16",
							"aria-labelledby": "novidas-mix-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto max-w-[1040px] px-4 sm:px-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl border-2 border-[#1E7A4C] bg-white p-5 shadow-[0_14px_36px_rgb(30_122_76_/_0.12)] sm:p-8",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold tracking-[0.06em] text-[#1E7A4C]",
												children: "Mix personalizado · 3 sabores"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold tabular-nums text-[#6E5650]",
												children: "3 pacotes · 750 g"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											id: "novidas-mix-title",
											className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
											children: [
												"Seu Mix Recomendado",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
													className: "font-['Lora',Georgia,serif] font-semibold italic text-[#1E7A4C]",
													children: "com 3 sabores"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-[#523E39]",
											children: "Unimos o seu sabor principal a 2 sabores complementares para o seu paladar. Clique em qualquer pacote para trocar entre os 7 sabores da loja."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-5 rounded-2xl border border-[#1E7A4C]/25 bg-[#1E7A4C]/[0.06] p-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-extrabold text-[#1E7A4C] sm:text-sm",
												children: "Correios Grátis para todo o Brasil em qualquer pedido · Opções SEDEX e Expresso disponíveis no checkout"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3",
											children: mixSlots.map((kitId, idx) => {
												const prof = getFlavorProfile(kitId);
												const isEditing = editingSlotIdx === idx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setEditingSlotIdx(isEditing ? null : idx),
													"aria-expanded": isEditing,
													className: `flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all sm:flex-col sm:text-center ${isEditing ? "border-[#C21A35] bg-[#FDEEF0]/50 ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] bg-[#FFF8F1] hover:border-[#C21A35]/60"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "size-20 shrink-0 overflow-hidden rounded-xl bg-white p-2 sm:size-28",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
															src: prof.image,
															alt: prof.name,
															fallbackTitle: prof.shortName,
															width: 240,
															height: 240,
															className: "size-full object-contain"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "block text-[11px] font-bold text-[#7D6660]",
																children: idx === 0 ? "1 · Sabor Principal" : `${idx + 1} · Complementar`
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mt-0.5 block text-sm font-extrabold text-[#3A1D18]",
																children: prof.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "mt-1 inline-block text-xs font-bold text-[#C21A35]",
																children: isEditing ? "Fechar seletor" : "Trocar sabor"
															})
														]
													})]
												}, `${idx}-${kitId}`);
											})
										}),
										editingSlotIdx !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs font-extrabold text-[#3A1D18] sm:text-sm",
													children: [
														"Escolha qual dos 7 sabores colocar no pacote ",
														editingSlotIdx + 1,
														":"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setEditingSlotIdx(null),
													className: "text-xs font-bold text-[#6E5650] hover:text-[#3A1D18]",
													children: "Fechar"
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7",
												children: FLAVOR_PROFILES.map((flavor) => {
													const selected = mixSlots[editingSlotIdx] === flavor.kitId;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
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
														className: `flex flex-col items-center rounded-xl border bg-white p-2 text-center transition-all ${selected ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "size-14",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
																src: flavor.image,
																alt: flavor.shortName,
																fallbackTitle: flavor.shortName,
																width: 120,
																height: 120,
																className: "size-full object-contain"
															})
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1.5 text-[11px] font-bold leading-tight text-[#3A1D18]",
															children: flavor.shortName
														})]
													}, flavor.kitId);
												})
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-7 border-t border-[#F3E6DE] pt-6 text-center",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-3xl font-extrabold text-[#1E7A4C] sm:text-4xl",
															children: formatBRL(mixSummary.total)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-bold text-[#3A1D18]",
															children: "no Pix (15% OFF · PRIMEIRA15)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm text-[#7D6660] line-through",
															children: formatBRL(mixSummary.subtotal)
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-xs text-[#6E5650] tabular-nums sm:text-sm",
													children: [
														"Preço normal dos 3 pacotes: ",
														formatBRL(mixSummary.subtotal),
														" · economia de ",
														formatBRL(mixSummary.discount),
														" na 1ª compra no Pix · ou",
														" ",
														MAX_INSTALLMENTS,
														"x de ",
														formatBRL(mixCardSummary.installment),
														" no cartão"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => openHumanizedDrawerWith(mixCartItems),
													className: "mt-5 inline-flex h-14 w-full max-w-xl items-center justify-center rounded-full bg-[#1E7A4C] px-7 text-sm font-extrabold tracking-[0.02em] text-white shadow-[0_12px_28px_rgb(30_122_76_/_0.28)] transition-all hover:bg-[#16623C] active:scale-[0.99] sm:text-base",
													children: [
														"Garantir meu mix de 3 sabores — ",
														formatBRL(mixSummary.total),
														" no Pix"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => openHumanizedDrawerWith([{
															id: result.primary.kitId,
															qty: 1
														}]),
														className: "text-sm font-bold text-[#6E5650] underline decoration-[#D8C1B6] underline-offset-4 transition-colors hover:text-[#C21A35] hover:decoration-[#C21A35]",
														children: [
															"Levar apenas 1 pacote de ",
															result.primary.name,
															" (",
															formatBRL(singlePix.total),
															" no Pix · normal ",
															formatBRL(primaryKit.price),
															")"
														]
													})
												})
											]
										})
									]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-18",
							"aria-labelledby": "novidas-process-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mx-auto max-w-[1160px] px-4 sm:px-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "aspect-video w-full overflow-hidden lg:aspect-[4/3]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												ref: processVideoRef,
												src: activePillar.videoSrc,
												poster: activePillar.poster,
												autoPlay: true,
												muted: processMuted,
												playsInline: true,
												loop: true,
												preload: "metadata",
												"aria-label": `Processo Crocá: ${activePillar.title}`,
												className: "size-full object-cover"
											}, activePillar.videoSrc)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#FDEEF0]",
												children: [
													activePillar.step,
													" · ",
													activePillar.title
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setProcessMuted((m) => !m),
												className: "rounded-full border border-white/20 px-3 py-1 font-bold text-[#FFF8F1] hover:bg-white/10",
												children: processMuted ? "Ouvir vídeo" : "Som ligado"
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
											children: "Processo de liofilização"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											id: "novidas-process-title",
											className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-4xl",
											style: { textWrap: "balance" },
											children: [
												"Morango inteiro de verdade,",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
													className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
													children: "crocante sem cozinhar"
												}),
												"."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-6 space-y-2.5",
											children: NOVIDAS_LYOPHILIZATION_PILLARS.map((pillar, idx) => {
												const active = idx === activePillarIdx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setActivePillarIdx(idx),
													"aria-pressed": active,
													className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${active ? "border-[#F4A6B1]/60 bg-white/12 text-white" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${active ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
														children: pillar.step
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "block text-sm font-extrabold text-white",
														children: pillar.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75",
														children: pillar.description
													})] })]
												}, pillar.step);
											})
										})
									] })]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "bg-white py-14 md:py-16",
							"aria-labelledby": "novidas-transparency-title",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-[1160px] px-4 sm:px-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mx-auto max-w-2xl text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
												children: "Transparência Crocá"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												id: "novidas-transparency-title",
												className: "mt-2 text-2xl font-extrabold text-[#3A1D18] sm:text-3xl",
												children: "O que você recebe em cada pacote."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-xs text-[#6E5650] sm:text-sm",
												children: "Processo de liofilização real, rotulagem completa no pacote e direitos garantidos pelo Código de Defesa do Consumidor."
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-8 grid gap-5 md:grid-cols-3",
										children: BRAND_TRANSPARENCY_PILLARS.map((pillar) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-extrabold uppercase tracking-wider text-[#C21A35]",
													children: [
														pillar.num,
														" · ",
														pillar.tag
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "mt-2 text-base font-extrabold text-[#3A1D18]",
													children: pillar.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 text-sm leading-relaxed text-[#6E5650]",
													children: pillar.description
												})
											]
										}, pillar.num))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-10 grid gap-3 border-t border-[#EFDFD6] pt-8 text-center text-xs text-[#523E39] sm:grid-cols-3 sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "block font-extrabold text-[#3A1D18]",
													children: "Despacho em até 24 h úteis"
												}),
												"Saindo de ",
												DISPATCH_ORIGIN,
												" com código de rastreio"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block font-extrabold text-[#3A1D18]",
												children: "Pagamento seguro"
											}), "Pix com 15% OFF na 1ª compra (PRIMEIRA15) ou Cartão em até 5x"] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "block font-extrabold text-[#3A1D18]",
													children: "Arrependimento garantido (CDC)"
												}),
												"7 dias corridos após o recebimento —",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: "/garantia",
													className: "font-semibold text-[#C21A35] underline underline-offset-2",
													children: "ver política"
												})
											] })
										]
									})
								]
							})
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-[#3A1D18] text-[#FFF8F1]/85",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
								children: "Fale conosco"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-3 space-y-1.5 text-xs text-[#FFF8F1]/80",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Vendas:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: COMPANY_INFO.salesPhoneHref,
										className: "font-semibold text-white hover:underline",
										children: COMPANY_INFO.salesPhone
									}),
									" ",
									"· Telefone:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: COMPANY_INFO.landlinePhoneHref,
										className: "font-semibold text-white hover:underline",
										children: COMPANY_INFO.landlinePhone
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"E-mail:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${COMPANY_INFO.supportEmail}`,
										className: "underline hover:text-white",
										children: COMPANY_INFO.supportEmail
									}),
									" ",
									"·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: `mailto:${COMPANY_INFO.adminEmail}`,
										className: "underline hover:text-white",
										children: COMPANY_INFO.adminEmail
									})
								] })]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
								children: "Endereço"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs leading-relaxed text-[#FFF8F1]/80",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-white",
										children: COMPANY_INFO.distributionLabel
									}),
									" · ",
									COMPANY_INFO.districtLabel,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									COMPANY_INFO.streetAddress,
									" · ",
									COMPANY_INFO.physicalStoreNote
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
								children: "Pague com & Compra segura"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs leading-relaxed text-[#FFF8F1]/80",
								children: [
									"Pix (com desconto no pedido) · Cartão (",
									COMPANY_INFO.paymentBrands.join(", "),
									")",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Site protegido com certificado SSL"
								]
							})] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 flex flex-col gap-2 border-t border-white/15 pt-5 text-xs text-[#FFF8F1]/65 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"© 2026 ",
							COMPANY_INFO.brandName,
							" | ",
							COMPANY_INFO.legalName,
							" - ",
							COMPANY_INFO.cnpjFormatted,
							" | Todos os direitos reservados"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "flex flex-wrap gap-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/garantia",
									className: "underline hover:text-white",
									children: "Trocas e devoluções"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/termos-e-condicoes",
									className: "underline hover:text-white",
									children: "Termos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/politica-de-privacidade",
									className: "underline hover:text-white",
									children: "Privacidade"
								})
							]
						})]
					})]
				})
			}),
			drawerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex justify-end bg-[#1D0B08]/55 backdrop-blur-xs",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "novidas-drawer-title",
				onClick: (e) => {
					if (e.target === e.currentTarget) setDrawerOpen(false);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full w-full max-w-md flex-col bg-[#FFF8F1] shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4 border-b border-[#EFDFD6] bg-white px-5 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold text-[#C21A35]",
								children: "Resumo do seu pedido"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "novidas-drawer-title",
								className: "mt-0.5 text-lg font-extrabold text-[#3A1D18]",
								children: "Seu momento Crocá está quase pronto!"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setDrawerOpen(false),
								"aria-label": "Fechar sacola",
								className: "inline-flex size-9 items-center justify-center rounded-full text-[#3A1D18] hover:bg-[#FDEEF0]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									width: "20",
									height: "20",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "2.2",
									strokeLinecap: "round",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6L6 18" })
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-b border-[#EFDFD6] bg-[#FDEEF0]/60 px-5 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold text-[#1E7A4C]",
								children: "Correios Grátis (Envio Econômico) para todo o Brasil em qualquer pedido."
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[11px] text-[#6E5650]",
								children: "SEDEX e Expresso também disponíveis como opções pagas no checkout."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 space-y-5 overflow-y-auto px-5 py-5",
							children: [
								drawerPixSummary.lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#EFDFD6] bg-white p-6 text-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-semibold text-[#523E39]",
										children: "Sua sacola está vazia."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleDrawerAddFlavor(result.primary.kitId),
										className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white",
										children: ["Adicionar ", result.primary.name]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-3",
									children: drawerPixSummary.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-center gap-3.5 rounded-2xl border border-[#EFDFD6] bg-white p-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "size-15 shrink-0 overflow-hidden rounded-xl bg-[#FFF8F1] p-1",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
													src: line.kit.image,
													alt: line.kit.title,
													fallbackTitle: line.kit.title,
													width: 120,
													height: 120,
													className: "size-full object-contain"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0 flex-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "truncate text-sm font-extrabold text-[#3A1D18]",
													children: ["Crocá ", line.kit.title]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-[#7D6660] tabular-nums",
													children: ["250 g · ", formatBRL(line.kit.price)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleDrawerSetQty(line.id, line.qty - 1),
														"aria-label": `Diminuir ${line.kit.title}`,
														className: "inline-flex size-7 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
														children: "−"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-6 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]",
														children: line.qty
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => handleDrawerSetQty(line.id, Math.min(20, line.qty + 1)),
														"aria-label": `Aumentar ${line.kit.title}`,
														className: "inline-flex size-7 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
														children: "+"
													})
												]
											})
										]
									}, line.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold text-[#6E5650]",
									children: "Adicionar mais um sabor (250 g):"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex flex-wrap gap-1.5",
									children: FLAVOR_PROFILES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => handleDrawerAddFlavor(f.kitId),
										className: "rounded-lg border border-[#EFDFD6] bg-white px-2.5 py-1 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
										children: ["+ ", f.shortName]
									}, f.kitId))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-[#EFDFD6] bg-white p-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "novidas-drawer-cep",
											className: "block text-xs font-extrabold text-[#3A1D18]",
											children: "Calcular prazo de entrega pelo CEP"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "novidas-drawer-cep",
											type: "text",
											inputMode: "numeric",
											placeholder: "00000-000",
											value: cep,
											onChange: (e) => setCep(formatCepMask(e.target.value)),
											className: "mt-2 h-10 w-full rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-3.5 text-sm font-semibold tabular-nums text-[#3A1D18] outline-none focus:border-[#C21A35] focus:bg-white"
										}),
										cepInfo.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-[#6E5650]",
											children: "Consultando prazo…"
										}),
										cepInfo.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs font-semibold text-[#C21A35]",
											children: "CEP não localizado. Você poderá ajustar no checkout."
										}),
										cepInfo.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 space-y-1.5",
											children: [cepInfo.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#1E7A4C]",
												children: [
													"Entrega para ",
													cepInfo.city,
													" - ",
													cepInfo.uf
												]
											}), SHIPPING_METHODS.map((m) => {
												const active = shippingMethod === m.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setShippingMethod(m.id),
													className: `flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${active ? "border-[#C21A35] bg-[#FDEEF0]/50" : "border-[#EFDFD6] bg-[#FFF8F1]/60"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "block font-bold text-[#3A1D18]",
														children: m.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#6E5650]",
														children: m.eta
													})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: `tabular-nums ${m.price === 0 ? "text-[#1E7A4C]" : "text-[#3A1D18]"}`,
														children: m.price === 0 ? "Grátis" : formatBRL(m.price)
													})]
												}, m.id);
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-[#EFDFD6] bg-white px-5 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5 text-xs tabular-nums",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-[#523E39]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Subtotal (",
											drawerPixSummary.count,
											" ",
											drawerPixSummary.count === 1 ? "pacote" : "pacotes",
											")"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(drawerPixSummary.subtotal) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between text-[#1E7A4C]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cupom PRIMEIRA15 (15% OFF Pix)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold",
											children: ["− ", formatBRL(drawerPixSummary.discount)]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between border-t border-[#F3E6DE] pt-2 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "font-extrabold text-[#3A1D18]",
											children: "Total no Pix"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-xl font-extrabold text-[#C21A35]",
											children: formatBRL(drawerPixSummary.total)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-right text-[11px] text-[#6E5650]",
										children: [
											"ou ",
											MAX_INSTALLMENTS,
											"x de ",
											formatBRL(drawerCardSummary.installment),
											" no cartão"
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: drawerItems.length === 0,
								onClick: handleGoCheckout,
								className: "mt-4 inline-flex h-13 w-full items-center justify-center rounded-full bg-[#1E7A4C] px-6 text-sm font-extrabold text-white shadow-md transition-colors hover:bg-[#16623C] disabled:opacity-45",
								children: "Finalizar meu pedido agora →"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { NovidasFunnelPage as component };
