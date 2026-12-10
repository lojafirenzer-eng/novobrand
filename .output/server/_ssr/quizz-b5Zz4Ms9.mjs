import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, S as setQty, _ as loadCart, c as SHIPPING_METHODS, f as formatBRL, i as FREE_SHIPPING_MIN, l as addItem, m as isValidCep, o as MAX_INSTALLMENTS, r as DISPATCH_ORIGIN, x as saveCart } from "./cart-BHDItRB3.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as STORE_REVIEWS_SUMMARY, r as STORE_REVIEWS } from "./catalog-C_uCMAYv.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as openStoreCart, i as ensureStoreCartAssets, n as StoreChrome, t as ProductImage } from "./StoreChrome-D22DD6MS.mjs";
import { a as HOME_FAQS, c as HOME_SENSATIONS, d as computeQuizRecommendation, f as getFlavorKit, i as HOME_COMPARISON_ROWS, l as OCCASION_OPTIONS, n as FLAVOR_PROFILES, o as HOME_OCCASIONS, p as getFlavorProfile, r as HERO_MEDIA_SLIDES, s as HOME_PROCESS_STEPS, t as CHOCOLATE_OPTIONS, u as SUGAR_OPTIONS } from "./quizz-Dz38HF0C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quizz-b5Zz4Ms9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function formatCepMask(raw) {
	const digits = raw.replace(/\D/g, "").slice(0, 8);
	if (digits.length <= 5) return digits;
	return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}
