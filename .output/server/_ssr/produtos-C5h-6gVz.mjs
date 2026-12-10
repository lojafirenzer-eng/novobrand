import { i as __toESM } from "../_runtime.mjs";
import { f as formatBRL } from "./cart-BHDItRB3.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as STRAWBERRY_CLASSIC, n as NEW_PRODUCTS, o as computeTestPixPrice, t as CATALOG_CATEGORIES } from "./catalog-C_uCMAYv.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, t as ProductImage } from "./StoreChrome-D22DD6MS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produtos-C5h-6gVz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProdutosPage() {
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("Todos");
	const filtered = selectedCategory === "Todos" ? NEW_PRODUCTS : NEW_PRODUCTS.filter((p) => p.category === selectedCategory);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreChrome, {
		activeNav: "produtos",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Navegação estrutural",
					className: "flex items-center gap-2 text-xs text-[#7D6660] sm:text-sm",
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
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold text-[#3A1D18]",
							children: "Produtos"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-10 pt-5 sm:px-6 md:pb-14 md:pt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-stretch gap-6 rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Catálogo Crocá"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-2.5 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#3A1D18]",
								style: { textWrap: "balance" },
								children: [
									"Novos sabores para ouvir o",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-bold italic text-[#C21A35]",
										children: "crec"
									}),
									" em cada mordida."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-xl text-[15px] leading-relaxed text-[#6E5650] sm:text-base",
								children: "Além da nossa linha clássica de morango liofilizado em 7 sabores, conheça os 10 novos produtos da expansão Crocá — frutas com chocolate, nuts, tâmaras recheadas e snacks liofilizados."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-xs leading-relaxed text-[#7D6660]",
								children: [
									"Os 10 lançamentos estão abertos com ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-semibold text-[#3A1D18]",
										children: "preço temporário para teste"
									}),
									"; fichas técnicas finais (ingredientes, tabela nutricional e alergênicos) aguardam cadastro oficial."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-2xl bg-[#FFF8F1]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
							src: "/croca/produtos/colecao-gastronomia.webp",
							alt: "Seleção gastronômica dos novos produtos Crocá em tigelas de cerâmica sobre pedra clara",
							fallbackTitle: "Linha Crocá",
							width: 1400,
							height: 788,
							loading: "eager",
							className: "h-full min-h-[220px] w-full object-cover"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-10 sm:px-6 md:pb-12",
				"aria-labelledby": "titulo-classica",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-5 rounded-2xl border border-[#EFDFD6] bg-[#FDEEF0]/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4 sm:gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "size-20 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white p-1.5 sm:size-24",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
								src: STRAWBERRY_CLASSIC.image,
								alt: "Linha clássica Crocá Morango com 7 sabores",
								fallbackTitle: "Crocá Morango",
								width: 160,
								height: 160,
								className: "size-full object-contain"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-semibold text-[#7D6660]",
								children: [
									STRAWBERRY_CLASSIC.category,
									" · ",
									STRAWBERRY_CLASSIC.weight,
									" · 7 sabores originais"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-classica",
								className: "mt-1 text-lg font-extrabold text-[#3A1D18] sm:text-xl",
								children: STRAWBERRY_CLASSIC.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 max-w-xl text-sm text-[#6E5650]",
								children: STRAWBERRY_CLASSIC.shortDescription
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-left tabular-nums sm:text-right",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-[#7D6660] line-through",
									children: STRAWBERRY_CLASSIC.oldPriceLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl font-extrabold text-[#C21A35]",
									children: STRAWBERRY_CLASSIC.pixPriceLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-xs font-semibold text-[#6E5650]",
									children: "no Pix"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: STRAWBERRY_CLASSIC.href,
							className: "inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-5 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
							children: "Escolher sabor de morango"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 md:pb-20",
				"aria-labelledby": "titulo-novos",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 border-b border-[#EFDFD6] pb-5 md:flex-row md:items-end md:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-[0.06em] text-[#C21A35]",
							children: "Expansão da linha"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "titulo-novos",
							className: "mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
							children: "10 novos produtos Crocá"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "Filtrar produtos por categoria",
							className: "flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F6ECE6] p-1",
							children: CATALOG_CATEGORIES.map((category) => {
								const active = selectedCategory === category;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": active,
									onClick: () => setSelectedCategory(category),
									className: `h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${active ? "bg-white text-[#3A1D18] shadow-xs" : "text-[#6E5650] hover:text-[#3A1D18]"}`,
									children: category
								}, category);
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-xs text-[#7D6660] tabular-nums",
						children: [
							"Mostrando ",
							filtered.length,
							" ",
							filtered.length === 1 ? "produto" : "produtos",
							selectedCategory !== "Todos" ? ` em ${selectedCategory}` : "",
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: filtered.map((product) => {
							const pixTestPrice = computeTestPixPrice(product.promoPrice);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(58_29_24_/_0.09)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/produto/$slug",
									params: { slug: product.slug },
									className: "block aspect-square w-full overflow-hidden border-b border-[#F3E6DE] bg-white p-5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
										src: product.mainImage,
										alt: product.gallery[0]?.alt || product.name,
										fallbackTitle: product.name,
										width: 600,
										height: 600,
										className: "size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-1 flex-col p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-2 text-xs text-[#7D6660]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.category }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preço teste" })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/produto/$slug",
												params: { slug: product.slug },
												className: "transition-colors hover:text-[#C21A35]",
												children: product.name
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
											children: product.shortDescription
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-auto pt-5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-baseline justify-between gap-2 border-t border-[#F3E6DE] pt-4 tabular-nums",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block text-xs text-[#7D6660] line-through",
													children: formatBRL(product.price)
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-baseline gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xl font-extrabold text-[#C21A35]",
														children: formatBRL(pixTestPrice)
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs font-semibold text-[#6E5650]",
														children: "no Pix"
													})]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/produto/$slug",
													params: { slug: product.slug },
													className: "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-4 text-xs font-bold text-white transition-colors hover:bg-[#3A1D18]",
													children: "Ver produto"
												})]
											})
										})
									]
								})]
							}, product.id);
						})
					})
				]
			})
		]
	});
}
//#endregion
export { ProdutosPage as component };
