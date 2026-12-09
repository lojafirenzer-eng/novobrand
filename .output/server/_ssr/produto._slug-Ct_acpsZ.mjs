import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, f as formatBRL, o as MAX_INSTALLMENTS, r as DISPATCH_ORIGIN } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as STRAWBERRY_CLASSIC, c as getRelatedProducts, i as STORE_REVIEWS_SUMMARY, o as computeTestPixPrice, r as STORE_REVIEWS, s as findCatalogProductBySlug } from "./catalog-Dk2xhBSZ.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, r as addToStoreCart, t as ProductImage } from "./StoreChrome-CdcPArHm.mjs";
import { t as Route } from "./produto._slug-BpIrt_tq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._slug-Ct_acpsZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/produto.$slug.tsx?tsr-split=component";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "inline-flex items-center gap-0.5 text-[#C21A35]",
		"aria-hidden": "true",
		"data-tsd-source": "/src/routes/produto.$slug.tsx:70:5",
		children: Array.from({ length: 5 }).map((_, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			className,
			viewBox: "0 0 20 20",
			fill: "currentColor",
			"data-tsd-source": "/src/routes/produto.$slug.tsx:72:9",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.176 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:73:11"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 11
			}, this)
		}, idx, false, {
			fileName: _jsxFileName,
			lineNumber: 39,
			columnNumber: 24
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 36,
		columnNumber: 10
	}, this);
}
function ProductDetailRoute() {
	const { slug } = Route.useParams();
	const product = findCatalogProductBySlug(slug);
	if (!product) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreChrome, {
		activeNav: "produtos",
		"data-tsd-source": "/src/routes/produto.$slug.tsx:86:7",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
			className: "mx-auto max-w-xl px-4 py-20 text-center",
			"data-tsd-source": "/src/routes/produto.$slug.tsx:87:9",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:88:11",
					children: "Catálogo Crocá"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-2 text-3xl font-extrabold text-[#3A1D18]",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:89:11",
					children: "Produto não encontrado"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-3 text-sm leading-relaxed text-[#6E5650]",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:90:11",
					children: "O link que você acessou não corresponde a um produto ativo. Veja todos os itens disponíveis no nosso catálogo."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-7 flex flex-wrap justify-center gap-3",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:93:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/produtos",
						className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3A1D18]",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:94:13",
						children: "Ver todos os produtos"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "inline-flex h-12 items-center justify-center rounded-full border border-[#EFDFD6] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35]",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:100:13",
						children: "Ir para a página inicial"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 61,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 12
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductDetailView, {
		product,
		"data-tsd-source": "/src/routes/produto.$slug.tsx:112:10"
	}, product.slug, false, {
		fileName: _jsxFileName,
		lineNumber: 68,
		columnNumber: 10
	}, this);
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreChrome, {
		activeNav: "produtos",
		extraBottomPadding: true,
		"data-tsd-source": "/src/routes/produto.$slug.tsx:185:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) },
				"data-tsd-source": "/src/routes/produto.$slug.tsx:186:7"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 155,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-6",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:192:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					"aria-label": "Navegação estrutural",
					className: "flex flex-wrap items-center gap-2 text-xs text-[#7D6660] sm:text-sm",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:193:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							className: "transition-colors hover:text-[#C21A35]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:194:11",
							children: "Início"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 162,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": "true",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:197:11",
							children: "/"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 165,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/produtos",
							className: "transition-colors hover:text-[#C21A35]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:198:11",
							children: "Produtos"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 166,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": "true",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:201:11",
							children: "/"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 169,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-[#7D6660]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:202:11",
							children: product.category
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 170,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": "true",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:203:11",
							children: "/"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 171,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-semibold text-[#3A1D18]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:204:11",
							children: product.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 172,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 161,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 160,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-12 pt-4 sm:px-6 md:pb-16 md:pt-7",
				"aria-labelledby": "titulo-produto",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:209:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:210:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "lg:sticky lg:top-24",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:212:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-white p-3 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-5",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:213:13",
								children: [currentImage && /* @__PURE__ */ (void 0)(ProductImage, {
									src: currentImage.src,
									alt: currentImage.alt,
									fallbackTitle: product.name,
									width: 900,
									height: 900,
									loading: "eager",
									className: `size-full rounded-2xl ${activeImgIdx === 0 ? "object-contain" : "object-cover"}`,
									"data-tsd-source": "/src/routes/produto.$slug.tsx:215:17"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 182,
									columnNumber: 32
								}, this), galleryCount > 1 && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
									/* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => stepGallery(-1),
										"aria-label": "Foto anterior",
										className: "absolute left-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:left-4 sm:size-10",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:230:19",
										children: /* @__PURE__ */ (void 0)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:236:21",
											children: /* @__PURE__ */ (void 0)("path", {
												d: "M15 18l-6-6 6-6",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:237:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 187,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 186,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 185,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => stepGallery(1),
										"aria-label": "Próxima foto",
										className: "absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:right-4 sm:size-10",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:240:19",
										children: /* @__PURE__ */ (void 0)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2.2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:246:21",
											children: /* @__PURE__ */ (void 0)("path", {
												d: "M9 18l6-6-6-6",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:247:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 192,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 191,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 190,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("span", {
										className: "absolute bottom-4 right-4 rounded-full bg-[#3A1D18]/80 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#FFF8F1] backdrop-blur-xs sm:bottom-6 sm:right-6",
										"aria-live": "polite",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:250:19",
										children: [
											activeImgIdx + 1,
											" / ",
											galleryCount
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 195,
										columnNumber: 19
									}, this)
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 184,
									columnNumber: 36
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 181,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-3 grid grid-cols-6 gap-1.5 sm:gap-2.5",
								role: "group",
								"aria-label": "Galeria de 6 fotos do produto",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:260:13",
								children: product.gallery.map((item, idx) => {
									const active = idx === activeImgIdx;
									return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										onClick: () => setActiveImgIdx(idx),
										"aria-label": `Ver imagem ${idx + 1} de ${galleryCount}: ${item.caption}`,
										"aria-current": active ? "true" : void 0,
										className: `aspect-square w-full overflow-hidden rounded-xl border-2 bg-white p-0.5 transition-all sm:p-1 ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`,
										"data-tsd-source": "/src/routes/produto.$slug.tsx:264:19",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
											src: item.src,
											alt: "",
											fallbackTitle: product.name,
											width: 140,
											height: 140,
											className: `size-full rounded-lg ${idx === 0 ? "object-contain" : "object-cover"}`,
											"data-tsd-source": "/src/routes/produto.$slug.tsx:276:21"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 205,
											columnNumber: 21
										}, this)
									}, item.src + idx, false, {
										fileName: _jsxFileName,
										lineNumber: 204,
										columnNumber: 22
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 201,
								columnNumber: 13
							}, this),
							currentImage && /* @__PURE__ */ (void 0)("p", {
								className: "mt-2 text-xs text-[#7D6660]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:289:15",
								children: currentImage.caption
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 209,
								columnNumber: 30
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 180,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-tsd-source": "/src/routes/produto.$slug.tsx:294:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:295:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-[#C21A35]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:296:15",
										children: product.category
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 215,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:297:15",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 216,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/produto.$slug.tsx:298:15",
										children: product.shortDescription
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 217,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 214,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "#avaliacoes",
								className: "mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#6E5650] transition-colors hover:text-[#C21A35] sm:text-[13px]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:301:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FiveStars, {
										className: "size-3.5",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:305:15"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 221,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-extrabold text-[#3A1D18] tabular-nums",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:306:15",
										children: STORE_REVIEWS_SUMMARY.rating
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 222,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:307:15",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 223,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/produto.$slug.tsx:308:15",
										children: STORE_REVIEWS_SUMMARY.shortCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 224,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 220,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-sm font-bold text-[#3A1D18]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:311:13",
								children: product.name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 227,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								id: "titulo-produto",
								className: "mt-1.5 text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#3A1D18]",
								style: { textWrap: "balance" },
								"data-tsd-source": "/src/routes/produto.$slug.tsx:313:13",
								children: product.headline
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 229,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-[15px] leading-relaxed text-[#6E5650] sm:text-base",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:321:13",
								children: product.subtitle
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 235,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 sm:p-5",
								"aria-live": "polite",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:324:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:325:15",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-3xl font-extrabold tracking-tight text-[#C21A35] sm:text-4xl",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:326:17",
												children: formatBRL(totalPix)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 240,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-sm font-bold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:329:17",
												children: "no Pix"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 243,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-sm text-[#7D6660] line-through",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:330:17",
												children: formatBRL(totalOld)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 244,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 239,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6E5650] tabular-nums sm:text-[13px]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:333:15",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
												className: "font-bold text-[#1E7A4C]",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:334:17",
												children: ["Economize ", formatBRL(totalSave)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 248,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:335:17",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 249,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"data-tsd-source": "/src/routes/produto.$slug.tsx:336:17",
												children: "Cupom PRIMEIRA15 aplicado"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 250,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:337:17",
												children: "·"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 251,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"data-tsd-source": "/src/routes/produto.$slug.tsx:338:17",
												children: [
													"ou ",
													MAX_INSTALLMENTS,
													"x de ",
													formatBRL(cardInstallment),
													" no cartão"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 252,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 247,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-2.5 border-t border-[#F3E6DE] pt-2.5 text-xs leading-relaxed text-[#7D6660]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:343:15",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
											className: "font-semibold text-[#3A1D18]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:344:17",
											children: "Preço temporário para teste"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 258,
											columnNumber: 17
										}, this), " · Referência de embalagem 250 g sujeita à confirmação comercial oficial."]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 257,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 238,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:349:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "inline-flex h-13 items-center justify-between rounded-full border border-[#E3CFC5] bg-white px-2 sm:w-36",
									"aria-label": "Selecionar quantidade",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:350:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											onClick: () => setQty((q) => Math.max(1, q - 1)),
											disabled: qty <= 1,
											"aria-label": "Diminuir quantidade",
											className: "inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:354:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
												width: "16",
												height: "16",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.2",
												strokeLinecap: "round",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:361:19",
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
													d: "M5 12h14",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:362:21"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 267,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 266,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 265,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "min-w-8 text-center text-base font-extrabold tabular-nums text-[#3A1D18]",
											"aria-live": "polite",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:365:17",
											children: qty
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 270,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											onClick: () => setQty((q) => Math.min(20, q + 1)),
											disabled: qty >= 20,
											"aria-label": "Aumentar quantidade",
											className: "inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:368:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
												width: "16",
												height: "16",
												viewBox: "0 0 24 24",
												fill: "none",
												stroke: "currentColor",
												strokeWidth: "2.2",
												strokeLinecap: "round",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:375:19",
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
													d: "M12 5v14M5 12h14",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:376:21"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 275,
													columnNumber: 21
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 274,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 273,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 264,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: handleAdd,
									className: "inline-flex h-13 flex-1 items-center justify-center rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:381:15",
									children: addedFeedback ? "Adicionado ao carrinho!" : product.ctaLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 280,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 263,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-center text-xs text-[#6E5650] sm:text-left sm:text-[13px]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:390:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:391:15",
										children: "Correios Grátis"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 286,
										columnNumber: 15
									}, this),
									" para todo o Brasil · Pix com aprovação na hora ou",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:392:15",
										children: "cartão em até 5x"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 287,
										columnNumber: 15
									}, this),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 285,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
								className: "mt-5 space-y-2.5 border-t border-[#EFDFD6] pt-5 text-sm text-[#3A1D18]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:396:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										className: "flex items-start gap-2.5",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:397:15",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
											className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.7",
											strokeLinecap: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:398:17",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
												cx: "12",
												cy: "12",
												r: "9",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:399:19"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 294,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
												d: "M12 7v5l3 2",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:400:19"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 295,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 293,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											"data-tsd-source": "/src/routes/produto.$slug.tsx:402:17",
											children: [
												"Despacho de ",
												DISPATCH_ORIGIN,
												" em até 24 h úteis após a confirmação"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 297,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 292,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										className: "flex items-start gap-2.5",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:404:15",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
											className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.7",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:405:17",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
													d: "M2 6h11v10H2zM13 9h4l4 4v3h-8z",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:406:19"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 301,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
													cx: "6",
													cy: "17.5",
													r: "1.8",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:407:19"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 302,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
													cx: "17",
													cy: "17.5",
													r: "1.8",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:408:19"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 303,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 300,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											"data-tsd-source": "/src/routes/produto.$slug.tsx:410:17",
											children: "Correios Grátis para todo o Brasil (SEDEX e Expresso opcionais no checkout)"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 305,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 299,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										className: "flex items-start gap-2.5",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:412:15",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
											className: "mt-0.5 size-5 shrink-0 text-[#C21A35]",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "1.7",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:413:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
												d: "M12 2.8l4.2 4.2-4.2 4.2L7.8 7zM12 12.8l4.2 4.2-4.2 4.2L7.8 17zM2.8 12L7 7.8l4.2 4.2L7 16.2zM12.8 12L17 7.8l4.2 4.2-4.2 4.2z",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:414:19"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 309,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 308,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											"data-tsd-source": "/src/routes/produto.$slug.tsx:416:17",
											children: "Pix com 15% OFF automático (PRIMEIRA15) ou Cartão em até 5x"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 311,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 307,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 291,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 213,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 178,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 177,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				id: "avaliacoes",
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-avaliacoes",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:424:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:425:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mx-auto max-w-2xl text-center",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:426:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:427:13",
								children: "Quem provou recomenda"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 322,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "titulo-avaliacoes",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								style: { textWrap: "balance" },
								"data-tsd-source": "/src/routes/produto.$slug.tsx:428:13",
								children: [
									"Nota ",
									STORE_REVIEWS_SUMMARY.rating,
									" em",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:434:15",
										children: STORE_REVIEWS_SUMMARY.ordersCount
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 327,
										columnNumber: 15
									}, this),
									"."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 323,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#EFDFD6] bg-[#FFF8F1] px-4 py-2 text-xs text-[#6E5650] sm:text-sm",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:440:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FiveStars, {
										className: "size-4",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:441:15"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 334,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-extrabold text-[#3A1D18] tabular-nums",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:442:15",
										children: STORE_REVIEWS_SUMMARY.ratingLabel
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 335,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:443:15",
										children: "·"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 336,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/produto.$slug.tsx:444:15",
										children: STORE_REVIEWS_SUMMARY.repeatRate
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 337,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 333,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 321,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-9 grid gap-5 md:grid-cols-3",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:448:11",
						children: STORE_REVIEWS.map((review) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
							className: "flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:450:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/routes/produto.$slug.tsx:454:17",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:455:19",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FiveStars, {
										className: "size-3.5",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:456:21"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 345,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "text-xs font-bold text-[#7D6660]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:457:21",
										children: review.flavor
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 346,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 344,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
									className: "mt-4 text-[15px] leading-relaxed text-[#3A1D18]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:459:19",
									children: review.text
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 348,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 343,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
								className: "mt-5 border-t border-[#EFDFD6] pt-3.5 text-xs text-[#6E5650]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:463:17",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:464:19",
										children: review.author
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 353,
										columnNumber: 19
									}, this),
									" · ",
									review.city,
									" · Compra verificada"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 352,
								columnNumber: 17
							}, this)]
						}, review.author, true, {
							fileName: _jsxFileName,
							lineNumber: 342,
							columnNumber: 42
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 341,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 320,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 319,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16",
				"aria-labelledby": "titulo-conheca",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:473:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:474:9",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:475:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/produto.$slug.tsx:476:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:477:15",
									children: "Conheça o produto"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 365,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "titulo-conheca",
									className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:478:15",
									children: [
										product.name,
										" —",
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:480:17",
											children: product.shortDescription.replace(/\.$/, "")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 368,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 366,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-4 text-base leading-relaxed text-[#523E39]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:484:15",
									children: product.fullDescription
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 372,
									columnNumber: 15
								}, this),
								product.preparationNote && /* @__PURE__ */ (void 0)("div", {
									className: "mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 text-sm leading-relaxed text-[#523E39]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:487:17",
									children: [/* @__PURE__ */ (void 0)("strong", {
										className: "font-bold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:488:19",
										children: "Nota técnica transparente: "
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 375,
										columnNumber: 19
									}, this), product.preparationNote]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 374,
									columnNumber: 43
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 364,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-[#EFDFD6] bg-white p-6",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:494:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "text-sm font-extrabold tracking-wide text-[#3A1D18]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:495:15",
								children: "Destaques desta combinação"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 381,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
								className: "mt-4 space-y-3",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:496:15",
								children: product.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
									className: "flex items-start gap-3 text-sm leading-relaxed text-[#3A1D18]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:498:19",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "mt-1.5 inline-block size-2 shrink-0 rounded-full",
										style: { backgroundColor: product.accentHex },
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:499:21"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 384,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										"data-tsd-source": "/src/routes/produto.$slug.tsx:504:21",
										children: item
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 387,
										columnNumber: 21
									}, this)]
								}, item, true, {
									fileName: _jsxFileName,
									lineNumber: 383,
									columnNumber: 49
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 382,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 380,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 363,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 362,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 361,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				id: "experiencia",
				className: "bg-[#FDEEF0] py-14 md:py-16",
				"aria-labelledby": "titulo-experiencia",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:514:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:515:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mx-auto max-w-2xl text-center",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:516:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:517:13",
									children: "A experiência"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 399,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "titulo-experiencia",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/produto.$slug.tsx:518:13",
									children: product.experienceTitle
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 400,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:525:13",
									children: product.experienceText
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 405,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 398,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-9 grid gap-5 md:grid-cols-3",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:530:11",
							children: product.experienceCards.map((card) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
								className: "flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:532:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "aspect-square w-full overflow-hidden bg-[#FFF8F1]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:536:17",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
										src: card.image,
										alt: card.alt,
										fallbackTitle: product.name,
										width: 640,
										height: 640,
										className: "size-full object-cover",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:537:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 413,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 412,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-1 flex-col p-5",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:546:17",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:547:19",
											children: card.num
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 416,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
											className: "mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:548:19",
											children: card.title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 417,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-2 text-sm leading-relaxed text-[#6E5650]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:549:19",
											children: card.description
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 418,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 415,
									columnNumber: 17
								}, this)]
							}, card.num, true, {
								fileName: _jsxFileName,
								lineNumber: 411,
								columnNumber: 50
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 410,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 text-center",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:555:11",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: handleAdd,
								className: "inline-flex h-12 items-center justify-center rounded-full bg-[#3A1D18] px-7 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:556:13",
								children: product.ctaLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 424,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 423,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 397,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 396,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				id: "como-e-feito",
				className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20",
				"aria-labelledby": "titulo-processo",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:568:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:569:9",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid items-center gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-12",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:570:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative overflow-hidden rounded-3xl border border-white/15 bg-[#2A130F] shadow-[0_18px_40px_rgb(0_0_0_/_0.28)]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:572:13",
							children: currentProcessStep && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("div", {
								className: "aspect-square w-full overflow-hidden",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:575:19",
								children: /* @__PURE__ */ (void 0)(ProductImage, {
									src: currentProcessStep.image,
									alt: currentProcessStep.imageAlt,
									fallbackTitle: product.name,
									width: 800,
									height: 800,
									className: "size-full object-cover",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:576:21"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 439,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 438,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "flex items-center justify-between gap-3 border-t border-white/10 bg-[#2A130F]/95 px-5 py-3.5 text-xs sm:text-sm",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:585:19",
								children: [/* @__PURE__ */ (void 0)("span", {
									className: "font-bold text-[#FDEEF0]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:586:21",
									children: currentProcessStep.badgeLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 442,
									columnNumber: 21
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "shrink-0 font-extrabold tabular-nums text-[#FFF8F1]/70",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:587:21",
									children: [
										"0",
										currentProcessStep.step,
										" / 0",
										product.howItIsMade.steps.length
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 443,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 441,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 437,
								columnNumber: 38
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 436,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/produto.$slug.tsx:596:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:597:15",
									children: "Como é feito"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 452,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "titulo-processo",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl",
									style: { textWrap: "balance" },
									"data-tsd-source": "/src/routes/produto.$slug.tsx:598:15",
									children: [
										product.howItIsMade.titleStart,
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:604:17",
											children: product.howItIsMade.titleItalic
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 457,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 453,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:608:15",
									children: product.howItIsMade.lead
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 461,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
									className: "mt-6 space-y-2.5",
									role: "list",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:612:15",
									children: product.howItIsMade.steps.map((item, idx) => {
										const isActive = idx === activeStep;
										return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/routes/produto.$slug.tsx:616:21",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
												type: "button",
												onClick: () => setActiveStep(idx),
												"aria-pressed": isActive,
												className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1] shadow-sm" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`,
												"data-tsd-source": "/src/routes/produto.$slug.tsx:617:23",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
													"data-tsd-source": "/src/routes/produto.$slug.tsx:627:25",
													children: item.step
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 470,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "block",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:634:25",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
														className: "block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]",
														"data-tsd-source": "/src/routes/produto.$slug.tsx:635:27",
														children: item.title
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 474,
														columnNumber: 27
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]",
														"data-tsd-source": "/src/routes/produto.$slug.tsx:638:27",
														children: item.description
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 477,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 473,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 469,
												columnNumber: 23
											}, this)
										}, item.step, false, {
											fileName: _jsxFileName,
											lineNumber: 468,
											columnNumber: 24
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 465,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 451,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 433,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 432,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-caracteristicas",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:653:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[920px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:654:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-center",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:655:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:656:13",
								children: "Ficha técnica"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 494,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "titulo-caracteristicas",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:657:13",
								children: "Características do produto"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 495,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mx-auto mt-2.5 max-w-xl text-sm text-[#6E5650]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:660:13",
								children: "Exibimos apenas informações confirmadas. Campos ainda não fornecidos pelo rótulo oficial permanecem sinalizados como pendentes."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 498,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 493,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
						className: "mt-8 divide-y divide-[#EFDFD6] rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1]",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:665:11",
						children: specRows.map((row) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:667:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
								className: "text-sm font-bold text-[#3A1D18]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:668:17",
								children: row.label
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 505,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
								className: `text-sm leading-relaxed ${row.pending ? "italic text-[#7D6660]" : "text-[#523E39]"}`,
								"data-tsd-source": "/src/routes/produto.$slug.tsx:669:17",
								children: row.value
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 506,
								columnNumber: 17
							}, this)]
						}, row.label, true, {
							fileName: _jsxFileName,
							lineNumber: 504,
							columnNumber: 34
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 503,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 492,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 491,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "bg-[#FDEEF0] py-14 md:py-16",
				"aria-labelledby": "titulo-momentos",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:679:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:680:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-center",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:681:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:682:13",
							children: "Como aproveitar"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 518,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							id: "titulo-momentos",
							className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:683:13",
							children: [
								"Onde o ",
								product.name,
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
									className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:685:15",
									children: "combina"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 521,
									columnNumber: 15
								}, this),
								"."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 519,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 517,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:689:11",
						children: product.consumptionMoments.map((moment, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-[#EFDFD6] bg-white p-5",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:691:15",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold text-[#C21A35] tabular-nums",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:692:17",
									children: ["0", idx + 1]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 527,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
									className: "mt-2 text-base font-extrabold text-[#3A1D18]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:693:17",
									children: moment.title
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 528,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:694:17",
									children: moment.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 529,
									columnNumber: 17
								}, this)
							]
						}, moment.title, true, {
							fileName: _jsxFileName,
							lineNumber: 526,
							columnNumber: 62
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 525,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 516,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 515,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "py-14 md:py-16",
				"aria-labelledby": "titulo-faq-produto",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:702:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[820px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:703:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-center",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:704:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:705:13",
							children: "Dúvidas"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 539,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							id: "titulo-faq-produto",
							className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:706:13",
							children: ["Perguntas frequentes sobre ", product.name]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 540,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 538,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 space-y-3",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:711:11",
						children: product.faqs.map((faq) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("details", {
							className: "group rounded-2xl border border-[#EFDFD6] bg-white px-5 py-4 open:shadow-xs",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:713:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("summary", {
								className: "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:717:17",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"data-tsd-source": "/src/routes/produto.$slug.tsx:718:19",
									children: faq.question
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 548,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFF8F1] text-[#C21A35] transition-transform group-open:rotate-45",
									"aria-hidden": "true",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:719:19",
									children: "+"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 549,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 547,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 border-t border-[#F3E6DE] pt-3 text-sm leading-relaxed text-[#6E5650]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:726:17",
								children: faq.answer
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 553,
								columnNumber: 17
							}, this)]
						}, faq.question, true, {
							fileName: _jsxFileName,
							lineNumber: 546,
							columnNumber: 38
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 545,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 537,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 536,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-relacionados",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:736:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:737:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:738:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/routes/produto.$slug.tsx:739:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:740:15",
									children: "Continue explorando"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 566,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "titulo-relacionados",
									className: "mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:741:15",
									children: "Produtos relacionados"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 567,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 565,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
								to: "/produtos",
								className: "text-sm font-bold text-[#C21A35] transition-colors hover:text-[#3A1D18]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:745:13",
								children: "Ver todo o catálogo →"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 571,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 564,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:753:11",
							children: related.map((rel) => {
								const relPix = computeTestPixPrice(rel.promoPrice);
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
									className: "group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:757:17",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
										to: "/produto/$slug",
										params: { slug: rel.slug },
										className: "block aspect-square w-full border-b border-[#EFDFD6] bg-white p-4",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:761:19",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
											src: rel.mainImage,
											alt: rel.gallery[0]?.alt || rel.name,
											fallbackTitle: rel.name,
											width: 420,
											height: 420,
											className: "size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]",
											"data-tsd-source": "/src/routes/produto.$slug.tsx:766:21"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 583,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 580,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-1 flex-col p-4",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:775:19",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-xs text-[#7D6660]",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:776:21",
												children: rel.category
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 586,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
												className: "mt-1 text-base font-extrabold text-[#3A1D18]",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:777:21",
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
													to: "/produto/$slug",
													params: { slug: rel.slug },
													className: "hover:text-[#C21A35]",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:778:23",
													children: rel.name
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 588,
													columnNumber: 23
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 587,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:782:21",
												children: rel.shortDescription
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 594,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "mt-auto flex items-baseline justify-between pt-3 tabular-nums",
												"data-tsd-source": "/src/routes/produto.$slug.tsx:783:21",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "text-base font-extrabold text-[#C21A35]",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:784:23",
													children: formatBRL(relPix)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 596,
													columnNumber: 23
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
													to: "/produto/$slug",
													params: { slug: rel.slug },
													className: "text-xs font-bold text-[#3A1D18] hover:text-[#C21A35]",
													"data-tsd-source": "/src/routes/produto.$slug.tsx:785:23",
													children: "Conhecer →"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 597,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 595,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 585,
										columnNumber: 19
									}, this)]
								}, rel.id, true, {
									fileName: _jsxFileName,
									lineNumber: 579,
									columnNumber: 20
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 576,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-5 sm:flex-row sm:items-center",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:800:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/routes/produto.$slug.tsx:801:13",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs font-semibold text-[#7D6660]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:802:15",
										children: "Clássico da loja · 7 sabores"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 611,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-0.5 text-base font-extrabold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:803:15",
										children: STRAWBERRY_CLASSIC.name
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 612,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-sm text-[#6E5650]",
										"data-tsd-source": "/src/routes/produto.$slug.tsx:804:15",
										children: STRAWBERRY_CLASSIC.shortDescription
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 613,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 610,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: "/",
								className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#3A1D18] px-5 text-sm font-bold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:806:13",
								children: "Ver os 7 sabores de Morango"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 615,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 609,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 563,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 562,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "bg-[#3A1D18] py-14 text-center text-[#FFF8F1] md:py-16",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:817:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-2xl px-4 sm:px-6",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:818:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-2xl font-extrabold leading-tight sm:text-4xl",
							style: { textWrap: "balance" },
							"data-tsd-source": "/src/routes/produto.$slug.tsx:819:11",
							children: [
								"Pronto para experimentar o",
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
									className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
									"data-tsd-source": "/src/routes/produto.$slug.tsx:821:13",
									children: product.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 629,
									columnNumber: 13
								}, this),
								"?"
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 625,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:823:11",
							children: "Adicione ao carrinho com 15% OFF no Pix usando PRIMEIRA15 ou parcele em até 5x no cartão com Correios Grátis."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 631,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-7",
							"data-tsd-source": "/src/routes/produto.$slug.tsx:826:11",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: handleAdd,
								className: "inline-flex h-13 items-center justify-center rounded-full bg-[#C21A35] px-8 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#D92341]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:827:13",
								children: product.ctaLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 635,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 634,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 624,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 623,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#EFDFD6] bg-[#FFF8F1]/95 px-4 py-2.5 backdrop-blur-md md:hidden",
				"data-tsd-source": "/src/routes/produto.$slug.tsx:839:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "min-w-0",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:840:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "truncate text-xs font-extrabold text-[#3A1D18]",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:841:11",
						children: product.name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 645,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-xs font-bold tabular-nums text-[#C21A35]",
						"data-tsd-source": "/src/routes/produto.$slug.tsx:842:11",
						children: [
							formatBRL(totalPix),
							" ",
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-normal text-[#6E5650]",
								"data-tsd-source": "/src/routes/produto.$slug.tsx:843:35",
								children: "no Pix (teste)"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 647,
								columnNumber: 35
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 646,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 644,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					onClick: handleAdd,
					className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-5 text-xs font-extrabold text-white",
					"data-tsd-source": "/src/routes/produto.$slug.tsx:846:9",
					children: "Comprar agora"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 650,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 643,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 154,
		columnNumber: 10
	}, this);
}
//#endregion
export { ProductDetailRoute as component };