function FiveStars({ className = "size-3.5" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-0.5 text-[#C21A35]",
		"aria-hidden": "true",
		children: Array.from({ length: 5 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			className,
			viewBox: "0 0 20 20",
			fill: "currentColor",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.176 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" })
		}, idx))
	});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreChrome, {
		activeNav: "quizz",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: funnelTopRef,
				className: "scroll-mt-20",
				children: [
					stage !== "entrada" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-[#EFDFD6] bg-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-xs font-semibold text-[#6E5650] sm:text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => goStage(stage === "diagnostico" ? "entrada" : stage === "recomendacao" ? "diagnostico" : "recomendacao"),
										className: "inline-flex items-center gap-1.5 font-bold text-[#3A1D18] transition-colors hover:text-[#C21A35] whitespace-nowrap shrink-0",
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
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 18l-6-6 6-6" })
										}), "Voltar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-[#D8C1B6]",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-[#3A1D18]",
										children: [
											"Etapa ",
											stageStepNumber,
											" de 4"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "hidden text-[#D8C1B6] sm:inline",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden text-[#7D6660] sm:inline",
										children: stage === "diagnostico" ? "Diagnóstico de sabor" : stage === "recomendacao" ? "Sua combinação" : "Finalização do pedido"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-28 overflow-hidden rounded-full bg-[#F3E6DE] sm:w-40",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full rounded-full bg-[#C21A35] transition-all duration-300",
										style: { width: `${stageStepNumber / 4 * 100}%` }
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setShowAllFlavors(true);
										goStage("recomendacao");
									},
									className: "text-xs font-bold text-[#6E5650] underline-offset-4 transition-colors hover:text-[#C21A35] hover:underline whitespace-nowrap shrink-0",
									children: "Ver os 7 sabores"
								})]
							})]
						})
					}),
					stage === "entrada" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-16",
						"aria-labelledby": "quizz-hero-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#C21A35]",
												children: "Experiência Crocá"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "7 sabores de morango" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pacote 250 g" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										id: "quizz-hero-title",
										className: "mt-3 text-[clamp(2.1rem,4.2vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#3A1D18]",
										style: { textWrap: "balance" },
										children: [
											"Você ainda não experimentou um",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
												className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
												children: "morango assim"
											}),
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 max-w-xl text-base leading-relaxed text-[#523E39] sm:text-lg",
										children: "Uma combinação surpreendente: a crocância do morango inteiro liofilizado de verdade com a cobertura irresistível de chocolate."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm font-semibold text-[#3A1D18] sm:text-[15px]",
										children: "Em 20 segundos, nosso consultor indica o sabor (ou o mix de 3 pacotes) feito para o seu paladar."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => goStage("diagnostico"),
											className: "inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_10px_24px_rgb(194_26_53_/_0.28)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99] whitespace-nowrap shrink-0",
											children: ["Descobrir meu Crocá", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
												width: "18",
												height: "18",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.3",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 5l7 7-7 7" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setShowAllFlavors(true);
												goStage("recomendacao");
											},
											className: "inline-flex h-13 items-center justify-center rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] whitespace-nowrap shrink-0",
											children: "Já sei o que quero · ver 7 sabores"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#EFDFD6] pt-5 text-xs text-[#6E5650] sm:text-[13px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "#avaliacoes-quizz",
												className: "inline-flex items-center gap-1.5 font-semibold text-[#3A1D18] hover:text-[#C21A35]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiveStars, { className: "size-3.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "font-extrabold tabular-nums",
														children: STORE_REVIEWS_SUMMARY.rating
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[#6E5650]",
														children: [
															"(",
															STORE_REVIEWS_SUMMARY.shortCount,
															")"
														]
													})
												]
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
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correios Grátis" })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_14px_36px_rgb(58_29_24_/_0.12)] lg:h-full",
									children: activeHeroSlide.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											ref: heroVideoRef,
											src: activeHeroSlide.src,
											poster: activeHeroSlide.poster,
											autoPlay: true,
											muted: heroMuted,
											playsInline: true,
											loop: true,
											preload: "auto",
											"aria-label": activeHeroSlide.caption,
											className: "size-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "max-w-[75%] text-xs font-medium leading-snug text-[#FFF8F1] sm:text-sm",
												children: activeHeroSlide.caption
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: toggleHeroSound,
												"aria-pressed": !heroMuted,
												className: "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white whitespace-nowrap",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													width: "15",
													height: "15",
													viewBox: "0 0 24 24",
													fill: "none",
													stroke: "currentColor",
													strokeWidth: "2",
													strokeLinecap: "round",
													strokeLinejoin: "round",
													"aria-hidden": "true",
													children: heroMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 5L6 9H2v6h4l5 4V5z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M23 9l-6 6M17 9l6 6" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M11 5L6 9H2v6h4l5 4V5z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" })] })
												}), heroMuted ? "Ouvir o estalo" : "Som ligado"]
											})]
										})
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
											src: activeHeroSlide.src,
											alt: activeHeroSlide.caption,
											fallbackTitle: "Crocá",
											width: 1e3,
											height: 1e3,
											loading: "eager",
											className: `size-full ${activeHeroSlide.id === "linha-completa" || activeHeroSlide.id === "mix-3" ? "bg-white object-contain p-4 sm:p-6" : "object-cover"}`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "absolute inset-x-5 bottom-4 text-xs font-medium text-[#FFF8F1] sm:text-sm",
											children: activeHeroSlide.caption
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-5 gap-2",
									role: "group",
									"aria-label": "Galeria de mídia Crocá",
									children: HERO_MEDIA_SLIDES.map((slide, idx) => {
										const active = idx === heroSlideIdx;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setHeroSlideIdx(idx),
											"aria-label": `Visualizar: ${slide.label}`,
											"aria-current": active ? "true" : void 0,
											className: `relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: slide.thumb,
												alt: "",
												fallbackTitle: slide.label,
												width: 160,
												height: 160,
												className: "size-full object-cover"
											}), slide.type === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute inset-0 flex items-center justify-center bg-black/25 text-white",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													width: "20",
													height: "20",
													viewBox: "0 0 24 24",
													fill: "currentColor",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5v14l11-7z" })
												})
											})]
										}, slide.id);
									})
								})]
							})]
						})
					}),
					stage === "diagnostico" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mx-auto max-w-[960px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-diag-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-[#EFDFD6] bg-white shadow-[0_12px_32px_rgb(58_29_24_/_0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4 rounded-t-3xl sm:px-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/croca/symbol.svg",
											alt: "",
											width: "28",
											height: "28",
											className: "size-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										id: "quizz-diag-title",
										className: "text-base font-extrabold text-[#3A1D18]",
										children: "Consultor Crocá"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-[#6E5650]",
										children: "Diagnóstico de sabor · 3 perguntas rápidas"
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#7D6660]",
									children: "Atendimento guiado · Sem compromisso"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8 p-5 sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold",
												children: "Vamos encontrar seu sabor ideal?"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-[#523E39]",
												children: ["Primeiro, me conta uma coisa: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold text-[#3A1D18]",
													children: "qual tipo de chocolate você mais gosta?"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											role: "radiogroup",
											"aria-label": "Qual tipo de chocolate você mais gosta?",
											children: CHOCOLATE_OPTIONS.map((opt) => {
												const active = answers.chocolate === opt.value;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													role: "radio",
													"aria-checked": active,
													onClick: () => handleSelectChocolate(opt.value),
													className: `group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "size-14 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white p-1",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
															src: opt.previewImage,
															alt: "",
															fallbackTitle: opt.label,
															width: 96,
															height: 96,
															className: "size-full object-contain"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "inline-block size-2.5 shrink-0 rounded-full border border-black/15",
																style: { backgroundColor: opt.swatch },
																"aria-hidden": "true"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-sm font-extrabold text-[#3A1D18] sm:text-[15px]",
																children: opt.label
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-0.5 text-xs leading-snug text-[#6E5650]",
															children: opt.hint
														})]
													})]
												}, opt.value);
											})
										})]
									}),
									answers.chocolate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													children: ["Prefiro: ", CHOCOLATE_OPTIONS.find((o) => o.value === answers.chocolate)?.label]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Ótima escolha! E ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold",
													children: "para qual ocasião você quer o Crocá?"
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Para qual ocasião você quer o Crocá?",
												children: OCCASION_OPTIONS.map((opt) => {
													const active = answers.occasion === opt.value;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => handleSelectOccasion(opt.value),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															children: opt.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															children: opt.hint
														})]
													}, opt.value);
												})
											})
										]
									}),
									answers.chocolate && answers.occasion && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													children: ["Ocasião: ", OCCASION_OPTIONS.find((o) => o.value === answers.occasion)?.label]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Último detalhe: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold",
													children: "você prefere tradicional ou Zero Açúcar & Vegano?"
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Preferência de açúcar",
												children: SUGAR_OPTIONS.map((opt) => {
													const active = answers.sugar === opt.value;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => handleSelectSugar(opt.value),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															children: opt.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															children: opt.hint
														})]
													}, opt.value);
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-stretch justify-between gap-3 pt-4 sm:flex-row sm:items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[#6E5650]",
													children: "Você poderá trocar os sabores ou escolher qualquer um dos 7 na próxima tela."
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: handleRevealRecommendation,
													className: "inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold text-white shadow-[0_8px_22px_rgb(194_26_53_/_0.26)] transition-all hover:bg-[#A1152B] whitespace-nowrap shrink-0",
													children: ["Descobrir minha combinação", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
														width: "17",
														height: "17",
														viewBox: "0 0 24 24",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "2.3",
														strokeLinecap: "round",
														strokeLinejoin: "round",
														"aria-hidden": "true",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 5l7 7-7 7" })
													})]
												})]
											})
										]
									})
								]
							})]
						})
					}),
					stage === "recomendacao" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-rec-title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-2xl text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
										children: "Sua combinação"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										id: "quizz-rec-title",
										className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
										style: { textWrap: "balance" },
										children: recommendation.headline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
										children: recommendation.occasionTip
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 grid items-stretch gap-6 lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "flex flex-col justify-between rounded-3xl border border-[#EFDFD6] bg-white p-6 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D6660]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-[#C21A35]",
											children: "Escolha individual · 1 pacote"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pacote selado 250 g" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid items-center gap-5 sm:grid-cols-[0.95fr_1.15fr]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "aspect-square w-full overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: recommendation.primary.image,
												alt: recommendation.primary.name,
												fallbackTitle: recommendation.primary.name,
												width: 460,
												height: 460,
												className: "size-full object-contain"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
												children: recommendation.primary.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs font-semibold text-[#C21A35]",
												children: recommendation.primary.tagline
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-sm leading-relaxed text-[#523E39]",
												children: recommendation.consultantReason
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2.5 text-xs italic text-[#7D6660]",
												children: recommendation.primary.tastingNote
											})
										] })]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 border-t border-[#F3E6DE] pt-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-3xl font-extrabold text-[#C21A35]",
														children: formatBRL(singlePrimaryPix.total)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-[#3A1D18]",
														children: "no Pix com PRIMEIRA15"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#7D6660] line-through",
														children: formatBRL(singlePrimaryCard.subtotal)
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs text-[#6E5650] tabular-nums",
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
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => handleChooseSingleToFinish(recommendation.primary.kitId),
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#3A1D18] bg-white px-6 text-sm font-extrabold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white",
												children: "Minha escolha · 1 pacote (250 g)"
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "flex flex-col justify-between rounded-3xl border-2 border-[#C21A35] bg-[#FFF8F1] p-6 shadow-[0_12px_30px_rgb(194_26_53_/_0.1)] sm:p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold text-[#C21A35]",
												children: "Mais escolhido · Mix 3 sabores"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#1E7A4C]",
												children: "750 g · Frete Grátis liberado"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "mt-2.5 text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
											children: "Monte seu mix com 3 sabores"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#523E39]",
											children: "Selecionamos 3 pacotes que conversam com o seu perfil. Toque em qualquer sabor abaixo se quiser trocar antes de continuar."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 grid grid-cols-3 gap-2.5",
											children: customMixIds.map((kitId, slotIdx) => {
												const prof = getFlavorProfile(kitId);
												const isEditing = editingSlot === slotIdx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setEditingSlot(isEditing ? null : slotIdx),
													"aria-expanded": isEditing,
													className: `flex flex-col items-center rounded-2xl border bg-white p-2.5 text-center transition-all ${isEditing ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "aspect-square w-full max-w-[92px]",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
																src: prof.image,
																alt: prof.name,
																fallbackTitle: prof.shortName,
																width: 140,
																height: 140,
																className: "size-full object-contain"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-2 text-xs font-extrabold leading-tight text-[#3A1D18]",
															children: prof.shortName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-0.5 text-[11px] font-semibold text-[#C21A35]",
															children: isEditing ? "Fechar" : "Trocar"
														})
													]
												}, `${slotIdx}-${kitId}`);
											})
										}),
										editingSlot !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 rounded-2xl border border-[#EFDFD6] bg-white p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#3A1D18]",
												children: [
													"Escolha o sabor para o pacote ",
													editingSlot + 1,
													":"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex flex-wrap gap-1.5",
												children: FLAVOR_PROFILES.map((f) => {
													const current = customMixIds[editingSlot] === f.kitId;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															setCustomMixIds((prev) => {
																const copy = [...prev];
																copy[editingSlot] = f.kitId;
																return copy;
															});
															setEditingSlot(null);
														},
														className: `rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${current ? "border-[#C21A35] bg-[#C21A35] text-white" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#3A1D18] hover:border-[#C21A35]"}`,
														children: f.shortName
													}, f.kitId);
												})
											})]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 border-t border-[#E8D4C9] pt-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-3xl font-extrabold text-[#C21A35]",
														children: formatBRL(mixPixSummary.total)
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-bold text-[#3A1D18]",
														children: "no Pix (3 pacotes · 750 g)"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-[#7D6660] line-through",
														children: formatBRL(mixCardSummary.subtotal)
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs text-[#523E39] tabular-nums",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
														className: "font-bold text-[#1E7A4C]",
														children: ["Economize ", formatBRL(Math.max(0, mixCardSummary.subtotal - mixPixSummary.total))]
													}),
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
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: handleChooseMixToFinish,
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-colors hover:bg-[#A1152B]",
												children: "Quero este mix de 3 sabores"
											})
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 rounded-3xl border border-[#EFDFD6] bg-white p-6 sm:p-8",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
										children: "Linha completa de morango"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-1 text-xl font-extrabold text-[#3A1D18]",
										children: "Ou conheça os outros 6 sabores"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowAllFlavors((v) => !v),
											className: "inline-flex h-10 items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-5 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] whitespace-nowrap shrink-0",
											children: showAllFlavors ? "Ocultar sabores" : "Conhecer os 7 sabores"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => goStage("diagnostico"),
											className: "text-xs font-bold text-[#6E5650] underline-offset-4 hover:text-[#C21A35] hover:underline whitespace-nowrap shrink-0",
											children: "Refazer diagnóstico"
										})]
									})]
								}), showAllFlavors && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
									children: FLAVOR_PROFILES.map((flavor) => {
										const kit = getFlavorKit(flavor.kitId);
										const pixUnit = summarize([{
											id: flavor.kitId,
											qty: 1
										}], { coupon: "PRIMEIRA15" }).total;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "aspect-square w-full overflow-hidden rounded-xl bg-white p-3",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
														src: flavor.image,
														alt: flavor.name,
														fallbackTitle: flavor.name,
														width: 320,
														height: 320,
														className: "size-full object-contain"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-3 flex items-center justify-between gap-2 text-xs text-[#7D6660]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "250 g" }), flavor.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-[#1E7A4C]",
														children: flavor.badge
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
													className: "mt-1 text-base font-extrabold text-[#3A1D18]",
													children: flavor.name
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
													children: flavor.description
												})
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-4 border-t border-[#EFDFD6] pt-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-2 tabular-nums",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-lg font-extrabold text-[#C21A35]",
															children: formatBRL(pixUnit)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] font-semibold text-[#3A1D18]",
															children: "no Pix"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-[11px] text-[#7D6660] line-through",
															children: formatBRL(kit.oldPrice)
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => handleChooseSingleToFinish(flavor.kitId),
													className: "mt-2.5 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#3A1D18] px-4 text-xs font-bold text-white transition-colors hover:bg-[#C21A35]",
													children: ["Escolher ", flavor.shortName]
												})]
											})]
										}, flavor.kitId);
									})
								})]
							})
						]
					}),
					stage === "finalizacao" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "quizz-close-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									children: "Última etapa · Finalização"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									id: "quizz-close-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									children: [
										"Seu momento Crocá está",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: "chegando"
										}),
										"!"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									children: "Olha só o que preparamos para você! Você escolheu uma experiência diferente, e queremos que ela chegue até você da melhor maneira."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-9 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 border-b border-[#F3E6DE] pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-lg font-extrabold text-[#3A1D18]",
												children: "Seus sabores escolhidos"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold tabular-nums text-[#7D6660]",
												children: [
													finalPixSummary.count,
													" ",
													finalPixSummary.count === 1 ? "pacote" : "pacotes",
													" ·",
													" ",
													finalPixSummary.count * 250,
													" g"
												]
											})]
										}),
										finalPixSummary.lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-8 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-[#6E5650]",
												children: "Nenhum pacote selecionado ainda."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => handleChooseSingleToFinish(recommendation.primary.kitId),
												className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white",
												children: ["Restaurar ", recommendation.primary.name]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "divide-y divide-[#F3E6DE]",
											children: finalPixSummary.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "flex items-center gap-4 py-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "size-16 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-[#FFF8F1] p-1.5",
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
															children: [
																"Pacote 250 g · ",
																formatBRL(line.kit.price),
																" un."
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setSelectedItems((prev) => setQty(prev, line.id, line.qty - 1)),
																"aria-label": `Diminuir quantidade de ${line.kit.title}`,
																className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																children: "−"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "min-w-7 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]",
																children: line.qty
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => setSelectedItems((prev) => setQty(prev, line.id, Math.min(20, line.qty + 1))),
																"aria-label": `Aumentar quantidade de ${line.kit.title}`,
																className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																children: "+"
															})
														]
													})
												]
											}, line.id))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 border-t border-[#F3E6DE] pt-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#6E5650]",
												children: "Quer acrescentar mais um sabor?"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2.5 flex flex-wrap gap-1.5",
												children: FLAVOR_PROFILES.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSelectedItems((prev) => addItem(prev, f.kitId, 1)),
													className: "rounded-lg border border-[#EFDFD6] bg-[#FFF8F1] px-2.5 py-1.5 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
													children: ["+ ", f.shortName]
												}, f.kitId))
											})]
										})
									]
								}), finalPixSummary.count > 0 && finalPixSummary.count < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid items-center gap-4 rounded-3xl border border-[#EFDFD6] bg-[#FDEEF0] p-5 sm:grid-cols-[110px_1fr] sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-square w-24 overflow-hidden rounded-2xl bg-white p-2 sm:w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
											src: "/croca/embalagens/mix-3-sabores.webp?v=3",
											alt: "Mix Crocá com 3 sabores",
											fallbackTitle: "Mix 3 sabores",
											width: 240,
											height: 240,
											className: "size-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-bold text-[#C21A35]",
											children: "Sugestão do consultor"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 text-base font-extrabold text-[#3A1D18]",
											children: "Que tal aproveitar e montar seu mix com 3 sabores?"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs leading-relaxed text-[#523E39] sm:text-sm",
											children: [
												"Assim você conhece diferentes combinações (750 g) e ultrapassa ",
												formatBRL(FREE_SHIPPING_MIN),
												" para aproveitar o frete grátis da loja."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: handleUpgradeSelectionTo3Pack,
											className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#3A1D18] px-5 text-xs font-extrabold text-white transition-colors hover:bg-[#C21A35]",
											children: "Completar meu mix com 3 sabores"
										})
									] })]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_10px_28px_rgb(58_29_24_/_0.06)] sm:p-7",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "quizz-cep",
											className: "block text-sm font-extrabold text-[#3A1D18]",
											children: "Previsão de entrega calculada pelo CEP"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-xs text-[#6E5650]",
											children: [
												"Despacho de ",
												DISPATCH_ORIGIN,
												" em até 24 h úteis após a confirmação."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-3 flex gap-2",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "quizz-cep",
												type: "text",
												inputMode: "numeric",
												placeholder: "00000-000",
												value: cep,
												onChange: (e) => setCep(formatCepMask(e.target.value)),
												className: "h-11 flex-1 rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-4 text-sm font-semibold tabular-nums text-[#3A1D18] outline-none transition-colors focus:border-[#C21A35] focus:bg-white"
											})
										}),
										cepLookup.status === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-[#6E5650]",
											children: "Consultando CEP…"
										}),
										cepLookup.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs font-semibold text-[#C21A35]",
											children: "CEP não localizado. Você ainda pode confirmar o endereço completo no checkout."
										}),
										cepLookup.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 space-y-2",
											children: [cepLookup.city && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#1E7A4C]",
												children: [
													"Entrega disponível para ",
													cepLookup.city,
													" - ",
													cepLookup.uf
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-1.5",
												role: "radiogroup",
												"aria-label": "Opções de envio",
												children: SHIPPING_METHODS.map((m) => {
													const chosen = selectedShip === m.id;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "radio",
														"aria-checked": chosen,
														onClick: () => setSelectedShip(m.id),
														className: `flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${chosen ? "border-[#C21A35] bg-[#FDEEF0]/50" : "border-[#EFDFD6] bg-[#FFF8F1]/60 hover:border-[#C21A35]/40"}`,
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
												})
											})]
										})
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 space-y-2.5 border-t border-[#F3E6DE] pt-5 text-sm tabular-nums",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[#523E39]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													"Subtotal (",
													finalPixSummary.count,
													" ",
													finalPixSummary.count === 1 ? "pacote" : "pacotes",
													")"
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatBRL(finalPixSummary.subtotal) })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[#1E7A4C]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Desconto Pix (PRIMEIRA15 · 15% OFF)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold",
													children: ["− ", formatBRL(finalPixSummary.discount)]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between text-[#523E39]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Frete estimado" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-[#1E7A4C]",
													children: finalPixSummary.shipping === null ? "Correios Grátis no checkout" : finalPixSummary.shipping === 0 ? "Grátis" : formatBRL(finalPixSummary.shipping)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-baseline justify-between border-t border-[#EFDFD6] pt-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base font-extrabold text-[#3A1D18]",
													children: "Total no Pix"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-2xl font-extrabold text-[#C21A35]",
													children: formatBRL(finalPixSummary.total)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-right text-xs text-[#6E5650]",
												children: [
													"ou ",
													MAX_INSTALLMENTS,
													"x de ",
													formatBRL(finalCardSummary.installment),
													" no cartão de crédito"
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: selectedItems.length === 0,
											onClick: () => commitToRealStoreCart("checkout"),
											className: "inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgb(194_26_53_/_0.28)] transition-all hover:bg-[#A1152B] disabled:opacity-45",
											children: ["Finalizar meu pedido", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
												width: "17",
												height: "17",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.3",
												strokeLinecap: "round",
												strokeLinejoin: "round",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 5l7 7-7 7" })
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: selectedItems.length === 0,
											onClick: () => commitToRealStoreCart("drawer"),
											className: "inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-6 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] disabled:opacity-45",
											children: bagAddedToast ? "Adicionado à sacola!" : "Abrir na sacola para revisar"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-4 text-center text-xs leading-relaxed text-[#6E5650]",
										children: [
											"Pagamento seguro via Pix ou Cartão em até 5x · Código de rastreio enviado após o despacho ·",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "/garantia",
												className: "font-semibold text-[#3A1D18] underline underline-offset-2 hover:text-[#C21A35]",
												children: "Trocas e devoluções"
											})
										]
									})
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FDEEF0] py-14 md:py-20",
				"aria-labelledby": "quizz-sensacao-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									children: "A experiência"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "quizz-sensacao-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									children: [
										"Uma mordida,",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: "três sensações"
										}),
										"."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									children: "Não é bombom, não é bala. É o morango inteiro, leve e crocante, dentro de uma casquinha de chocolate."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto mt-8 max-w-[360px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_12px_30px_rgb(58_29_24_/_0.12)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: sensationVideoRef,
									src: "/assets/aistudio/Substituir_produto_e_traduzir_le__b14a78ec_t0-4.4_deb80231.mp4",
									poster: "/croca/video/rubi-abertura-poster.webp",
									autoPlay: true,
									muted: sensationMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": "Abrindo o pacote Crocá Rubi e servindo os morangos liofilizados cobertos com chocolate na tigela",
									className: "size-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: toggleSensationSound,
									"aria-pressed": !sensationMuted,
									className: "absolute bottom-4 right-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white",
									children: sensationMuted ? "Ouvir vídeo" : "Som ligado"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-center text-sm text-[#523E39]",
								children: [
									"A casquinha estala e o morango liofilizado aparece, ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-[#3A1D18]",
										children: "leve e crocante"
									}),
									"."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-5 md:grid-cols-3",
							children: HOME_SENSATIONS.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-[4/3] w-full overflow-hidden bg-[#FFF8F1]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
										src: card.image,
										alt: card.alt,
										fallbackTitle: card.title,
										width: 800,
										height: 600,
										className: "size-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums",
											children: card.num
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1.5 text-lg font-extrabold text-[#3A1D18]",
											children: card.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
											children: card.description
										})
									]
								})]
							}, card.num))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20",
				"aria-labelledby": "quizz-como-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-video w-full overflow-hidden lg:aspect-[4/3]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: processVideoRef,
									src: activeProcessStep.videoSrc,
									poster: activeProcessStep.poster,
									autoPlay: true,
									muted: processMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": `Vídeo da etapa ${activeProcessStep.title}`,
									className: "size-full object-cover"
								}, activeProcessStep.videoSrc)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 border-t border-white/10 bg-[#24100D]/95 px-5 py-3.5 text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#FDEEF0]",
									children: activeProcessStep.badge
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setProcessMuted((m) => !m),
									"aria-pressed": !processMuted,
									className: "inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
									children: processMuted ? "Ouvir vídeo" : "Som ligado"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
								children: "Como é feito"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "quizz-como-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl",
								style: { textWrap: "balance" },
								children: [
									"Do morango fresco ao",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
										children: "crocante"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
								children: "O segredo da textura está na liofilização, um processo que tira a água da fruta sem cozinhar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-6 space-y-2.5",
								role: "list",
								children: HOME_PROCESS_STEPS.map((item, idx) => {
									const isActive = idx === processStepIdx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setProcessStepIdx(idx),
										"aria-pressed": isActive,
										className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1]" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
											children: item.step
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]",
												children: item.description
											})]
										})]
									}) }, item.step);
								})
							})
						] })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "avaliacoes-quizz",
				className: "bg-white py-14 md:py-16",
				"aria-labelledby": "quizz-reviews-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Quem provou recomenda"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "quizz-reviews-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								children: [
									"Nota ",
									STORE_REVIEWS_SUMMARY.rating,
									" em",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										children: STORE_REVIEWS_SUMMARY.ordersCount
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-[#6E5650] sm:text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiveStars, { className: "size-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-extrabold text-[#3A1D18] tabular-nums",
										children: STORE_REVIEWS_SUMMARY.ratingLabel
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: STORE_REVIEWS_SUMMARY.repeatRate })
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-9 grid gap-5 md:grid-cols-3",
						children: STORE_REVIEWS.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiveStars, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-[#7D6660]",
									children: review.flavor
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								className: "mt-4 text-[15px] leading-relaxed text-[#3A1D18]",
								children: review.text
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
								className: "mt-5 border-t border-[#EFDFD6] pt-3.5 text-xs text-[#6E5650]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-bold text-[#3A1D18]",
										children: review.author
									}),
									" · ",
									review.city,
									" · Compra verificada"
								]
							})]
						}, review.author))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16",
				"aria-labelledby": "quizz-compare-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1000px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									children: "Por que Crocá"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "quizz-compare-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
									children: [
										"Morango com chocolate,",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: "sem pressa"
										}),
										" para comer."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 text-sm text-[#6E5650] sm:text-base",
									children: "O morango fresco com chocolate dura poucos dias na geladeira. O Crocá fica no armário e vai com você para qualquer lugar."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 overflow-x-auto rounded-2xl border border-[#EFDFD6] bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[520px] border-collapse text-left text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-[#EFDFD6] bg-[#FFF8F1]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "px-5 py-3.5 font-bold text-[#7D6660]",
											children: "Característica"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "bg-[#FDEEF0]/60 px-5 py-3.5 font-extrabold text-[#C21A35]",
											children: "Crocá"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "px-5 py-3.5 font-bold text-[#6E5650]",
											children: "Morango fresco com chocolate"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-[#F3E6DE]",
									children: HOME_COMPARISON_ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "row",
											className: "px-5 py-3.5 font-bold text-[#3A1D18]",
											children: row.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "bg-[#FDEEF0]/30 px-5 py-3.5 font-semibold text-[#3A1D18]",
											children: row.croca
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-5 py-3.5 text-[#6E5650]",
											children: row.fresh
										})
									] }, row.label))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: HOME_OCCASIONS.map((moment, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-[#EFDFD6] bg-white p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
										children: ["0", idx + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 text-base font-extrabold text-[#3A1D18]",
										children: moment.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm leading-relaxed text-[#6E5650]",
										children: moment.description
									})
								]
							}, moment.title))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "quizz-faq-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[820px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Dúvidas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "quizz-faq-title",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "Perguntas frequentes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 space-y-3",
							children: HOME_FAQS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
									className: "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C21A35] transition-transform group-open:rotate-45",
										"aria-hidden": "true",
										children: "+"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 border-t border-[#EFDFD6] pt-3 text-sm leading-relaxed text-[#523E39]",
									children: item.a
								})]
							}, item.q))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12 rounded-3xl bg-[#3A1D18] p-8 text-center text-[#FFF8F1] sm:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-2xl font-extrabold leading-tight sm:text-3xl",
									style: { textWrap: "balance" },
									children: [
										"Pronto para descobrir o seu",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
											children: "Crocá ideal"
										}),
										"?"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
									children: "Responda ao diagnóstico em segundos ou explore também nossa nova coleção completa de produtos."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap justify-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => goStage("diagnostico"),
										className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-7 text-sm font-extrabold text-white transition-colors hover:bg-[#D92341]",
										children: "Começar diagnóstico de sabor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/produtos",
										className: "inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
										children: "Ver catálogo completo"
									})]
								})
							]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { QuizzFunnelPage as component };
