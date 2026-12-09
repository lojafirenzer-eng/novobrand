import { i as __toESM } from "../_runtime.mjs";
import { f as formatBRL } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as STRAWBERRY_CLASSIC, n as NEW_PRODUCTS, o as computeTestPixPrice, t as CATALOG_CATEGORIES } from "./catalog-Dk2xhBSZ.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, t as ProductImage } from "./StoreChrome-CdcPArHm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produtos-G8vtK1y9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/produtos.tsx?tsr-split=component";
function ProdutosPage() {
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("Todos");
	const filtered = selectedCategory === "Todos" ? NEW_PRODUCTS : NEW_PRODUCTS.filter((p) => p.category === selectedCategory);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreChrome, {
		activeNav: "produtos",
		"data-tsd-source": "/src/routes/produtos.tsx:46:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-7",
				"data-tsd-source": "/src/routes/produtos.tsx:48:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					"aria-label": "Navegação estrutural",
					className: "flex items-center gap-2 text-xs text-[#7D6660] sm:text-sm",
					"data-tsd-source": "/src/routes/produtos.tsx:49:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							className: "transition-colors hover:text-[#C21A35]",
							"data-tsd-source": "/src/routes/produtos.tsx:50:11",
							children: "Início"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 14,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": "true",
							"data-tsd-source": "/src/routes/produtos.tsx:53:11",
							children: "/"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 17,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-semibold text-[#3A1D18]",
							"data-tsd-source": "/src/routes/produtos.tsx:54:11",
							children: "Produtos"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 18,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 13,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-10 pt-5 sm:px-6 md:pb-14 md:pt-8",
				"data-tsd-source": "/src/routes/produtos.tsx:59:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid items-stretch gap-6 rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-10",
					"data-tsd-source": "/src/routes/produtos.tsx:60:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-col justify-center",
						"data-tsd-source": "/src/routes/produtos.tsx:61:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/produtos.tsx:62:13",
								children: "Catálogo Crocá"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 26,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "mt-2.5 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#3A1D18]",
								style: { textWrap: "balance" },
								"data-tsd-source": "/src/routes/produtos.tsx:63:13",
								children: [
									"Novos sabores para ouvir o",
									" ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("em", {
										className: "font-['Lora',Georgia,serif] font-bold italic text-[#C21A35]",
										"data-tsd-source": "/src/routes/produtos.tsx:68:15",
										children: "crec"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 31,
										columnNumber: 15
									}, this),
									" em cada mordida."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 27,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-4 max-w-xl text-[15px] leading-relaxed text-[#6E5650] sm:text-base",
								"data-tsd-source": "/src/routes/produtos.tsx:70:13",
								children: "Além da nossa linha clássica de morango liofilizado em 7 sabores, conheça os 10 novos produtos da expansão Crocá — frutas com chocolate, nuts, tâmaras recheadas e snacks liofilizados."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 33,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-4 text-xs leading-relaxed text-[#7D6660]",
								"data-tsd-source": "/src/routes/produtos.tsx:73:13",
								children: [
									"Os 10 lançamentos estão abertos com ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-semibold text-[#3A1D18]",
										"data-tsd-source": "/src/routes/produtos.tsx:74:51",
										children: "preço temporário para teste"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 37,
										columnNumber: 51
									}, this),
									"; fichas técnicas finais (ingredientes, tabela nutricional e alergênicos) aguardam cadastro oficial."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 36,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "overflow-hidden rounded-2xl bg-[#FFF8F1]",
						"data-tsd-source": "/src/routes/produtos.tsx:78:11",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
							src: "/croca/produtos/colecao-gastronomia.webp",
							alt: "Seleção gastronômica dos novos produtos Crocá em tigelas de cerâmica sobre pedra clara",
							fallbackTitle: "Linha Crocá",
							width: 1400,
							height: 788,
							loading: "eager",
							className: "h-full min-h-[220px] w-full object-cover",
							"data-tsd-source": "/src/routes/produtos.tsx:79:13"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 42,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-10 sm:px-6 md:pb-12",
				"aria-labelledby": "titulo-classica",
				"data-tsd-source": "/src/routes/produtos.tsx:93:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-col gap-5 rounded-2xl border border-[#EFDFD6] bg-[#FDEEF0]/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6",
					"data-tsd-source": "/src/routes/produtos.tsx:94:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-4 sm:gap-5",
						"data-tsd-source": "/src/routes/produtos.tsx:95:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "size-20 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white p-1.5 sm:size-24",
							"data-tsd-source": "/src/routes/produtos.tsx:96:13",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
								src: STRAWBERRY_CLASSIC.image,
								alt: "Linha clássica Crocá Morango com 7 sabores",
								fallbackTitle: "Crocá Morango",
								width: 160,
								height: 160,
								className: "size-full object-contain",
								"data-tsd-source": "/src/routes/produtos.tsx:97:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 52,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/produtos.tsx:106:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-semibold text-[#7D6660]",
									"data-tsd-source": "/src/routes/produtos.tsx:107:15",
									children: [
										STRAWBERRY_CLASSIC.category,
										" · ",
										STRAWBERRY_CLASSIC.weight,
										" · 7 sabores originais"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 55,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									id: "titulo-classica",
									className: "mt-1 text-lg font-extrabold text-[#3A1D18] sm:text-xl",
									"data-tsd-source": "/src/routes/produtos.tsx:110:15",
									children: STRAWBERRY_CLASSIC.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 58,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1 max-w-xl text-sm text-[#6E5650]",
									"data-tsd-source": "/src/routes/produtos.tsx:113:15",
									children: STRAWBERRY_CLASSIC.shortDescription
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 61,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 50,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end",
						"data-tsd-source": "/src/routes/produtos.tsx:117:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "text-left tabular-nums sm:text-right",
							"data-tsd-source": "/src/routes/produtos.tsx:118:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "block text-xs text-[#7D6660] line-through",
									"data-tsd-source": "/src/routes/produtos.tsx:119:15",
									children: STRAWBERRY_CLASSIC.oldPriceLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 67,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xl font-extrabold text-[#C21A35]",
									"data-tsd-source": "/src/routes/produtos.tsx:120:15",
									children: STRAWBERRY_CLASSIC.pixPriceLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 68,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "ml-1 text-xs font-semibold text-[#6E5650]",
									"data-tsd-source": "/src/routes/produtos.tsx:121:15",
									children: "no Pix"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 69,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 66,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: STRAWBERRY_CLASSIC.href,
							className: "inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-5 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
							"data-tsd-source": "/src/routes/produtos.tsx:123:13",
							children: "Escolher sabor de morango"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 71,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 65,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 md:pb-20",
				"aria-labelledby": "titulo-novos",
				"data-tsd-source": "/src/routes/produtos.tsx:134:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-col gap-4 border-b border-[#EFDFD6] pb-5 md:flex-row md:items-end md:justify-between",
						"data-tsd-source": "/src/routes/produtos.tsx:135:9",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/produtos.tsx:136:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-[0.06em] text-[#C21A35]",
								"data-tsd-source": "/src/routes/produtos.tsx:137:13",
								children: "Expansão da linha"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 82,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								id: "titulo-novos",
								className: "mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								"data-tsd-source": "/src/routes/produtos.tsx:138:13",
								children: "10 novos produtos Crocá"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 83,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 81,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							role: "tablist",
							"aria-label": "Filtrar produtos por categoria",
							className: "flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F6ECE6] p-1",
							"data-tsd-source": "/src/routes/produtos.tsx:143:11",
							children: CATALOG_CATEGORIES.map((category) => {
								const active = selectedCategory === category;
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									role: "tab",
									"aria-selected": active,
									onClick: () => setSelectedCategory(category),
									className: `h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${active ? "bg-white text-[#3A1D18] shadow-xs" : "text-[#6E5650] hover:text-[#3A1D18]"}`,
									"data-tsd-source": "/src/routes/produtos.tsx:151:17",
									children: category
								}, category, false, {
									fileName: _jsxFileName,
									lineNumber: 91,
									columnNumber: 20
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 88,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 80,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-4 text-xs text-[#7D6660] tabular-nums",
						"data-tsd-source": "/src/routes/produtos.tsx:170:9",
						children: [
							"Mostrando ",
							filtered.length,
							" ",
							filtered.length === 1 ? "produto" : "produtos",
							selectedCategory !== "Todos" ? ` em ${selectedCategory}` : "",
							"."
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 98,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
						"data-tsd-source": "/src/routes/produtos.tsx:175:9",
						children: filtered.map((product) => {
							const pixTestPrice = computeTestPixPrice(product.promoPrice);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
								className: "group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(58_29_24_/_0.09)]",
								"data-tsd-source": "/src/routes/produtos.tsx:179:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/produto/$slug",
									params: { slug: product.slug },
									className: "block aspect-square w-full overflow-hidden border-b border-[#F3E6DE] bg-white p-5",
									"data-tsd-source": "/src/routes/produtos.tsx:183:17",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductImage, {
										src: product.mainImage,
										alt: product.gallery[0]?.alt || product.name,
										fallbackTitle: product.name,
										width: 600,
										height: 600,
										className: "size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]",
										"data-tsd-source": "/src/routes/produtos.tsx:188:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 110,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 107,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-1 flex-col p-5",
									"data-tsd-source": "/src/routes/produtos.tsx:198:17",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center gap-2 text-xs text-[#7D6660]",
											"data-tsd-source": "/src/routes/produtos.tsx:199:19",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"data-tsd-source": "/src/routes/produtos.tsx:200:21",
													children: product.category
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 115,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/produtos.tsx:201:21",
													children: "·"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 116,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"data-tsd-source": "/src/routes/produtos.tsx:202:21",
													children: "Preço teste"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 117,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 114,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
											className: "mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]",
											"data-tsd-source": "/src/routes/produtos.tsx:205:19",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
												to: "/produto/$slug",
												params: { slug: product.slug },
												className: "transition-colors hover:text-[#C21A35]",
												"data-tsd-source": "/src/routes/produtos.tsx:206:21",
												children: product.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 121,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 120,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
											"data-tsd-source": "/src/routes/produtos.tsx:215:19",
											children: product.shortDescription
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 128,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-auto pt-5",
											"data-tsd-source": "/src/routes/produtos.tsx:217:19",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex items-baseline justify-between gap-2 border-t border-[#F3E6DE] pt-4 tabular-nums",
												"data-tsd-source": "/src/routes/produtos.tsx:218:21",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
													"data-tsd-source": "/src/routes/produtos.tsx:219:23",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "block text-xs text-[#7D6660] line-through",
														"data-tsd-source": "/src/routes/produtos.tsx:220:25",
														children: formatBRL(product.price)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 133,
														columnNumber: 25
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
														className: "flex items-baseline gap-1.5",
														"data-tsd-source": "/src/routes/produtos.tsx:221:25",
														children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															className: "text-xl font-extrabold text-[#C21A35]",
															"data-tsd-source": "/src/routes/produtos.tsx:222:27",
															children: formatBRL(pixTestPrice)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 135,
															columnNumber: 27
														}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															className: "text-xs font-semibold text-[#6E5650]",
															"data-tsd-source": "/src/routes/produtos.tsx:223:27",
															children: "no Pix"
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 136,
															columnNumber: 27
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 134,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 132,
													columnNumber: 23
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
													to: "/produto/$slug",
													params: { slug: product.slug },
													className: "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-4 text-xs font-bold text-white transition-colors hover:bg-[#3A1D18]",
													"data-tsd-source": "/src/routes/produtos.tsx:226:23",
													children: "Ver produto"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 139,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 131,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 130,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 113,
									columnNumber: 17
								}, this)]
							}, product.id, true, {
								fileName: _jsxFileName,
								lineNumber: 106,
								columnNumber: 18
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 103,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 79,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 10
	}, this);
}
//#endregion
export { ProdutosPage as component };
