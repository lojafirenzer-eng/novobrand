import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, f as formatBRL, o as MAX_INSTALLMENTS, r as DISPATCH_ORIGIN } from "./cart-BHDItRB3.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as STRAWBERRY_CLASSIC, c as getRelatedProducts, i as STORE_REVIEWS_SUMMARY, o as computeTestPixPrice, r as STORE_REVIEWS, s as findCatalogProductBySlug } from "./catalog-C_uCMAYv.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, r as addToStoreCart, t as ProductImage } from "./StoreChrome-D22DD6MS.mjs";
import { t as Route } from "./produto._slug-4EQjRjpP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._slug-U1xGz5VD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function buildProductJsonLd(product) {
	const pixPrice = computeTestPixPrice(product.promoPrice);
	return {
		"@context": "https://schema.org",
		"@type": "Product",
		name: product.name,
		sku: product.id,
		category: product.category,
		brand: {
			"@type": "Brand",
			name: "Crocá"
		},
		image: product.gallery.map((g) => g.src),
		description: product.fullDescription,
		offers: {
			"@type": "Offer",
			priceCurrency: "BRL",
			price: pixPrice.toFixed(2),
			availability: "https://schema.org/InStock",
			url: `/produto/${product.slug}`
		}
	};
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
function ProductDetailRoute() {
	const { slug } = Route.useParams();
	const product = findCatalogProductBySlug(slug);
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreChrome, {
		activeNav: "produtos",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-xl px-4 py-20 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
					children: "Catálogo Crocá"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-extrabold text-[#3A1D18]",
					children: "Produto não encontrado"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-[#6E5650]",
					children: "O link que você acessou não corresponde a um produto ativo. Veja todos os itens disponíveis no nosso catálogo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produtos",
						className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3A1D18]",
						children: "Ver todos os produtos"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex h-12 items-center justify-center rounded-full border border-[#EFDFD6] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35]",
						children: "Ir para a página inicial"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductDetailView, { product }, product.slug);
}
function ProductDetailView({ product }) {
	const [activeImgIdx, setActiveImgIdx] = (0, import_react.useState)(0);
	const [activeStep, setActiveStep] = (0, import_react.useState)(0);
	const [qty, setQty] = (0, import_react.useState)(1);
	const [addedFeedback, setAddedFeedback] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, [product.slug]);
	const galleryCount = product.gallery.length;
	const currentImage = product.gallery[activeImgIdx] ?? product.gallery[0];
	const currentProcessStep = product.howItIsMade.steps[activeStep] ?? product.howItIsMade.steps[0];
	const related = getRelatedProducts(product);
	const pixSummary = summarize([{
		id: product.id,
		qty
	}], { coupon: "PRIMEIRA15" });
	const cardSummary = summarize([{
		id: product.id,
		qty
	}], {
		coupon: null,
		method: "card"
	});
	const totalPix = pixSummary.total;
	const totalOld = cardSummary.subtotal;
	const totalSave = Math.max(0, Math.round((totalOld - totalPix) * 100) / 100);
	const cardInstallment = cardSummary.installment;
	const handleAdd = () => {
		addToStoreCart(product.id, qty);
		setAddedFeedback(true);
		setTimeout(() => setAddedFeedback(false), 1800);
	};
	const stepGallery = (delta) => {
		if (galleryCount <= 1) return;
		setActiveImgIdx((prev) => (prev + delta + galleryCount) % galleryCount);
	};
	const jsonLd = buildProductJsonLd(product);
	const specRows = [
		{
			label: "Nome comercial",
			value: product.name
		},
		{
			label: "Categoria",
			value: product.category
		},
		{
			label: "Peso de referência",
			value: product.weight
		},
		...product.preparationNote ? [{
			label: "Preparo da fruta",
			value: product.preparationNote,
			pending: true
		}] : [],
		{
			label: "Ingredientes",
			value: product.ingredients ?? "Pendente de cadastro oficial",
			pending: !product.ingredients
		},
		{
			label: "Informações nutricionais",
			value: product.nutritionalInfo ?? "Pendente de cadastro oficial",
			pending: !product.nutritionalInfo
		},
		{
			label: "Alergênicos",
			value: product.allergens ?? "Pendente de cadastro oficial — consulte o rótulo definitivo antes do consumo",
			pending: !product.allergens
		},
		{
			label: "Validade",
			value: product.shelfLife ?? "Pendente de cadastro oficial",
			pending: !product.shelfLife
		},
		{
			label: "Conservação",
			value: product.storage ?? "Pendente de cadastro oficial",
			pending: !product.storage
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreChrome, {
		activeNav: "produtos",
		extraBottomPadding: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Navegação estrutural",
					className: "flex flex-wrap items-center gap-2 text-xs text-[#7D6660] sm:text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							className: "transition-colors hover:text-[#C21A35]",
							children: "Início"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/produtos",
							className: "transition-colors hover:text-[#C21A35]",
							children: "Produtos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[#7D6660]",
							children: product.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-[#3A1D18]",
							children: product.name
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-12 pt-4 sm:px-6 md:pb-16 md:pt-7",
				"aria-labelledby": "titulo-produto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:sticky lg:top-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-white p-3 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-5",
								children: [currentImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
									src: currentImage.src,
									alt: currentImage.alt,
									fallbackTitle: product.name,
									width: 900,
									height: 900,
									loading: "eager",
									className: `size-full rounded-2xl ${activeImgIdx === 0 ? "object-contain" : "object-cover"}`
								}), galleryCount > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => stepGallery(-1),
										"aria-label": "Foto anterior",
										className: "absolute left-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:left-4 sm:size-10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 18l-6-6 6-6" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => stepGallery(1),
										"aria-label": "Próxima foto",
										className: "absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:right-4 sm:size-10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 18l6-6-6-6" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute bottom-4 right-4 rounded-full bg-[#3A1D18]/80 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#FFF8F1] backdrop-blur-xs sm:bottom-6 sm:right-6",
										"aria-live": "polite",
										children: [
											activeImgIdx + 1,
											" / ",
											galleryCount
										]
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 grid grid-cols-6 gap-1.5 sm:gap-2.5",
								role: "group",
								"aria-label": "Galeria de 6 fotos do produto",
								children: product.gallery.map((item, idx) => {
									const active = idx === activeImgIdx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setActiveImgIdx(idx),
										"aria-label": `Ver imagem ${idx + 1} de ${galleryCount}: ${item.caption}`,
										"aria-current": active ? "true" : void 0,
										className: `aspect-square w-full overflow-hidden rounded-xl border-2 bg-white p-0.5 transition-all sm:p-1 ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
											src: item.src,
											alt: "",
											fallbackTitle: product.name,
											width: 140,
											height: 140,
											className: `size-full rounded-lg ${idx === 0 ? "object-contain" : "object-cover"}`
										})
									}, item.src + idx);
								})
							}),
							currentImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-[#7D6660]",
								children: currentImage.caption
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[#C21A35]",
									children: product.category
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.shortDescription })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#avaliacoes",
							className: "mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#6E5650] transition-colors hover:text-[#C21A35] sm:text-[13px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FiveStars, { className: "size-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-extrabold text-[#3A1D18] tabular-nums",
									children: STORE_REVIEWS_SUMMARY.rating
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: STORE_REVIEWS_SUMMARY.shortCount })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-bold text-[#3A1D18]",
							children: product.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							id: "titulo-produto",
							className: "mt-1.5 text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#3A1D18]",
							style: { textWrap: "balance" },
							children: product.headline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-[15px] leading-relaxed text-[#6E5650] sm:text-base",
							children: product.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 sm:p-5",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-3xl font-extrabold tracking-tight text-[#C21A35] sm:text-4xl",
											children: formatBRL(totalPix)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#3A1D18]",
											children: "no Pix"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm text-[#7D6660] line-through",
											children: formatBRL(totalOld)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6E5650] tabular-nums sm:text-[13px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											className: "font-bold text-[#1E7A4C]",
											children: ["Economize ", formatBRL(totalSave)]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cupom PRIMEIRA15 aplicado" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"ou ",
											MAX_INSTALLMENTS,
											"x de ",
											formatBRL(cardInstallment),
											" no cartão"
										] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2.5 border-t border-[#F3E6DE] pt-2.5 text-xs leading-relaxed text-[#7D6660]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-semibold text-[#3A1D18]",
										children: "Preço temporário para teste"
									}), " · Referência de embalagem 250 g sujeita à confirmação comercial oficial."]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex h-13 items-center justify-between rounded-full border border-[#E3CFC5] bg-white px-2 sm:w-36",
								"aria-label": "Selecionar quantidade",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setQty((q) => Math.max(1, q - 1)),
										disabled: qty <= 1,
										"aria-label": "Diminuir quantidade",
										className: "inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14" })
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-8 text-center text-base font-extrabold tabular-nums text-[#3A1D18]",
										"aria-live": "polite",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setQty((q) => Math.min(20, q + 1)),
										disabled: qty >= 20,
										"aria-label": "Aumentar quantidade",
										className: "inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 5v14M5 12h14" })
										})
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleAdd,
								className: "inline-flex h-13 flex-1 items-center justify-center rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]",
								children: addedFeedback ? "Adicionado ao carrinho!" : product.ctaLabel
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `/quizz/${product.slug}`,
							className: "mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
							children: "Não sabe quantos pedir? Faça o diagnóstico em 20 segundos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-center text-xs text-[#6E5650] sm:text-left sm:text-[13px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-[#3A1D18]",
									children: "Correios Grátis"
								}),
								" para todo o Brasil · Pix com aprovação na hora ou",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-[#3A1D18]",
									children: "cartão em até 5x"
								}),
								"."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "mt-5 space-y-2.5 border-t border-[#EFDFD6] pt-5 text-sm text-[#3A1D18]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7",
										strokeLinecap: "round",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "12",
											cy: "12",
											r: "9"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 7v5l3 2" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Despacho de ",
										DISPATCH_ORIGIN,
										" em até 24 h úteis após a confirmação"
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7",
										strokeLinecap: "round",
										strokeLinejoin: "round",
										"aria-hidden": "true",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M2 6h11v10H2zM13 9h4l4 4v3h-8z" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "6",
												cy: "17.5",
												r: "1.8"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "17",
												cy: "17.5",
												r: "1.8"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correios Grátis para todo o Brasil (SEDEX e Expresso opcionais no checkout)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
										viewBox: "0 0 24 24",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.7",
										strokeLinejoin: "round",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2.8l4.2 4.2-4.2 4.2L7.8 7zM12 12.8l4.2 4.2-4.2 4.2L7.8 17zM2.8 12L7 7.8l4.2 4.2L7 16.2zM12.8 12L17 7.8l4.2 4.2-4.2 4.2z" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pix com 15% OFF automático (PRIMEIRA15) ou Cartão em até 5x" })]
								})
							]
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "avaliacoes",
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-avaliacoes",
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
								id: "titulo-avaliacoes",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								style: { textWrap: "balance" },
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#EFDFD6] bg-[#FFF8F1] px-4 py-2 text-xs text-[#6E5650] sm:text-sm",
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
				"aria-labelledby": "titulo-conheca",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Conheça o produto"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "titulo-conheca",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: [
									product.name,
									" —",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										children: product.shortDescription.replace(/\.$/, "")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-base leading-relaxed text-[#523E39]",
								children: product.fullDescription
							}),
							product.preparationNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 text-sm leading-relaxed text-[#523E39]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-[#3A1D18]",
									children: "Nota técnica transparente: "
								}), product.preparationNote]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-[#EFDFD6] bg-white p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-extrabold tracking-wide text-[#3A1D18]",
								children: "Destaques desta combinação"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-3",
								children: product.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-3 text-sm leading-relaxed text-[#3A1D18]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-1.5 inline-block size-2 shrink-0 rounded-full",
										style: { backgroundColor: product.accentHex },
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
								}, item))
							})]
						})]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "experiencia",
				className: "bg-[#FDEEF0] py-14 md:py-16",
				"aria-labelledby": "titulo-experiencia",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									id: "titulo-experiencia",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									children: product.experienceTitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									children: product.experienceText
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-9 grid gap-5 md:grid-cols-3",
							children: product.experienceCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-square w-full overflow-hidden bg-[#FFF8F1]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
										src: card.image,
										alt: card.alt,
										fallbackTitle: product.name,
										width: 640,
										height: 640,
										className: "size-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums",
											children: card.num
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]",
											children: card.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-[#6E5650]",
											children: card.description
										})
									]
								})]
							}, card.num))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 text-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleAdd,
								className: "inline-flex h-12 items-center justify-center rounded-full bg-[#3A1D18] px-7 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
								children: product.ctaLabel
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "como-e-feito",
				className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20",
				"aria-labelledby": "titulo-processo",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid items-center gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative overflow-hidden rounded-3xl border border-white/15 bg-[#2A130F] shadow-[0_18px_40px_rgb(0_0_0_/_0.28)]",
							children: currentProcessStep && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-square w-full overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
									src: currentProcessStep.image,
									alt: currentProcessStep.imageAlt,
									fallbackTitle: product.name,
									width: 800,
									height: 800,
									className: "size-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 border-t border-white/10 bg-[#2A130F]/95 px-5 py-3.5 text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#FDEEF0]",
									children: currentProcessStep.badgeLabel
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "shrink-0 font-extrabold tabular-nums text-[#FFF8F1]/70",
									children: [
										"0",
										currentProcessStep.step,
										" / 0",
										product.howItIsMade.steps.length
									]
								})]
							})] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
								children: "Como é feito"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "titulo-processo",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl",
								style: { textWrap: "balance" },
								children: [
									product.howItIsMade.titleStart,
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
										children: product.howItIsMade.titleItalic
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
								children: product.howItIsMade.lead
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-6 space-y-2.5",
								role: "list",
								children: product.howItIsMade.steps.map((item, idx) => {
									const isActive = idx === activeStep;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setActiveStep(idx),
										"aria-pressed": isActive,
										className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1] shadow-sm" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`,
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
				className: "bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-caracteristicas",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[920px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Ficha técnica"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-caracteristicas",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "Características do produto"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-2.5 max-w-xl text-sm text-[#6E5650]",
								children: "Exibimos apenas informações confirmadas. Campos ainda não fornecidos pelo rótulo oficial permanecem sinalizados como pendentes."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-8 divide-y divide-[#EFDFD6] rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1]",
						children: specRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-sm font-bold text-[#3A1D18]",
								children: row.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: `text-sm leading-relaxed ${row.pending ? "italic text-[#7D6660]" : "text-[#523E39]"}`,
								children: row.value
							})]
						}, row.label))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-[#FDEEF0] py-14 md:py-16",
				"aria-labelledby": "titulo-momentos",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
							children: "Como aproveitar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "titulo-momentos",
							className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
							children: [
								"Onde o ",
								product.name,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
									children: "combina"
								}),
								"."
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						children: product.consumptionMoments.map((moment, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-[#EFDFD6] bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-[#C21A35] tabular-nums",
									children: ["0", idx + 1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-base font-extrabold text-[#3A1D18]",
									children: moment.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
									children: moment.description
								})
							]
						}, moment.title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "py-14 md:py-16",
				"aria-labelledby": "titulo-faq-produto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[820px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
							children: "Dúvidas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "titulo-faq-produto",
							className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
							children: ["Perguntas frequentes sobre ", product.name]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 space-y-3",
						children: product.faqs.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group rounded-2xl border border-[#EFDFD6] bg-white px-5 py-4 open:shadow-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: faq.question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFF8F1] text-[#C21A35] transition-transform group-open:rotate-45",
									"aria-hidden": "true",
									children: "+"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 border-t border-[#F3E6DE] pt-3 text-sm leading-relaxed text-[#6E5650]",
								children: faq.answer
							})]
						}, faq.question))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-relacionados",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Continue explorando"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-relacionados",
								className: "mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "Produtos relacionados"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/produtos",
								className: "text-sm font-bold text-[#C21A35] transition-colors hover:text-[#3A1D18]",
								children: "Ver todo o catálogo →"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
							children: related.map((rel) => {
								const relPix = computeTestPixPrice(rel.promoPrice);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/produto/$slug",
										params: { slug: rel.slug },
										className: "block aspect-square w-full border-b border-[#EFDFD6] bg-white p-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
											src: rel.mainImage,
											alt: rel.gallery[0]?.alt || rel.name,
											fallbackTitle: rel.name,
											width: 420,
											height: 420,
											className: "size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-1 flex-col p-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-[#7D6660]",
												children: rel.category
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-1 text-base font-extrabold text-[#3A1D18]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/produto/$slug",
													params: { slug: rel.slug },
													className: "hover:text-[#C21A35]",
													children: rel.name
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
												children: rel.shortDescription
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-auto flex items-baseline justify-between pt-3 tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-base font-extrabold text-[#C21A35]",
													children: formatBRL(relPix)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/produto/$slug",
													params: { slug: rel.slug },
													className: "text-xs font-bold text-[#3A1D18] hover:text-[#C21A35]",
													children: "Conhecer →"
												})]
											})
										]
									})]
								}, rel.id);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-5 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#7D6660]",
									children: "Clássico da loja · 7 sabores"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-base font-extrabold text-[#3A1D18]",
									children: STRAWBERRY_CLASSIC.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-[#6E5650]",
									children: STRAWBERRY_CLASSIC.shortDescription
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/",
								className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#3A1D18] px-5 text-sm font-bold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white",
								children: "Ver os 7 sabores de Morango"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-[#3A1D18] py-14 text-center text-[#FFF8F1] md:py-16",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-2xl px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-2xl font-extrabold leading-tight sm:text-4xl",
							style: { textWrap: "balance" },
							children: [
								"Pronto para experimentar o",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
									children: product.name
								}),
								"?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
							children: "Adicione ao carrinho com 15% OFF no Pix usando PRIMEIRA15 ou parcele em até 5x no cartão com Correios Grátis."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleAdd,
								className: "inline-flex h-13 items-center justify-center rounded-full bg-[#C21A35] px-8 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#D92341]",
								children: product.ctaLabel
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#EFDFD6] bg-[#FFF8F1]/95 px-4 py-2.5 backdrop-blur-md md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs font-extrabold text-[#3A1D18]",
						children: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold tabular-nums text-[#C21A35]",
						children: [
							formatBRL(totalPix),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-normal text-[#6E5650]",
								children: "no Pix (teste)"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: handleAdd,
					className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-5 text-xs font-extrabold text-white",
					children: "Comprar agora"
				})]
			})
		]
	});
}
//#endregion
export { ProductDetailRoute as component };
