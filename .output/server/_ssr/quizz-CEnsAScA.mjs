import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, S as setQty, _ as loadCart, c as SHIPPING_METHODS, f as formatBRL, i as FREE_SHIPPING_MIN, l as addItem, m as isValidCep, o as MAX_INSTALLMENTS, r as DISPATCH_ORIGIN, x as saveCart } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { i as STORE_REVIEWS_SUMMARY, r as STORE_REVIEWS } from "./catalog-Dk2xhBSZ.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as openStoreCart, i as ensureStoreCartAssets, n as StoreChrome, t as ProductImage } from "./StoreChrome-CdcPArHm.mjs";
import { a as HOME_FAQS, c as HOME_SENSATIONS, d as computeQuizRecommendation, f as getFlavorKit, i as HOME_COMPARISON_ROWS, l as OCCASION_OPTIONS, n as FLAVOR_PROFILES, o as HOME_OCCASIONS, p as getFlavorProfile, r as HERO_MEDIA_SLIDES, s as HOME_PROCESS_STEPS, t as CHOCOLATE_OPTIONS, u as SUGAR_OPTIONS } from "./quizz-DRfMBv7o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quizz-CEnsAScA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/quizz.tsx?tsr-split=component";
function formatCepMask(raw) {
	const digits = raw.replace(/\D/g, "").slice(0, 8);
	if (digits.length <= 5) return digits;
	return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
function FiveStars({ className = "size-3.5" }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "inline-flex items-center gap-0.5 text-[#C21A35]",
		"aria-hidden": "true",
		"data-tsd-source": "/src/routes/quizz.tsx:74:5",
		children: Array.from({ length: 5 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			className,
			viewBox: "0 0 20 20",
			fill: "currentColor",
			"data-tsd-source": "/src/routes/quizz.tsx:76:9",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.176 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z",
				"data-tsd-source": "/src/routes/quizz.tsx:77:11"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this)
		}, idx, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 24
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 10
	}, this);
}
function QuizzFunnelPage() {
	const navigate = useNavigate();
	const funnelTopRef = (0, import_react.useRef)(null);
	const heroVideoRef = (0, import_react.useRef)(null);
	const sensationVideoRef = (0, import_react.useRef)(null);
	const processVideoRef = (0, import_react.useRef)(null);
	const [stage, setStage] = (0, import_react.useState)("entrada");
	const [heroSlideIdx, setHeroSlideIdx] = (0, import_react.useState)(0);
	const [heroMuted, setHeroMuted] = (0, import_react.useState)(true);
	const [sensationMuted, setSensationMuted] = (0, import_react.useState)(true);
	const [processStepIdx, setProcessStepIdx] = (0, import_react.useState)(0);
	const [processMuted, setProcessMuted] = (0, import_react.useState)(true);
	const [answers, setAnswers] = (0, import_react.useState)({
		chocolate: null,
		occasion: null,
		sugar: null
	});
	const [showAllFlavors, setShowAllFlavors] = (0, import_react.useState)(false);
	const [customMixIds, setCustomMixIds] = (0, import_react.useState)([
		"croca-leite",
		"croca-rubi",
		"croca-limao"
	]);
	const [editingSlot, setEditingSlot] = (0, import_react.useState)(null);
	const [selectedItems, setSelectedItems] = (0, import_react.useState)([{
		id: "croca-leite",
		qty: 1
	}]);
	const [cep, setCep] = (0, import_react.useState)("");
	const [cepLookup, setCepLookup] = (0, import_react.useState)({ status: "idle" });
	const [selectedShip, setSelectedShip] = (0, import_react.useState)("correios-gratis");
	const [bagAddedToast, setBagAddedToast] = (0, import_react.useState)(false);
	const recommendation = (0, import_react.useMemo)(() => computeQuizRecommendation(answers), [answers]);
	(0, import_react.useEffect)(() => {
		const [m0, m1, m2] = recommendation.mix;
		if (m0 && m1 && m2) setCustomMixIds([
			m0.kitId,
			m1.kitId,
			m2.kitId
		]);
	}, [recommendation]);
	(0, import_react.useEffect)(() => {
		ensureStoreCartAssets();
		const saved = loadCart();
		if (saved.cep && isValidCep(saved.cep)) setCep(formatCepMask(saved.cep));
	}, []);
	(0, import_react.useEffect)(() => {
		const clean = cep.replace(/\D/g, "");
		if (!isValidCep(clean)) {
			setCepLookup({ status: "idle" });
			return;
		}
		let cancelled = false;
		setCepLookup({ status: "loading" });
		fetch(`https://viacep.com.br/ws/${clean}/json/`).then((r) => r.json()).then((data) => {
			if (cancelled) return;
			if (!data || data.erro) {
				setCepLookup({ status: "error" });
				return;
			}
			setCepLookup({
				status: "ok",
				city: data.localidade || "",
				uf: data.uf || ""
			});
		}).catch(() => {
			if (!cancelled) setCepLookup({ status: "ok" });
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
	}, [processStepIdx, processMuted]);
	const scrollToFunnel = () => {
		funnelTopRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const goStage = (next) => {
		setStage(next);
		requestAnimationFrame(() => scrollToFunnel());
	};
	const handleSelectChocolate = (value) => {
		setAnswers((prev) => ({
			...prev,
			chocolate: value
		}));
	};
	const handleSelectOccasion = (value) => {
		setAnswers((prev) => ({
			...prev,
			occasion: value
		}));
	};
	const handleSelectSugar = (value) => {
		setAnswers((prev) => ({
			...prev,
			sugar: value
		}));
	};
	const handleRevealRecommendation = () => {
		const rec = computeQuizRecommendation(answers);
		const [m0, m1, m2] = rec.mix;
		if (m0 && m1 && m2) setCustomMixIds([
			m0.kitId,
			m1.kitId,
			m2.kitId
		]);
		setSelectedItems([{
			id: rec.primary.kitId,
			qty: 1
		}]);
		goStage("recomendacao");
	};
	const handleChooseSingleToFinish = (kitId) => {
		setSelectedItems([{
			id: kitId,
			qty: 1
		}]);
		goStage("finalizacao");
	};
	const handleChooseMixToFinish = () => {
		let nextItems = [];
		for (const id of customMixIds) nextItems = addItem(nextItems, id, 1);
		setSelectedItems(nextItems);
		goStage("finalizacao");
	};
	const handleUpgradeSelectionTo3Pack = () => {
		let next = [...selectedItems];
		const currentCount = summarize(next).count;
		const needed = Math.max(0, 3 - currentCount);
		const candidates = [
			...customMixIds,
			"croca-rubi",
			"croca-limao",
			"croca-leite"
		].filter((id) => !next.some((item) => item.id === id));
		for (let i = 0; i < needed; i++) {
			const pick = candidates[i] ?? customMixIds[i % customMixIds.length] ?? "croca-rubi";
			next = addItem(next, pick, 1);
		}
		setSelectedItems(next);
	};
	const commitToRealStoreCart = (mode) => {
		if (selectedItems.length === 0) return;
		const existing = loadCart();
		const cleanCep = cep.replace(/\D/g, "");
		const nextCart = {
			...existing,
			items: selectedItems,
			coupon: existing.recovery ? null : "PRIMEIRA15",
			cep: isValidCep(cleanCep) ? cleanCep : existing.cep,
			pix: null
		};
		saveCart(nextCart);
		try {
			sessionStorage.setItem("ps-checkout-shipping-v1", selectedShip);
		} catch {}
		const count = summarize(nextCart.items).count;
		window.dispatchEvent(new CustomEvent("croca:cart-updated", { detail: { count } }));
		window.__crocaCart?.sync?.();
		if (mode === "checkout") navigate({ to: "/checkout" });
		else {
			setBagAddedToast(true);
			setTimeout(() => setBagAddedToast(false), 1800);
			openStoreCart();
		}
	};
	const singlePrimaryPix = (0, import_react.useMemo)(() => summarize([{
		id: recommendation.primary.kitId,
		qty: 1
	}], { coupon: "PRIMEIRA15" }), [recommendation.primary.kitId]);
	const singlePrimaryCard = (0, import_react.useMemo)(() => summarize([{
		id: recommendation.primary.kitId,
		qty: 1
	}], {
		coupon: null,
		method: "card"
	}), [recommendation.primary.kitId]);
	const mixCartItems = (0, import_react.useMemo)(() => {
		let items = [];
		for (const id of customMixIds) items = addItem(items, id, 1);
		return items;
	}, [customMixIds]);
	const mixPixSummary = (0, import_react.useMemo)(() => summarize(mixCartItems, { coupon: "PRIMEIRA15" }), [mixCartItems]);
	const mixCardSummary = (0, import_react.useMemo)(() => summarize(mixCartItems, {
		coupon: null,
		method: "card"
	}), [mixCartItems]);
	const finalPixSummary = (0, import_react.useMemo)(() => summarize(selectedItems, {
		coupon: "PRIMEIRA15",
		cep: isValidCep(cep) ? cep : null,
		shippingMethod: isValidCep(cep) ? selectedShip : null
	}), [
		selectedItems,
		cep,
		selectedShip
	]);
	const finalCardSummary = (0, import_react.useMemo)(() => summarize(selectedItems, {
		coupon: null,
		method: "card",
		cep: isValidCep(cep) ? cep : null,
		shippingMethod: isValidCep(cep) ? selectedShip : null
	}), [
		selectedItems,
		cep,
		selectedShip
	]);
	const activeHeroSlide = HERO_MEDIA_SLIDES[heroSlideIdx] ?? HERO_MEDIA_SLIDES[0];
	const activeProcessStep = HOME_PROCESS_STEPS[processStepIdx] ?? HOME_PROCESS_STEPS[0];
	const stageStepNumber = stage === "entrada" ? 1 : stage === "diagnostico" ? 2 : stage === "recomendacao" ? 3 : 4;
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
	const toggleSensationSound = () => {
		const vid = sensationVideoRef.current;
		if (!vid) return;
		const nextMuted = !sensationMuted;
		vid.muted = nextMuted;
		if (!nextMuted) {
			vid.currentTime = 0;
			const p = vid.play();
			if (p) p.catch(() => {});
		}
		setSensationMuted(nextMuted);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreChrome, {
		activeNav: "quizz",
		"data-tsd-source": "/src/routes/quizz.tsx:350:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: funnelTopRef,
				className: "scroll-mt-20",
				"data-tsd-source": "/src/routes/quizz.tsx:352:7",
				children: [
					stage !== "entrada" && /* @__PURE__ */ (void 0)("div", {
						className: "border-b border-[#EFDFD6] bg-white",
						"data-tsd-source": "/src/routes/quizz.tsx:354:11",
						children: /* @__PURE__ */ (void 0)("div", {
							className: "mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6",
							"data-tsd-source": "/src/routes/quizz.tsx:355:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "flex items-center gap-3 text-xs font-semibold text-[#6E5650] sm:text-sm",
								"data-tsd-source": "/src/routes/quizz.tsx:356:15",
								children: [
									/* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => goStage(stage === "diagnostico" ? "entrada" : stage === "recomendacao" ? "diagnostico" : "recomendacao"),
										className: "inline-flex items-center gap-1.5 font-bold text-[#3A1D18] transition-colors hover:text-[#C21A35] whitespace-nowrap shrink-0",
										"data-tsd-source": "/src/routes/quizz.tsx:357:17",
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
											"data-tsd-source": "/src/routes/quizz.tsx:370:19",
											children: /* @__PURE__ */ (void 0)("path", {
												d: "M15 18l-6-6 6-6",
												"data-tsd-source": "/src/routes/quizz.tsx:371:21"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 299,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 298,
											columnNumber: 19
										}, this), "Voltar"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 297,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("span", {
										"aria-hidden": "true",
										className: "text-[#D8C1B6]",
										"data-tsd-source": "/src/routes/quizz.tsx:375:17",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 303,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("span", {
										className: "tabular-nums text-[#3A1D18]",
										"data-tsd-source": "/src/routes/quizz.tsx:376:17",
										children: [
											"Etapa ",
											stageStepNumber,
											" de 4"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 304,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("span", {
										"aria-hidden": "true",
										className: "hidden text-[#D8C1B6] sm:inline",
										"data-tsd-source": "/src/routes/quizz.tsx:379:17",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 307,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("span", {
										className: "hidden text-[#7D6660] sm:inline",
										"data-tsd-source": "/src/routes/quizz.tsx:380:17",
										children: stage === "diagnostico" ? "Diagnóstico de sabor" : stage === "recomendacao" ? "Sua combinação" : "Finalização do pedido"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 308,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 296,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "flex items-center gap-4",
								"data-tsd-source": "/src/routes/quizz.tsx:389:15",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "h-1.5 w-28 overflow-hidden rounded-full bg-[#F3E6DE] sm:w-40",
									"aria-hidden": "true",
									"data-tsd-source": "/src/routes/quizz.tsx:390:17",
									children: /* @__PURE__ */ (void 0)("div", {
										className: "h-full rounded-full bg-[#C21A35] transition-all duration-300",
										style: { width: `${stageStepNumber / 4 * 100}%` },
										"data-tsd-source": "/src/routes/quizz.tsx:391:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 315,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 314,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("button", {
									type: "button",
									onClick: () => {
										setShowAllFlavors(true);
										goStage("recomendacao");
									},
									className: "text-xs font-bold text-[#6E5650] underline-offset-4 transition-colors hover:text-[#C21A35] hover:underline whitespace-nowrap shrink-0",
									"data-tsd-source": "/src/routes/quizz.tsx:396:17",
									children: "Ver os 7 sabores"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 319,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 313,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 295,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 294,
						columnNumber: 33
					}, this),
					stage === "entrada" && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-16",
						"aria-labelledby": "quizz-hero-title",
						"data-tsd-source": "/src/routes/quizz.tsx:415:11",
						children: /* @__PURE__ */ (void 0)("div", {
							className: "grid items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
							"data-tsd-source": "/src/routes/quizz.tsx:416:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "flex flex-col justify-center",
								"data-tsd-source": "/src/routes/quizz.tsx:418:15",
								children: [
									/* @__PURE__ */ (void 0)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
										"data-tsd-source": "/src/routes/quizz.tsx:419:17",
										children: [
											/* @__PURE__ */ (void 0)("span", {
												className: "font-bold text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:420:19",
												children: "Experiência Crocá"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 337,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:421:19",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 338,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/quizz.tsx:422:19",
												children: "7 sabores de morango"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 339,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:423:19",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 340,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/quizz.tsx:424:19",
												children: "Pacote 250 g"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 341,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 336,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("h1", {
										id: "quizz-hero-title",
										className: "mt-3 text-[clamp(2.1rem,4.2vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#3A1D18]",
										style: { textWrap: "balance" },
										"data-tsd-source": "/src/routes/quizz.tsx:427:17",
										children: [
											"Você ainda não experimentou um",
											" ",
											/* @__PURE__ */ (void 0)("em", {
												className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:433:19",
												children: "morango assim"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 348,
												columnNumber: 19
											}, this),
											"."
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 344,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-4 max-w-xl text-base leading-relaxed text-[#523E39] sm:text-lg",
										"data-tsd-source": "/src/routes/quizz.tsx:439:17",
										children: "Uma combinação surpreendente: a crocância do morango inteiro liofilizado de verdade com a cobertura irresistível de chocolate."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 354,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-3 text-sm font-semibold text-[#3A1D18] sm:text-[15px]",
										"data-tsd-source": "/src/routes/quizz.tsx:443:17",
										children: "Em 20 segundos, nosso consultor indica o sabor (ou o mix de 3 pacotes) feito para o seu paladar."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 358,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
										"data-tsd-source": "/src/routes/quizz.tsx:447:17",
										children: [/* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => goStage("diagnostico"),
											className: "inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_10px_24px_rgb(194_26_53_/_0.28)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99] whitespace-nowrap shrink-0",
											"data-tsd-source": "/src/routes/quizz.tsx:448:19",
											children: ["Descobrir meu Crocá", /* @__PURE__ */ (void 0)("svg", {
												width: "18",
												height: "18",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.3",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:454:21",
												children: /* @__PURE__ */ (void 0)("path", {
													d: "M5 12h14M13 5l7 7-7 7",
													"data-tsd-source": "/src/routes/quizz.tsx:455:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 366,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 365,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 363,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => {
												setShowAllFlavors(true);
												goStage("recomendacao");
											},
											className: "inline-flex h-13 items-center justify-center rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] whitespace-nowrap shrink-0",
											"data-tsd-source": "/src/routes/quizz.tsx:459:19",
											children: "Já sei o que quero · ver 7 sabores"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 370,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 362,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#EFDFD6] pt-5 text-xs text-[#6E5650] sm:text-[13px]",
										"data-tsd-source": "/src/routes/quizz.tsx:472:17",
										children: [
											/* @__PURE__ */ (void 0)("a", {
												href: "#avaliacoes-quizz",
												className: "inline-flex items-center gap-1.5 font-semibold text-[#3A1D18] hover:text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:473:19",
												children: [
													/* @__PURE__ */ (void 0)(FiveStars, {
														className: "size-3.5",
														"data-tsd-source": "/src/routes/quizz.tsx:474:21"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 381,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("strong", {
														className: "font-extrabold tabular-nums",
														"data-tsd-source": "/src/routes/quizz.tsx:475:21",
														children: STORE_REVIEWS_SUMMARY.rating
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 382,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-[#6E5650]",
														"data-tsd-source": "/src/routes/quizz.tsx:476:21",
														children: [
															"(",
															STORE_REVIEWS_SUMMARY.shortCount,
															")"
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 383,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 380,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:478:19",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 385,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/quizz.tsx:479:19",
												children: "15% OFF no Pix (PRIMEIRA15)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 386,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:480:19",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 387,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/quizz.tsx:481:19",
												children: "Correios Grátis"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 388,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 379,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 335,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "flex flex-col",
								"data-tsd-source": "/src/routes/quizz.tsx:486:15",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_14px_36px_rgb(58_29_24_/_0.12)] lg:h-full",
									"data-tsd-source": "/src/routes/quizz.tsx:487:17",
									children: activeHeroSlide.type === "video" ? /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
										/* @__PURE__ */ (void 0)("video", {
											ref: heroVideoRef,
											src: activeHeroSlide.src,
											poster: activeHeroSlide.poster,
											autoPlay: true,
											muted: heroMuted,
											playsInline: true,
											loop: true,
											preload: "auto",
											"aria-label": activeHeroSlide.caption,
											className: "size-full object-cover",
											"data-tsd-source": "/src/routes/quizz.tsx:490:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 396,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent",
											"data-tsd-source": "/src/routes/quizz.tsx:502:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 397,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5",
											"data-tsd-source": "/src/routes/quizz.tsx:503:23",
											children: [/* @__PURE__ */ (void 0)("p", {
												className: "max-w-[75%] text-xs font-medium leading-snug text-[#FFF8F1] sm:text-sm",
												"data-tsd-source": "/src/routes/quizz.tsx:504:25",
												children: activeHeroSlide.caption
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 399,
												columnNumber: 25
											}, this), /* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: toggleHeroSound,
												"aria-pressed": !heroMuted,
												className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white whitespace-nowrap",
												"data-tsd-source": "/src/routes/quizz.tsx:507:25",
												children: [/* @__PURE__ */ (void 0)("svg", {
													width: "15",
													height: "15",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2",
													strokeLinecap: "round",
													strokeLinejoin: "round",
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/quizz.tsx:513:27",
													children: heroMuted ? /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("path", {
														d: "M11 5L6 9H2v6h4l5 4V5z",
														"data-tsd-source": "/src/routes/quizz.tsx:516:33"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 405,
														columnNumber: 33
													}, this), /* @__PURE__ */ (void 0)("path", {
														d: "M23 9l-6 6M17 9l6 6",
														"data-tsd-source": "/src/routes/quizz.tsx:517:33"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 406,
														columnNumber: 33
													}, this)] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 404,
														columnNumber: 42
													}, this) : /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("path", {
														d: "M11 5L6 9H2v6h4l5 4V5z",
														"data-tsd-source": "/src/routes/quizz.tsx:521:33"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 408,
														columnNumber: 33
													}, this), /* @__PURE__ */ (void 0)("path", {
														d: "M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14",
														"data-tsd-source": "/src/routes/quizz.tsx:522:33"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 409,
														columnNumber: 33
													}, this)] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 407,
														columnNumber: 37
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 403,
													columnNumber: 27
												}, this), heroMuted ? "Ouvir o estalo" : "Som ligado"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 402,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 398,
											columnNumber: 23
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 395,
										columnNumber: 55
									}, this) : /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
										/* @__PURE__ */ (void 0)(ProductImage, {
											src: activeHeroSlide.src,
											alt: activeHeroSlide.caption,
											fallbackTitle: "Crocá",
											width: 1e3,
											height: 1e3,
											loading: "eager",
											className: `size-full ${activeHeroSlide.id === "linha-completa" || activeHeroSlide.id === "mix-3" ? "bg-white object-contain p-4 sm:p-6" : "object-cover"}`,
											"data-tsd-source": "/src/routes/quizz.tsx:532:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 416,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent",
											"data-tsd-source": "/src/routes/quizz.tsx:545:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 417,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (void 0)("p", {
											className: "absolute inset-x-5 bottom-4 text-xs font-medium text-[#FFF8F1] sm:text-sm",
											"data-tsd-source": "/src/routes/quizz.tsx:546:23",
											children: activeHeroSlide.caption
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 418,
											columnNumber: 23
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 415,
										columnNumber: 27
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 394,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("div", {
									className: "mt-3 grid grid-cols-5 gap-2",
									role: "group",
									"aria-label": "Galeria de mídia Crocá",
									"data-tsd-source": "/src/routes/quizz.tsx:554:17",
									children: HERO_MEDIA_SLIDES.map((slide, idx) => {
										const active = idx === heroSlideIdx;
										return /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => setHeroSlideIdx(idx),
											"aria-label": `Visualizar: ${slide.label}`,
											"aria-current": active ? "true" : void 0,
											className: `relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`,
											"data-tsd-source": "/src/routes/quizz.tsx:558:23",
											children: [/* @__PURE__ */ (void 0)(ProductImage, {
												src: slide.thumb,
												alt: "",
												fallbackTitle: slide.label,
												width: 160,
												height: 160,
												className: "size-full object-cover",
												"data-tsd-source": "/src/routes/quizz.tsx:570:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 429,
												columnNumber: 25
											}, this), slide.type === "video" && /* @__PURE__ */ (void 0)("span", {
												className: "absolute inset-0 flex items-center justify-center bg-black/25 text-white",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:579:27",
												children: /* @__PURE__ */ (void 0)("svg", {
													width: "20",
													height: "20",
													viewBox: "0 0 24 24",
													fill: "currentColor",
													"data-tsd-source": "/src/routes/quizz.tsx:583:29",
													children: /* @__PURE__ */ (void 0)("path", {
														d: "M8 5v14l11-7z",
														"data-tsd-source": "/src/routes/quizz.tsx:584:31"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 432,
														columnNumber: 31
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 431,
													columnNumber: 29
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 430,
												columnNumber: 52
											}, this)]
										}, slide.id, true, {
											fileName: _jsxFileName,
											lineNumber: 428,
											columnNumber: 24
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 425,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 393,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 333,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 332,
						columnNumber: 33
					}, this),
					stage === "diagnostico" && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[960px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-diag-title",
						"data-tsd-source": "/src/routes/quizz.tsx:601:11",
						children: /* @__PURE__ */ (void 0)("div", {
							className: "rounded-3xl border border-[#EFDFD6] bg-white shadow-[0_12px_32px_rgb(58_29_24_/_0.06)]",
							"data-tsd-source": "/src/routes/quizz.tsx:602:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4 rounded-t-3xl sm:px-7",
								"data-tsd-source": "/src/routes/quizz.tsx:604:15",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "flex items-center gap-3",
									"data-tsd-source": "/src/routes/quizz.tsx:605:17",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2",
										"data-tsd-source": "/src/routes/quizz.tsx:606:19",
										children: /* @__PURE__ */ (void 0)("img", {
											src: "/croca/symbol.svg",
											alt: "",
											width: "28",
											height: "28",
											className: "size-full object-contain",
											"data-tsd-source": "/src/routes/quizz.tsx:607:21"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 451,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 450,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:609:19",
										children: [/* @__PURE__ */ (void 0)("h1", {
											id: "quizz-diag-title",
											className: "text-base font-extrabold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/quizz.tsx:610:21",
											children: "Consultor Crocá"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 454,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)("p", {
											className: "text-xs text-[#6E5650]",
											"data-tsd-source": "/src/routes/quizz.tsx:613:21",
											children: "Diagnóstico de sabor · 3 perguntas rápidas"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 457,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 453,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 449,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "text-xs font-semibold text-[#7D6660]",
									"data-tsd-source": "/src/routes/quizz.tsx:618:17",
									children: "Atendimento guiado · Sem compromisso"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 462,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 448,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "space-y-8 p-5 sm:p-8",
								"data-tsd-source": "/src/routes/quizz.tsx:624:15",
								children: [
									/* @__PURE__ */ (void 0)("div", {
										className: "space-y-4",
										"data-tsd-source": "/src/routes/quizz.tsx:626:17",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
											"data-tsd-source": "/src/routes/quizz.tsx:627:19",
											children: [/* @__PURE__ */ (void 0)("p", {
												className: "font-bold",
												"data-tsd-source": "/src/routes/quizz.tsx:628:21",
												children: "Vamos encontrar seu sabor ideal?"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 472,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-[#523E39]",
												"data-tsd-source": "/src/routes/quizz.tsx:629:21",
												children: ["Primeiro, me conta uma coisa: ", /* @__PURE__ */ (void 0)("strong", {
													className: "font-bold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/quizz.tsx:630:53",
													children: "qual tipo de chocolate você mais gosta?"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 474,
													columnNumber: 53
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 473,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 471,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											role: "radiogroup",
											"aria-label": "Qual tipo de chocolate você mais gosta?",
											"data-tsd-source": "/src/routes/quizz.tsx:634:19",
											children: CHOCOLATE_OPTIONS.map((opt) => {
												const active = answers.chocolate === opt.value;
												return /* @__PURE__ */ (void 0)("button", {
													type: "button",
													role: "radio",
													"aria-checked": active,
													onClick: () => handleSelectChocolate(opt.value),
													className: `group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
													"data-tsd-source": "/src/routes/quizz.tsx:638:25",
													children: [/* @__PURE__ */ (void 0)("div", {
														className: "size-14 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white p-1",
														"data-tsd-source": "/src/routes/quizz.tsx:650:27",
														children: /* @__PURE__ */ (void 0)(ProductImage, {
															src: opt.previewImage,
															alt: "",
															fallbackTitle: opt.label,
															width: 96,
															height: 96,
															className: "size-full object-contain",
															"data-tsd-source": "/src/routes/quizz.tsx:651:29"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 483,
															columnNumber: 29
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 482,
														columnNumber: 27
													}, this), /* @__PURE__ */ (void 0)("div", {
														className: "min-w-0 flex-1",
														"data-tsd-source": "/src/routes/quizz.tsx:660:27",
														children: [/* @__PURE__ */ (void 0)("div", {
															className: "flex items-center gap-2",
															"data-tsd-source": "/src/routes/quizz.tsx:661:29",
															children: [/* @__PURE__ */ (void 0)("span", {
																className: "inline-block size-2.5 shrink-0 rounded-full border border-black/15",
																style: { backgroundColor: opt.swatch },
																"aria-hidden": "true",
																"data-tsd-source": "/src/routes/quizz.tsx:662:31"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 487,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("span", {
																className: "text-sm font-extrabold text-[#3A1D18] sm:text-[15px]",
																"data-tsd-source": "/src/routes/quizz.tsx:667:31",
																children: opt.label
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 490,
																columnNumber: 31
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 486,
															columnNumber: 29
														}, this), /* @__PURE__ */ (void 0)("p", {
															className: "mt-0.5 text-xs leading-snug text-[#6E5650]",
															"data-tsd-source": "/src/routes/quizz.tsx:671:29",
															children: opt.hint
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 494,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 485,
														columnNumber: 27
													}, this)]
												}, opt.value, true, {
													fileName: _jsxFileName,
													lineNumber: 481,
													columnNumber: 26
												}, this);
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 478,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 470,
										columnNumber: 17
									}, this),
									answers.chocolate && /* @__PURE__ */ (void 0)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										"data-tsd-source": "/src/routes/quizz.tsx:681:19",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex justify-end",
												"data-tsd-source": "/src/routes/quizz.tsx:682:21",
												children: /* @__PURE__ */ (void 0)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													"data-tsd-source": "/src/routes/quizz.tsx:683:23",
													children: ["Prefiro: ", CHOCOLATE_OPTIONS.find((o) => o.value === answers.chocolate)?.label]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 504,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 503,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:688:21",
												children: /* @__PURE__ */ (void 0)("p", {
													"data-tsd-source": "/src/routes/quizz.tsx:689:23",
													children: ["Ótima escolha! E ", /* @__PURE__ */ (void 0)("strong", {
														className: "font-bold",
														"data-tsd-source": "/src/routes/quizz.tsx:690:42",
														children: "para qual ocasião você quer o Crocá?"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 511,
														columnNumber: 42
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 510,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 509,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Para qual ocasião você quer o Crocá?",
												"data-tsd-source": "/src/routes/quizz.tsx:694:21",
												children: OCCASION_OPTIONS.map((opt) => {
													const active = answers.occasion === opt.value;
													return /* @__PURE__ */ (void 0)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => handleSelectOccasion(opt.value),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														"data-tsd-source": "/src/routes/quizz.tsx:698:27",
														children: [/* @__PURE__ */ (void 0)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/quizz.tsx:710:29",
															children: opt.label
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 519,
															columnNumber: 29
														}, this), /* @__PURE__ */ (void 0)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															"data-tsd-source": "/src/routes/quizz.tsx:711:29",
															children: opt.hint
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 520,
															columnNumber: 29
														}, this)]
													}, opt.value, true, {
														fileName: _jsxFileName,
														lineNumber: 518,
														columnNumber: 26
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 515,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 502,
										columnNumber: 39
									}, this),
									answers.chocolate && answers.occasion && /* @__PURE__ */ (void 0)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										"data-tsd-source": "/src/routes/quizz.tsx:721:19",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex justify-end",
												"data-tsd-source": "/src/routes/quizz.tsx:722:21",
												children: /* @__PURE__ */ (void 0)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													"data-tsd-source": "/src/routes/quizz.tsx:723:23",
													children: ["Ocasião: ", OCCASION_OPTIONS.find((o) => o.value === answers.occasion)?.label]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 529,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 528,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:728:21",
												children: /* @__PURE__ */ (void 0)("p", {
													"data-tsd-source": "/src/routes/quizz.tsx:729:23",
													children: ["Último detalhe: ", /* @__PURE__ */ (void 0)("strong", {
														className: "font-bold",
														"data-tsd-source": "/src/routes/quizz.tsx:730:41",
														children: "você prefere tradicional ou Zero Açúcar & Vegano?"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 536,
														columnNumber: 41
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 535,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 534,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Preferência de açúcar",
												"data-tsd-source": "/src/routes/quizz.tsx:734:21",
												children: SUGAR_OPTIONS.map((opt) => {
													const active = answers.sugar === opt.value;
													return /* @__PURE__ */ (void 0)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => handleSelectSugar(opt.value),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														"data-tsd-source": "/src/routes/quizz.tsx:738:27",
														children: [/* @__PURE__ */ (void 0)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/quizz.tsx:750:29",
															children: opt.label
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 544,
															columnNumber: 29
														}, this), /* @__PURE__ */ (void 0)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															"data-tsd-source": "/src/routes/quizz.tsx:751:29",
															children: opt.hint
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 545,
															columnNumber: 29
														}, this)]
													}, opt.value, true, {
														fileName: _jsxFileName,
														lineNumber: 543,
														columnNumber: 26
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 540,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-col items-stretch justify-between gap-3 pt-4 sm:flex-row sm:items-center",
												"data-tsd-source": "/src/routes/quizz.tsx:757:21",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "text-xs text-[#6E5650]",
													"data-tsd-source": "/src/routes/quizz.tsx:758:23",
													children: "Você poderá trocar os sabores ou escolher qualquer um dos 7 na próxima tela."
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 551,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: handleRevealRecommendation,
													className: "inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold text-white shadow-[0_8px_22px_rgb(194_26_53_/_0.26)] transition-all hover:bg-[#A1152B] whitespace-nowrap shrink-0",
													"data-tsd-source": "/src/routes/quizz.tsx:761:23",
													children: ["Descobrir minha combinação", /* @__PURE__ */ (void 0)("svg", {
														width: "17",
														height: "17",
														viewBox: "0 0 24 24",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "2.3",
														strokeLinecap: "round",
														strokeLinejoin: "round",
														"aria-hidden": "true",
														"data-tsd-source": "/src/routes/quizz.tsx:767:25",
														children: /* @__PURE__ */ (void 0)("path", {
															d: "M5 12h14M13 5l7 7-7 7",
															"data-tsd-source": "/src/routes/quizz.tsx:768:27"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 557,
															columnNumber: 27
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 556,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 554,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 550,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 527,
										columnNumber: 59
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 468,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 446,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 445,
						columnNumber: 37
					}, this),
					stage === "recomendacao" && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-rec-title",
						"data-tsd-source": "/src/routes/quizz.tsx:783:11",
						children: [
							/* @__PURE__ */ (void 0)("div", {
								className: "mx-auto max-w-2xl text-center",
								"data-tsd-source": "/src/routes/quizz.tsx:784:13",
								children: [
									/* @__PURE__ */ (void 0)("p", {
										className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
										"data-tsd-source": "/src/routes/quizz.tsx:785:15",
										children: "Sua combinação"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 571,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (void 0)("h1", {
										id: "quizz-rec-title",
										className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
										style: { textWrap: "balance" },
										"data-tsd-source": "/src/routes/quizz.tsx:786:15",
										children: recommendation.headline
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 572,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
										"data-tsd-source": "/src/routes/quizz.tsx:793:15",
										children: recommendation.occasionTip
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 577,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 570,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mt-9 grid items-stretch gap-6 lg:grid-cols-2",
								"data-tsd-source": "/src/routes/quizz.tsx:799:13",
								children: [/* @__PURE__ */ (void 0)("article", {
									className: "flex flex-col justify-between rounded-3xl border border-[#EFDFD6] bg-white p-6 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									"data-tsd-source": "/src/routes/quizz.tsx:801:15",
									children: [/* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:802:17",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D6660]",
											"data-tsd-source": "/src/routes/quizz.tsx:803:19",
											children: [/* @__PURE__ */ (void 0)("span", {
												className: "font-bold text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:804:21",
												children: "Escolha individual · 1 pacote"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 588,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("span", {
												"data-tsd-source": "/src/routes/quizz.tsx:805:21",
												children: "Pacote selado 250 g"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 589,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 587,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("div", {
											className: "mt-4 grid items-center gap-5 sm:grid-cols-[0.95fr_1.15fr]",
											"data-tsd-source": "/src/routes/quizz.tsx:808:19",
											children: [/* @__PURE__ */ (void 0)("div", {
												className: "aspect-square w-full overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
												"data-tsd-source": "/src/routes/quizz.tsx:809:21",
												children: /* @__PURE__ */ (void 0)(ProductImage, {
													src: recommendation.primary.image,
													alt: recommendation.primary.name,
													fallbackTitle: recommendation.primary.name,
													width: 460,
													height: 460,
													className: "size-full object-contain",
													"data-tsd-source": "/src/routes/quizz.tsx:810:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 594,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 593,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("div", {
												"data-tsd-source": "/src/routes/quizz.tsx:819:21",
												children: [
													/* @__PURE__ */ (void 0)("h2", {
														className: "text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
														"data-tsd-source": "/src/routes/quizz.tsx:820:23",
														children: recommendation.primary.name
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 597,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-1 text-xs font-semibold text-[#C21A35]",
														"data-tsd-source": "/src/routes/quizz.tsx:823:23",
														children: recommendation.primary.tagline
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 600,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-3 text-sm leading-relaxed text-[#523E39]",
														"data-tsd-source": "/src/routes/quizz.tsx:826:23",
														children: recommendation.consultantReason
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 603,
														columnNumber: 23
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-2.5 text-xs italic text-[#7D6660]",
														"data-tsd-source": "/src/routes/quizz.tsx:829:23",
														children: recommendation.primary.tastingNote
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 606,
														columnNumber: 23
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 596,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 592,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 586,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "mt-6 border-t border-[#F3E6DE] pt-5",
										"data-tsd-source": "/src/routes/quizz.tsx:836:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
												"data-tsd-source": "/src/routes/quizz.tsx:837:19",
												children: [
													/* @__PURE__ */ (void 0)("span", {
														className: "text-3xl font-extrabold text-[#C21A35]",
														"data-tsd-source": "/src/routes/quizz.tsx:838:21",
														children: formatBRL(singlePrimaryPix.total)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 615,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-xs font-bold text-[#3A1D18]",
														"data-tsd-source": "/src/routes/quizz.tsx:841:21",
														children: "no Pix com PRIMEIRA15"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 618,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-xs text-[#7D6660] line-through",
														"data-tsd-source": "/src/routes/quizz.tsx:842:21",
														children: formatBRL(singlePrimaryCard.subtotal)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 619,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 614,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-xs text-[#6E5650] tabular-nums",
												"data-tsd-source": "/src/routes/quizz.tsx:846:19",
												children: [
													"Valor promocional ",
													formatBRL(getFlavorKit(recommendation.primary.kitId).price),
													" · ou ",
													MAX_INSTALLMENTS,
													"x de",
													" ",
													formatBRL(singlePrimaryCard.installment),
													" no cartão"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 623,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: () => handleChooseSingleToFinish(recommendation.primary.kitId),
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#3A1D18] bg-white px-6 text-sm font-extrabold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white",
												"data-tsd-source": "/src/routes/quizz.tsx:851:19",
												children: "Minha escolha · 1 pacote (250 g)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 628,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 613,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 585,
									columnNumber: 15
								}, this), /* @__PURE__ */ (void 0)("article", {
									className: "flex flex-col justify-between rounded-3xl border-2 border-[#C21A35] bg-[#FFF8F1] p-6 shadow-[0_12px_30px_rgb(194_26_53_/_0.1)] sm:p-7",
									"data-tsd-source": "/src/routes/quizz.tsx:862:15",
									children: [/* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:863:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-xs",
												"data-tsd-source": "/src/routes/quizz.tsx:864:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "font-extrabold text-[#C21A35]",
													"data-tsd-source": "/src/routes/quizz.tsx:865:21",
													children: "Mais escolhido · Mix 3 sabores"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 638,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "font-bold text-[#1E7A4C]",
													"data-tsd-source": "/src/routes/quizz.tsx:866:21",
													children: "750 g · Frete Grátis liberado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 639,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 637,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("h2", {
												className: "mt-2.5 text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
												"data-tsd-source": "/src/routes/quizz.tsx:869:19",
												children: "Monte seu mix com 3 sabores"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 642,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1.5 text-sm leading-relaxed text-[#523E39]",
												"data-tsd-source": "/src/routes/quizz.tsx:872:19",
												children: "Selecionamos 3 pacotes que conversam com o seu perfil. Toque em qualquer sabor abaixo se quiser trocar antes de continuar."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 645,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mt-4 grid grid-cols-3 gap-2.5",
												"data-tsd-source": "/src/routes/quizz.tsx:877:19",
												children: customMixIds.map((kitId, slotIdx) => {
													const prof = getFlavorProfile(kitId);
													const isEditing = editingSlot === slotIdx;
													return /* @__PURE__ */ (void 0)("button", {
														type: "button",
														onClick: () => setEditingSlot(isEditing ? null : slotIdx),
														"aria-expanded": isEditing,
														className: `flex flex-col items-center rounded-2xl border bg-white p-2.5 text-center transition-all ${isEditing ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"}`,
														"data-tsd-source": "/src/routes/quizz.tsx:882:25",
														children: [
															/* @__PURE__ */ (void 0)("div", {
																className: "aspect-square w-full max-w-[92px]",
																"data-tsd-source": "/src/routes/quizz.tsx:893:27",
																children: /* @__PURE__ */ (void 0)(ProductImage, {
																	src: prof.image,
																	alt: prof.name,
																	fallbackTitle: prof.shortName,
																	width: 140,
																	height: 140,
																	className: "size-full object-contain",
																	"data-tsd-source": "/src/routes/quizz.tsx:894:29"
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 656,
																	columnNumber: 29
																}, this)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 655,
																columnNumber: 27
															}, this),
															/* @__PURE__ */ (void 0)("span", {
																className: "mt-2 text-xs font-extrabold leading-tight text-[#3A1D18]",
																"data-tsd-source": "/src/routes/quizz.tsx:903:27",
																children: prof.shortName
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 658,
																columnNumber: 27
															}, this),
															/* @__PURE__ */ (void 0)("span", {
																className: "mt-0.5 text-[11px] font-semibold text-[#C21A35]",
																"data-tsd-source": "/src/routes/quizz.tsx:906:27",
																children: isEditing ? "Fechar" : "Trocar"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 661,
																columnNumber: 27
															}, this)
														]
													}, `${slotIdx}-${kitId}`, true, {
														fileName: _jsxFileName,
														lineNumber: 654,
														columnNumber: 26
													}, this);
												})
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 650,
												columnNumber: 19
											}, this),
											editingSlot !== null && /* @__PURE__ */ (void 0)("div", {
												className: "mt-3 rounded-2xl border border-[#EFDFD6] bg-white p-3",
												"data-tsd-source": "/src/routes/quizz.tsx:916:21",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/quizz.tsx:917:23",
													children: [
														"Escolha o sabor para o pacote ",
														editingSlot + 1,
														":"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 670,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)("div", {
													className: "mt-2 flex flex-wrap gap-1.5",
													"data-tsd-source": "/src/routes/quizz.tsx:920:23",
													children: FLAVOR_PROFILES.map((f) => {
														return /* @__PURE__ */ (void 0)("button", {
															type: "button",
															onClick: () => {
																setCustomMixIds((prev) => {
																	const copy = [...prev];
																	copy[editingSlot] = f.kitId;
																	return copy;
																});
																setEditingSlot(null);
															},
															className: `rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${customMixIds[editingSlot] === f.kitId ? "border-[#C21A35] bg-[#C21A35] text-white" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#3A1D18] hover:border-[#C21A35]"}`,
															"data-tsd-source": "/src/routes/quizz.tsx:924:29",
															children: f.shortName
														}, f.kitId, false, {
															fileName: _jsxFileName,
															lineNumber: 676,
															columnNumber: 28
														}, this);
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 673,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 669,
												columnNumber: 44
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 636,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "mt-6 border-t border-[#E8D4C9] pt-5",
										"data-tsd-source": "/src/routes/quizz.tsx:950:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
												"data-tsd-source": "/src/routes/quizz.tsx:951:19",
												children: [
													/* @__PURE__ */ (void 0)("span", {
														className: "text-3xl font-extrabold text-[#C21A35]",
														"data-tsd-source": "/src/routes/quizz.tsx:952:21",
														children: formatBRL(mixPixSummary.total)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 693,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-xs font-bold text-[#3A1D18]",
														"data-tsd-source": "/src/routes/quizz.tsx:955:21",
														children: "no Pix (3 pacotes · 750 g)"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 696,
														columnNumber: 21
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-xs text-[#7D6660] line-through",
														"data-tsd-source": "/src/routes/quizz.tsx:956:21",
														children: formatBRL(mixCardSummary.subtotal)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 697,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 692,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-xs text-[#523E39] tabular-nums",
												"data-tsd-source": "/src/routes/quizz.tsx:960:19",
												children: [
													/* @__PURE__ */ (void 0)("strong", {
														className: "font-bold text-[#1E7A4C]",
														"data-tsd-source": "/src/routes/quizz.tsx:961:21",
														children: ["Economize ", formatBRL(Math.max(0, mixCardSummary.subtotal - mixPixSummary.total))]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 702,
														columnNumber: 21
													}, this),
													" ",
													"· Frete grátis acima de ",
													formatBRL(FREE_SHIPPING_MIN),
													" · ou ",
													MAX_INSTALLMENTS,
													"x de",
													" ",
													formatBRL(mixCardSummary.installment),
													" no cartão"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 701,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: handleChooseMixToFinish,
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-colors hover:bg-[#A1152B]",
												"data-tsd-source": "/src/routes/quizz.tsx:968:19",
												children: "Quero este mix de 3 sabores"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 709,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 691,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 635,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 583,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mt-10 rounded-3xl border border-[#EFDFD6] bg-white p-6 sm:p-8",
								"data-tsd-source": "/src/routes/quizz.tsx:980:13",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
									"data-tsd-source": "/src/routes/quizz.tsx:981:15",
									children: [/* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:982:17",
										children: [/* @__PURE__ */ (void 0)("p", {
											className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
											"data-tsd-source": "/src/routes/quizz.tsx:983:19",
											children: "Linha completa de morango"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 720,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("h3", {
											className: "mt-1 text-xl font-extrabold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/quizz.tsx:984:19",
											children: "Ou conheça os outros 6 sabores"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 721,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 719,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "flex flex-wrap items-center gap-3",
										"data-tsd-source": "/src/routes/quizz.tsx:988:17",
										children: [/* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => setShowAllFlavors((v) => !v),
											className: "inline-flex h-10 items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-5 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] whitespace-nowrap shrink-0",
											"data-tsd-source": "/src/routes/quizz.tsx:989:19",
											children: showAllFlavors ? "Ocultar sabores" : "Conhecer os 7 sabores"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 726,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => goStage("diagnostico"),
											className: "text-xs font-bold text-[#6E5650] underline-offset-4 hover:text-[#C21A35] hover:underline whitespace-nowrap shrink-0",
											"data-tsd-source": "/src/routes/quizz.tsx:996:19",
											children: "Refazer diagnóstico"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 729,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 725,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 718,
									columnNumber: 15
								}, this), showAllFlavors && /* @__PURE__ */ (void 0)("div", {
									className: "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
									"data-tsd-source": "/src/routes/quizz.tsx:1007:17",
									children: FLAVOR_PROFILES.map((flavor) => {
										const kit = getFlavorKit(flavor.kitId);
										const pixUnit = summarize([{
											id: flavor.kitId,
											qty: 1
										}], { coupon: "PRIMEIRA15" }).total;
										return /* @__PURE__ */ (void 0)("article", {
											className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
											"data-tsd-source": "/src/routes/quizz.tsx:1012:23",
											children: [/* @__PURE__ */ (void 0)("div", {
												"data-tsd-source": "/src/routes/quizz.tsx:1016:25",
												children: [
													/* @__PURE__ */ (void 0)("div", {
														className: "aspect-square w-full overflow-hidden rounded-xl bg-white p-3",
														"data-tsd-source": "/src/routes/quizz.tsx:1017:27",
														children: /* @__PURE__ */ (void 0)(ProductImage, {
															src: flavor.image,
															alt: flavor.name,
															fallbackTitle: flavor.name,
															width: 320,
															height: 320,
															className: "size-full object-contain",
															"data-tsd-source": "/src/routes/quizz.tsx:1018:29"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 747,
															columnNumber: 29
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 746,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("div", {
														className: "mt-3 flex items-center justify-between gap-2 text-xs text-[#7D6660]",
														"data-tsd-source": "/src/routes/quizz.tsx:1027:27",
														children: [/* @__PURE__ */ (void 0)("span", {
															"data-tsd-source": "/src/routes/quizz.tsx:1028:29",
															children: "250 g"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 750,
															columnNumber: 29
														}, this), flavor.badge && /* @__PURE__ */ (void 0)("span", {
															className: "font-bold text-[#1E7A4C]",
															"data-tsd-source": "/src/routes/quizz.tsx:1029:46",
															children: flavor.badge
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 751,
															columnNumber: 46
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 749,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("h4", {
														className: "mt-1 text-base font-extrabold text-[#3A1D18]",
														"data-tsd-source": "/src/routes/quizz.tsx:1031:27",
														children: flavor.name
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 753,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("p", {
														className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
														"data-tsd-source": "/src/routes/quizz.tsx:1032:27",
														children: flavor.description
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 754,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 745,
												columnNumber: 25
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "mt-4 border-t border-[#EFDFD6] pt-3",
												"data-tsd-source": "/src/routes/quizz.tsx:1035:25",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex items-baseline gap-2 tabular-nums",
													"data-tsd-source": "/src/routes/quizz.tsx:1036:27",
													children: [
														/* @__PURE__ */ (void 0)("span", {
															className: "text-lg font-extrabold text-[#C21A35]",
															"data-tsd-source": "/src/routes/quizz.tsx:1037:29",
															children: formatBRL(pixUnit)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 759,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															className: "text-[11px] font-semibold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/quizz.tsx:1038:29",
															children: "no Pix"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 760,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															className: "text-[11px] text-[#7D6660] line-through",
															"data-tsd-source": "/src/routes/quizz.tsx:1039:29",
															children: formatBRL(kit.oldPrice)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 761,
															columnNumber: 29
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 758,
													columnNumber: 27
												}, this), /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: () => handleChooseSingleToFinish(flavor.kitId),
													className: "mt-2.5 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#3A1D18] px-4 text-xs font-bold text-white transition-colors hover:bg-[#C21A35]",
													"data-tsd-source": "/src/routes/quizz.tsx:1041:27",
													children: ["Escolher ", flavor.shortName]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 763,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 757,
												columnNumber: 25
											}, this)]
										}, flavor.kitId, true, {
											fileName: _jsxFileName,
											lineNumber: 744,
											columnNumber: 22
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 735,
									columnNumber: 34
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 717,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 569,
						columnNumber: 38
					}, this),
					stage === "finalizacao" && /* @__PURE__ */ (void 0)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-close-title",
						"data-tsd-source": "/src/routes/quizz.tsx:1062:11",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "mx-auto max-w-2xl text-center",
							"data-tsd-source": "/src/routes/quizz.tsx:1063:13",
							children: [
								/* @__PURE__ */ (void 0)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/quizz.tsx:1064:15",
									children: "Última etapa · Finalização"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 778,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("h1", {
									id: "quizz-close-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/quizz.tsx:1065:15",
									children: [
										"Seu momento Crocá está",
										" ",
										/* @__PURE__ */ (void 0)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											"data-tsd-source": "/src/routes/quizz.tsx:1071:17",
											children: "chegando"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 783,
											columnNumber: 17
										}, this),
										"!"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 779,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									"data-tsd-source": "/src/routes/quizz.tsx:1073:15",
									children: "Olha só o que preparamos para você! Você escolheu uma experiência diferente, e queremos que ela chegue até você da melhor maneira."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 785,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 777,
							columnNumber: 13
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "mt-9 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10",
							"data-tsd-source": "/src/routes/quizz.tsx:1078:13",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "space-y-6",
								"data-tsd-source": "/src/routes/quizz.tsx:1080:15",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									"data-tsd-source": "/src/routes/quizz.tsx:1081:17",
									children: [
										/* @__PURE__ */ (void 0)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 border-b border-[#F3E6DE] pb-4",
											"data-tsd-source": "/src/routes/quizz.tsx:1082:19",
											children: [/* @__PURE__ */ (void 0)("h2", {
												className: "text-lg font-extrabold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:1083:21",
												children: "Seus sabores escolhidos"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 795,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("span", {
												className: "text-xs font-bold tabular-nums text-[#7D6660]",
												"data-tsd-source": "/src/routes/quizz.tsx:1084:21",
												children: [
													finalPixSummary.count,
													" ",
													finalPixSummary.count === 1 ? "pacote" : "pacotes",
													" ·",
													" ",
													finalPixSummary.count * 250,
													" g"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 796,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 794,
											columnNumber: 19
										}, this),
										finalPixSummary.lines.length === 0 ? /* @__PURE__ */ (void 0)("div", {
											className: "py-8 text-center",
											"data-tsd-source": "/src/routes/quizz.tsx:1091:21",
											children: [/* @__PURE__ */ (void 0)("p", {
												className: "text-sm text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1092:23",
												children: "Nenhum pacote selecionado ainda."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 803,
												columnNumber: 23
											}, this), /* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: () => handleChooseSingleToFinish(recommendation.primary.kitId),
												className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white",
												"data-tsd-source": "/src/routes/quizz.tsx:1093:23",
												children: ["Restaurar ", recommendation.primary.name]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 804,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 802,
											columnNumber: 57
										}, this) : /* @__PURE__ */ (void 0)("ul", {
											className: "divide-y divide-[#F3E6DE]",
											"data-tsd-source": "/src/routes/quizz.tsx:1102:21",
											children: finalPixSummary.lines.map((line) => /* @__PURE__ */ (void 0)("li", {
												className: "flex items-center gap-4 py-4",
												"data-tsd-source": "/src/routes/quizz.tsx:1104:25",
												children: [
													/* @__PURE__ */ (void 0)("div", {
														className: "size-16 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-[#FFF8F1] p-1.5",
														"data-tsd-source": "/src/routes/quizz.tsx:1105:27",
														children: /* @__PURE__ */ (void 0)(ProductImage, {
															src: line.kit.image,
															alt: line.kit.title,
															fallbackTitle: line.kit.title,
															width: 120,
															height: 120,
															className: "size-full object-contain",
															"data-tsd-source": "/src/routes/quizz.tsx:1106:29"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 810,
															columnNumber: 29
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 809,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("div", {
														className: "min-w-0 flex-1",
														"data-tsd-source": "/src/routes/quizz.tsx:1115:27",
														children: [/* @__PURE__ */ (void 0)("p", {
															className: "truncate text-sm font-extrabold text-[#3A1D18]",
															"data-tsd-source": "/src/routes/quizz.tsx:1116:29",
															children: ["Crocá ", line.kit.title]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 813,
															columnNumber: 29
														}, this), /* @__PURE__ */ (void 0)("p", {
															className: "text-xs text-[#7D6660] tabular-nums",
															"data-tsd-source": "/src/routes/quizz.tsx:1119:29",
															children: [
																"Pacote 250 g · ",
																formatBRL(line.kit.price),
																" un."
															]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 816,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 812,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("div", {
														className: "inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5",
														"data-tsd-source": "/src/routes/quizz.tsx:1123:27",
														children: [
															/* @__PURE__ */ (void 0)("button", {
																type: "button",
																onClick: () => setSelectedItems((prev) => setQty(prev, line.id, line.qty - 1)),
																"aria-label": `Diminuir quantidade de ${line.kit.title}`,
																className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																"data-tsd-source": "/src/routes/quizz.tsx:1124:29",
																children: "−"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 821,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ (void 0)("span", {
																className: "min-w-7 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]",
																"data-tsd-source": "/src/routes/quizz.tsx:1132:29",
																children: line.qty
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 824,
																columnNumber: 29
															}, this),
															/* @__PURE__ */ (void 0)("button", {
																type: "button",
																onClick: () => setSelectedItems((prev) => setQty(prev, line.id, Math.min(20, line.qty + 1))),
																"aria-label": `Aumentar quantidade de ${line.kit.title}`,
																className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																"data-tsd-source": "/src/routes/quizz.tsx:1135:29",
																children: "+"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 827,
																columnNumber: 29
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 820,
														columnNumber: 27
													}, this)
												]
											}, line.id, true, {
												fileName: _jsxFileName,
												lineNumber: 808,
												columnNumber: 58
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 807,
											columnNumber: 30
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "mt-4 border-t border-[#F3E6DE] pt-4",
											"data-tsd-source": "/src/routes/quizz.tsx:1150:19",
											children: [/* @__PURE__ */ (void 0)("p", {
												className: "text-xs font-bold text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1151:21",
												children: "Quer acrescentar mais um sabor?"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 836,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "mt-2.5 flex flex-wrap gap-1.5",
												"data-tsd-source": "/src/routes/quizz.tsx:1152:21",
												children: FLAVOR_PROFILES.map((f) => /* @__PURE__ */ (void 0)("button", {
													type: "button",
													onClick: () => setSelectedItems((prev) => addItem(prev, f.kitId, 1)),
													className: "rounded-lg border border-[#EFDFD6] bg-[#FFF8F1] px-2.5 py-1.5 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
													"data-tsd-source": "/src/routes/quizz.tsx:1154:25",
													children: ["+ ", f.shortName]
												}, f.kitId, true, {
													fileName: _jsxFileName,
													lineNumber: 838,
													columnNumber: 49
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 837,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 835,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 793,
									columnNumber: 17
								}, this), finalPixSummary.count > 0 && finalPixSummary.count < 3 && /* @__PURE__ */ (void 0)("div", {
									className: "grid items-center gap-4 rounded-3xl border border-[#EFDFD6] bg-[#FDEEF0] p-5 sm:grid-cols-[110px_1fr] sm:p-6",
									"data-tsd-source": "/src/routes/quizz.tsx:1169:19",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "aspect-square w-24 overflow-hidden rounded-2xl bg-white p-2 sm:w-full",
										"data-tsd-source": "/src/routes/quizz.tsx:1170:21",
										children: /* @__PURE__ */ (void 0)(ProductImage, {
											src: "/croca/embalagens/mix-3-sabores.webp?v=3",
											alt: "Mix Crocá com 3 sabores",
											fallbackTitle: "Mix 3 sabores",
											width: 240,
											height: 240,
											className: "size-full object-contain",
											"data-tsd-source": "/src/routes/quizz.tsx:1171:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 848,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 847,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:1180:21",
										children: [
											/* @__PURE__ */ (void 0)("p", {
												className: "text-xs font-bold text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:1181:23",
												children: "Sugestão do consultor"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 851,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("h3", {
												className: "mt-1 text-base font-extrabold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:1182:23",
												children: "Que tal aproveitar e montar seu mix com 3 sabores?"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 852,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-xs leading-relaxed text-[#523E39] sm:text-sm",
												"data-tsd-source": "/src/routes/quizz.tsx:1185:23",
												children: [
													"Assim você conhece diferentes combinações (750 g) e ultrapassa ",
													formatBRL(FREE_SHIPPING_MIN),
													" para aproveitar o frete grátis da loja."
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 855,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: handleUpgradeSelectionTo3Pack,
												className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#3A1D18] px-5 text-xs font-extrabold text-white transition-colors hover:bg-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:1188:23",
												children: "Completar meu mix com 3 sabores"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 858,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 850,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 846,
									columnNumber: 76
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 792,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_10px_28px_rgb(58_29_24_/_0.06)] sm:p-7",
								"data-tsd-source": "/src/routes/quizz.tsx:1201:15",
								children: [
									/* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/quizz.tsx:1203:17",
										children: [
											/* @__PURE__ */ (void 0)("label", {
												htmlFor: "quizz-cep",
												className: "block text-sm font-extrabold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:1204:19",
												children: "Previsão de entrega calculada pelo CEP"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 869,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-0.5 text-xs text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1207:19",
												children: [
													"Despacho de ",
													DISPATCH_ORIGIN,
													" em até 24 h úteis após a confirmação."
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 872,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "mt-3 flex gap-2",
												"data-tsd-source": "/src/routes/quizz.tsx:1210:19",
												children: /* @__PURE__ */ (void 0)("input", {
													id: "quizz-cep",
													type: "text",
													inputMode: "numeric",
													placeholder: "00000-000",
													value: cep,
													onChange: (e) => setCep(formatCepMask(e.target.value)),
													className: "h-11 flex-1 rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-4 text-sm font-semibold tabular-nums text-[#3A1D18] outline-none transition-colors focus:border-[#C21A35] focus:bg-white",
													"data-tsd-source": "/src/routes/quizz.tsx:1211:21"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 876,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 875,
												columnNumber: 19
											}, this),
											cepLookup.status === "loading" && /* @__PURE__ */ (void 0)("p", {
												className: "mt-2 text-xs text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1223:21",
												children: "Consultando CEP…"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 879,
												columnNumber: 54
											}, this),
											cepLookup.status === "error" && /* @__PURE__ */ (void 0)("p", {
												className: "mt-2 text-xs font-semibold text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:1226:21",
												children: "CEP não localizado. Você ainda pode confirmar o endereço completo no checkout."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 880,
												columnNumber: 52
											}, this),
											cepLookup.status === "ok" && /* @__PURE__ */ (void 0)("div", {
												className: "mt-3 space-y-2",
												"data-tsd-source": "/src/routes/quizz.tsx:1231:21",
												children: [cepLookup.city && /* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold text-[#1E7A4C]",
													"data-tsd-source": "/src/routes/quizz.tsx:1233:25",
													children: [
														"Entrega disponível para ",
														cepLookup.city,
														" - ",
														cepLookup.uf
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 884,
													columnNumber: 42
												}, this), /* @__PURE__ */ (void 0)("div", {
													className: "space-y-1.5",
													role: "radiogroup",
													"aria-label": "Opções de envio",
													"data-tsd-source": "/src/routes/quizz.tsx:1237:23",
													children: SHIPPING_METHODS.map((m) => {
														const chosen = selectedShip === m.id;
														return /* @__PURE__ */ (void 0)("button", {
															type: "button",
															role: "radio",
															"aria-checked": chosen,
															onClick: () => setSelectedShip(m.id),
															className: `flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${chosen ? "border-[#C21A35] bg-[#FDEEF0]/50" : "border-[#EFDFD6] bg-[#FFF8F1]/60 hover:border-[#C21A35]/40"}`,
															"data-tsd-source": "/src/routes/quizz.tsx:1241:29",
															children: [/* @__PURE__ */ (void 0)("span", {
																"data-tsd-source": "/src/routes/quizz.tsx:1253:31",
																children: [/* @__PURE__ */ (void 0)("strong", {
																	className: "block font-bold text-[#3A1D18]",
																	"data-tsd-source": "/src/routes/quizz.tsx:1254:33",
																	children: m.name
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 892,
																	columnNumber: 33
																}, this), /* @__PURE__ */ (void 0)("span", {
																	className: "text-[#6E5650]",
																	"data-tsd-source": "/src/routes/quizz.tsx:1255:33",
																	children: m.eta
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 893,
																	columnNumber: 33
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 891,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("strong", {
																className: `tabular-nums ${m.price === 0 ? "text-[#1E7A4C]" : "text-[#3A1D18]"}`,
																"data-tsd-source": "/src/routes/quizz.tsx:1257:31",
																children: m.price === 0 ? "Grátis" : formatBRL(m.price)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 895,
																columnNumber: 31
															}, this)]
														}, m.id, true, {
															fileName: _jsxFileName,
															lineNumber: 890,
															columnNumber: 28
														}, this);
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 887,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 883,
												columnNumber: 49
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 868,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-6 space-y-2.5 border-t border-[#F3E6DE] pt-5 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/quizz.tsx:1269:17",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex items-center justify-between text-[#523E39]",
												"data-tsd-source": "/src/routes/quizz.tsx:1270:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/quizz.tsx:1271:21",
													children: [
														"Subtotal (",
														finalPixSummary.count,
														" ",
														finalPixSummary.count === 1 ? "pacote" : "pacotes",
														")"
													]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 907,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/quizz.tsx:1274:21",
													children: formatBRL(finalPixSummary.subtotal)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 910,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 906,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex items-center justify-between text-[#1E7A4C]",
												"data-tsd-source": "/src/routes/quizz.tsx:1276:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/quizz.tsx:1277:21",
													children: "Desconto Pix (PRIMEIRA15 · 15% OFF)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 913,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "font-bold",
													"data-tsd-source": "/src/routes/quizz.tsx:1278:21",
													children: ["− ", formatBRL(finalPixSummary.discount)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 914,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 912,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex items-center justify-between text-[#523E39]",
												"data-tsd-source": "/src/routes/quizz.tsx:1280:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/quizz.tsx:1281:21",
													children: "Frete estimado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 917,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "font-semibold text-[#1E7A4C]",
													"data-tsd-source": "/src/routes/quizz.tsx:1282:21",
													children: finalPixSummary.shipping === null ? "Correios Grátis no checkout" : finalPixSummary.shipping === 0 ? "Grátis" : formatBRL(finalPixSummary.shipping)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 918,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 916,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("div", {
												className: "flex items-baseline justify-between border-t border-[#EFDFD6] pt-3",
												"data-tsd-source": "/src/routes/quizz.tsx:1291:19",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "text-base font-extrabold text-[#3A1D18]",
													"data-tsd-source": "/src/routes/quizz.tsx:1292:21",
													children: "Total no Pix"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 924,
													columnNumber: 21
												}, this), /* @__PURE__ */ (void 0)("span", {
													className: "text-2xl font-extrabold text-[#C21A35]",
													"data-tsd-source": "/src/routes/quizz.tsx:1293:21",
													children: formatBRL(finalPixSummary.total)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 925,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 923,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "text-right text-xs text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1297:19",
												children: [
													"ou ",
													MAX_INSTALLMENTS,
													"x de ",
													formatBRL(finalCardSummary.installment),
													" no cartão de crédito"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 929,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 905,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "mt-6 space-y-2.5",
										"data-tsd-source": "/src/routes/quizz.tsx:1303:17",
										children: [/* @__PURE__ */ (void 0)("button", {
											type: "button",
											disabled: selectedItems.length === 0,
											onClick: () => commitToRealStoreCart("checkout"),
											className: "inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgb(194_26_53_/_0.28)] transition-all hover:bg-[#A1152B] disabled:opacity-45",
											"data-tsd-source": "/src/routes/quizz.tsx:1304:19",
											children: ["Finalizar meu pedido", /* @__PURE__ */ (void 0)("svg", {
												width: "17",
												height: "17",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.3",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/quizz.tsx:1311:21",
												children: /* @__PURE__ */ (void 0)("path", {
													d: "M5 12h14M13 5l7 7-7 7",
													"data-tsd-source": "/src/routes/quizz.tsx:1312:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 939,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 938,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 936,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											disabled: selectedItems.length === 0,
											onClick: () => commitToRealStoreCart("drawer"),
											className: "inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-6 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] disabled:opacity-45",
											"data-tsd-source": "/src/routes/quizz.tsx:1316:19",
											children: bagAddedToast ? "Adicionado à sacola!" : "Abrir na sacola para revisar"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 943,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 935,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-4 text-center text-xs leading-relaxed text-[#6E5650]",
										"data-tsd-source": "/src/routes/quizz.tsx:1326:17",
										children: [
											"Pagamento seguro via Pix ou Cartão em até 5x · Código de rastreio enviado após o despacho ·",
											" ",
											/* @__PURE__ */ (void 0)("a", {
												href: "/garantia",
												className: "font-semibold text-[#3A1D18] underline underline-offset-2 hover:text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:1328:19",
												children: "Trocas e devoluções"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 950,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 948,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 866,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 790,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 776,
						columnNumber: 37
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FDEEF0] py-14 md:py-20",
				"aria-labelledby": "quizz-sensacao-title",
				"data-tsd-source": "/src/routes/quizz.tsx:1343:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/quizz.tsx:1344:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mx-auto max-w-2xl text-center",
							"data-tsd-source": "/src/routes/quizz.tsx:1345:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/quizz.tsx:1346:13",
									children: "A experiência"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 967,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "quizz-sensacao-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/quizz.tsx:1347:13",
									children: [
										"Uma mordida,",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											"data-tsd-source": "/src/routes/quizz.tsx:1353:15",
											children: "três sensações"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 972,
											columnNumber: 15
										}, this),
										"."
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 968,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									"data-tsd-source": "/src/routes/quizz.tsx:1358:13",
									children: "Não é bombom, não é bala. É o morango inteiro, leve e crocante, dentro de uma casquinha de chocolate."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 977,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 966,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mx-auto mt-8 max-w-lg",
							"data-tsd-source": "/src/routes/quizz.tsx:1364:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_12px_30px_rgb(58_29_24_/_0.12)]",
								"data-tsd-source": "/src/routes/quizz.tsx:1365:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("video", {
									ref: sensationVideoRef,
									src: "/croca/video/estalo.mp4?v=2",
									poster: "/croca/video/estalo-poster.webp?v=2",
									autoPlay: true,
									muted: sensationMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": "Pessoa mordendo um morango crocante coberto de chocolate e mostrando o interior vermelho",
									className: "size-full object-cover",
									"data-tsd-source": "/src/routes/quizz.tsx:1366:15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 985,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: toggleSensationSound,
									"aria-pressed": !sensationMuted,
									className: "absolute bottom-4 right-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white",
									"data-tsd-source": "/src/routes/quizz.tsx:1378:15",
									children: sensationMuted ? "Ouvir o estalo" : "Som ligado"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 986,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 984,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-center text-sm text-[#523E39]",
								"data-tsd-source": "/src/routes/quizz.tsx:1387:13",
								children: [
									"A casquinha estala e o morango liofilizado aparece, ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "text-[#3A1D18]",
										"data-tsd-source": "/src/routes/quizz.tsx:1388:67",
										children: "leve e crocante"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 991,
										columnNumber: 67
									}, this),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 990,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 983,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-10 grid gap-5 md:grid-cols-3",
							"data-tsd-source": "/src/routes/quizz.tsx:1392:11",
							children: HOME_SENSATIONS.map((card) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
								className: "flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]",
								"data-tsd-source": "/src/routes/quizz.tsx:1394:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "aspect-[4/3] w-full overflow-hidden bg-[#FFF8F1]",
									"data-tsd-source": "/src/routes/quizz.tsx:1398:17",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
										src: card.image,
										alt: card.alt,
										fallbackTitle: card.title,
										width: 800,
										height: 600,
										className: "size-full object-cover",
										"data-tsd-source": "/src/routes/quizz.tsx:1399:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 998,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 997,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "p-5",
									"data-tsd-source": "/src/routes/quizz.tsx:1408:17",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums",
											"data-tsd-source": "/src/routes/quizz.tsx:1409:19",
											children: card.num
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1001,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
											className: "mt-1.5 text-lg font-extrabold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/quizz.tsx:1410:19",
											children: card.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1002,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
											"data-tsd-source": "/src/routes/quizz.tsx:1411:19",
											children: card.description
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1003,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1e3,
									columnNumber: 17
								}, this)]
							}, card.num, true, {
								fileName: _jsxFileName,
								lineNumber: 996,
								columnNumber: 42
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 995,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 965,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 964,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20",
				"aria-labelledby": "quizz-como-title",
				"data-tsd-source": "/src/routes/quizz.tsx:1420:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/quizz.tsx:1421:9",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
						"data-tsd-source": "/src/routes/quizz.tsx:1422:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]",
							"data-tsd-source": "/src/routes/quizz.tsx:1423:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "aspect-video w-full overflow-hidden lg:aspect-[4/3]",
								"data-tsd-source": "/src/routes/quizz.tsx:1424:15",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("video", {
									ref: processVideoRef,
									src: activeProcessStep.videoSrc,
									poster: activeProcessStep.poster,
									autoPlay: true,
									muted: processMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": `Vídeo da etapa ${activeProcessStep.title}`,
									className: "size-full object-cover",
									"data-tsd-source": "/src/routes/quizz.tsx:1425:17"
								}, activeProcessStep.videoSrc, false, {
									fileName: _jsxFileName,
									lineNumber: 1016,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1015,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between gap-3 border-t border-white/10 bg-[#24100D]/95 px-5 py-3.5 text-xs sm:text-sm",
								"data-tsd-source": "/src/routes/quizz.tsx:1439:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "font-bold text-[#FDEEF0]",
									"data-tsd-source": "/src/routes/quizz.tsx:1440:17",
									children: activeProcessStep.badge
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1019,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => setProcessMuted((m) => !m),
									"aria-pressed": !processMuted,
									className: "inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
									"data-tsd-source": "/src/routes/quizz.tsx:1441:17",
									children: processMuted ? "Ouvir vídeo" : "Som ligado"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1020,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1018,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1014,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/quizz.tsx:1452:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
									"data-tsd-source": "/src/routes/quizz.tsx:1453:15",
									children: "Como é feito"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1027,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "quizz-como-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/quizz.tsx:1454:15",
									children: [
										"Do morango fresco ao",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
											"data-tsd-source": "/src/routes/quizz.tsx:1460:17",
											children: "crocante"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1032,
											columnNumber: 17
										}, this),
										"."
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1028,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
									"data-tsd-source": "/src/routes/quizz.tsx:1462:15",
									children: "O segredo da textura está na liofilização, um processo que tira a água da fruta sem cozinhar."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1034,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
									className: "mt-6 space-y-2.5",
									role: "list",
									"data-tsd-source": "/src/routes/quizz.tsx:1466:15",
									children: HOME_PROCESS_STEPS.map((item, idx) => {
										const isActive = idx === processStepIdx;
										return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/routes/quizz.tsx:1470:21",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
												type: "button",
												onClick: () => setProcessStepIdx(idx),
												"aria-pressed": isActive,
												className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1]" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`,
												"data-tsd-source": "/src/routes/quizz.tsx:1471:23",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
													"data-tsd-source": "/src/routes/quizz.tsx:1481:25",
													children: item.step
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 1043,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "block",
													"data-tsd-source": "/src/routes/quizz.tsx:1488:25",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
														className: "block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]",
														"data-tsd-source": "/src/routes/quizz.tsx:1489:27",
														children: item.title
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1047,
														columnNumber: 27
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]",
														"data-tsd-source": "/src/routes/quizz.tsx:1492:27",
														children: item.description
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 1050,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 1046,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 1042,
												columnNumber: 23
											}, this)
										}, item.step, false, {
											fileName: _jsxFileName,
											lineNumber: 1041,
											columnNumber: 24
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1038,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1026,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1013,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1012,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1011,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				id: "avaliacoes-quizz",
				className: "bg-white py-14 md:py-16",
				"aria-labelledby": "quizz-reviews-title",
				"data-tsd-source": "/src/routes/quizz.tsx:1507:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/quizz.tsx:1508:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mx-auto max-w-2xl text-center",
						"data-tsd-source": "/src/routes/quizz.tsx:1509:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/quizz.tsx:1510:13",
								children: "Quem provou recomenda"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1067,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "quizz-reviews-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								"data-tsd-source": "/src/routes/quizz.tsx:1511:13",
								children: [
									"Nota ",
									STORE_REVIEWS_SUMMARY.rating,
									" em",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										"data-tsd-source": "/src/routes/quizz.tsx:1516:15",
										children: STORE_REVIEWS_SUMMARY.ordersCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1070,
										columnNumber: 15
									}, this),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1068,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6E5650] sm:text-sm",
								"data-tsd-source": "/src/routes/quizz.tsx:1521:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FiveStars, {
										className: "size-4",
										"data-tsd-source": "/src/routes/quizz.tsx:1522:15"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1076,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-extrabold text-[#3A1D18] tabular-nums",
										"data-tsd-source": "/src/routes/quizz.tsx:1523:15",
										children: STORE_REVIEWS_SUMMARY.ratingLabel
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1077,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/quizz.tsx:1524:15",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1078,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/quizz.tsx:1525:15",
										children: STORE_REVIEWS_SUMMARY.repeatRate
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1079,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1075,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1066,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-9 grid gap-5 md:grid-cols-3",
						"data-tsd-source": "/src/routes/quizz.tsx:1529:11",
						children: STORE_REVIEWS.map((review) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
							className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
							"data-tsd-source": "/src/routes/quizz.tsx:1531:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/routes/quizz.tsx:1535:17",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									"data-tsd-source": "/src/routes/quizz.tsx:1536:19",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FiveStars, {
										className: "size-3.5",
										"data-tsd-source": "/src/routes/quizz.tsx:1537:21"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1087,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-xs font-bold text-[#7D6660]",
										"data-tsd-source": "/src/routes/quizz.tsx:1538:21",
										children: review.flavor
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1088,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1086,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
									className: "mt-4 text-[15px] leading-relaxed text-[#3A1D18]",
									"data-tsd-source": "/src/routes/quizz.tsx:1540:19",
									children: review.text
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1090,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1085,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
								className: "mt-5 border-t border-[#EFDFD6] pt-3.5 text-xs text-[#6E5650]",
								"data-tsd-source": "/src/routes/quizz.tsx:1544:17",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/quizz.tsx:1545:19",
										children: review.author
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1095,
										columnNumber: 19
									}, this),
									" · ",
									review.city,
									" · Compra verificada"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1094,
								columnNumber: 17
							}, this)]
						}, review.author, true, {
							fileName: _jsxFileName,
							lineNumber: 1084,
							columnNumber: 42
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1083,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1065,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1064,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16",
				"aria-labelledby": "quizz-compare-title",
				"data-tsd-source": "/src/routes/quizz.tsx:1554:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1000px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/quizz.tsx:1555:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mx-auto max-w-2xl text-center",
							"data-tsd-source": "/src/routes/quizz.tsx:1556:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/quizz.tsx:1557:13",
									children: "Por que Crocá"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1106,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "quizz-compare-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
									"data-tsd-source": "/src/routes/quizz.tsx:1558:13",
									children: [
										"Morango com chocolate,",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											"data-tsd-source": "/src/routes/quizz.tsx:1563:15",
											children: "sem pressa"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1109,
											columnNumber: 15
										}, this),
										" para comer."
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1107,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2.5 text-sm text-[#6E5650] sm:text-base",
									"data-tsd-source": "/src/routes/quizz.tsx:1565:13",
									children: "O morango fresco com chocolate dura poucos dias na geladeira. O Crocá fica no armário e vai com você para qualquer lugar."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1111,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1105,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 overflow-x-auto rounded-2xl border border-[#EFDFD6] bg-white",
							"data-tsd-source": "/src/routes/quizz.tsx:1570:11",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", {
								className: "w-full min-w-[520px] border-collapse text-left text-sm",
								"data-tsd-source": "/src/routes/quizz.tsx:1571:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("thead", {
									"data-tsd-source": "/src/routes/quizz.tsx:1572:15",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
										className: "border-b border-[#EFDFD6] bg-[#FFF8F1]",
										"data-tsd-source": "/src/routes/quizz.tsx:1573:17",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
												scope: "col",
												className: "px-5 py-3.5 font-bold text-[#7D6660]",
												"data-tsd-source": "/src/routes/quizz.tsx:1574:19",
												children: "Característica"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1120,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
												scope: "col",
												className: "bg-[#FDEEF0]/60 px-5 py-3.5 font-extrabold text-[#C21A35]",
												"data-tsd-source": "/src/routes/quizz.tsx:1577:19",
												children: "Crocá"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1123,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
												scope: "col",
												className: "px-5 py-3.5 font-bold text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1580:19",
												children: "Morango fresco com chocolate"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1126,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1119,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1118,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", {
									className: "divide-y divide-[#F3E6DE]",
									"data-tsd-source": "/src/routes/quizz.tsx:1585:15",
									children: HOME_COMPARISON_ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
										"data-tsd-source": "/src/routes/quizz.tsx:1587:19",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
												scope: "row",
												className: "px-5 py-3.5 font-bold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:1588:21",
												children: row.label
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1133,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
												className: "bg-[#FDEEF0]/30 px-5 py-3.5 font-semibold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/quizz.tsx:1591:21",
												children: row.croca
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1136,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
												className: "px-5 py-3.5 text-[#6E5650]",
												"data-tsd-source": "/src/routes/quizz.tsx:1592:21",
												children: row.fresh
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 1137,
												columnNumber: 21
											}, this)
										]
									}, row.label, true, {
										fileName: _jsxFileName,
										lineNumber: 1132,
										columnNumber: 50
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1131,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1117,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1116,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							"data-tsd-source": "/src/routes/quizz.tsx:1599:11",
							children: HOME_OCCASIONS.map((moment, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "rounded-2xl border border-[#EFDFD6] bg-white p-5",
								"data-tsd-source": "/src/routes/quizz.tsx:1601:15",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
										"data-tsd-source": "/src/routes/quizz.tsx:1602:17",
										children: ["0", idx + 1]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1145,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
										className: "mt-2 text-base font-extrabold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/quizz.tsx:1603:17",
										children: moment.title
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1146,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 text-sm leading-relaxed text-[#6E5650]",
										"data-tsd-source": "/src/routes/quizz.tsx:1604:17",
										children: moment.description
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1147,
										columnNumber: 17
									}, this)
								]
							}, moment.title, true, {
								fileName: _jsxFileName,
								lineNumber: 1144,
								columnNumber: 50
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1143,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1104,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1103,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "quizz-faq-title",
				"data-tsd-source": "/src/routes/quizz.tsx:1612:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[820px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/quizz.tsx:1613:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "text-center",
							"data-tsd-source": "/src/routes/quizz.tsx:1614:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/quizz.tsx:1615:13",
								children: "Dúvidas"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1157,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "quizz-faq-title",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								"data-tsd-source": "/src/routes/quizz.tsx:1616:13",
								children: "Perguntas frequentes"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1158,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1156,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 space-y-3",
							"data-tsd-source": "/src/routes/quizz.tsx:1621:11",
							children: HOME_FAQS.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("details", {
								className: "group rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4",
								"data-tsd-source": "/src/routes/quizz.tsx:1623:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("summary", {
									className: "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none",
									"data-tsd-source": "/src/routes/quizz.tsx:1627:17",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/quizz.tsx:1628:19",
										children: item.q
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1166,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C21A35] transition-transform group-open:rotate-45",
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/quizz.tsx:1629:19",
										children: "+"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1167,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1165,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 border-t border-[#EFDFD6] pt-3 text-sm leading-relaxed text-[#523E39]",
									"data-tsd-source": "/src/routes/quizz.tsx:1636:17",
									children: item.a
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1171,
									columnNumber: 17
								}, this)]
							}, item.q, true, {
								fileName: _jsxFileName,
								lineNumber: 1164,
								columnNumber: 36
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1163,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-12 rounded-3xl bg-[#3A1D18] p-8 text-center text-[#FFF8F1] sm:p-10",
							"data-tsd-source": "/src/routes/quizz.tsx:1643:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "text-2xl font-extrabold leading-tight sm:text-3xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/quizz.tsx:1644:13",
									children: [
										"Pronto para descobrir o seu",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
											"data-tsd-source": "/src/routes/quizz.tsx:1646:15",
											children: "Crocá ideal"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1182,
											columnNumber: 15
										}, this),
										"?"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1178,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
									"data-tsd-source": "/src/routes/quizz.tsx:1648:13",
									children: "Responda ao diagnóstico em segundos ou explore também nossa nova coleção completa de produtos."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1184,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-6 flex flex-wrap justify-center gap-3",
									"data-tsd-source": "/src/routes/quizz.tsx:1651:13",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										onClick: () => goStage("diagnostico"),
										className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-7 text-sm font-extrabold text-white transition-colors hover:bg-[#D92341]",
										"data-tsd-source": "/src/routes/quizz.tsx:1652:15",
										children: "Começar diagnóstico de sabor"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1188,
										columnNumber: 15
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
										to: "/produtos",
										className: "inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
										"data-tsd-source": "/src/routes/quizz.tsx:1659:15",
										children: "Ver catálogo completo"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1191,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1187,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 1177,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1155,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1154,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 291,
		columnNumber: 10
	}, this);
}
//#endregion
export { QuizzFunnelPage as component };
