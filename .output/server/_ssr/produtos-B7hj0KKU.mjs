import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, t as ProductImage } from "./StoreChrome-CFv25nSB.mjs";
import { n as NEW_PRODUCTS, r as STRAWBERRY_CLASSIC, t as CATALOG_CATEGORIES } from "./catalog-CjlGqwke.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produtos-B7hj0KKU.js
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
									"Linha oficial disponível hoje e",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-bold italic text-[#C21A35]",
										children: "próximos lançamentos"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-xl text-[15px] leading-relaxed text-[#6E5650] sm:text-base",
								children: "Nossa linha clássica de morango inteiro liofilizado com chocolate em 7 sabores (250 g) está disponível para compra imediata com Correios Grátis para todo o Brasil."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 rounded-xl border border-[#EFDFD6] bg-[#FFF8F1] p-3.5 text-xs leading-relaxed text-[#523E39]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-bold text-[#3A1D18]",
										children: "Transparência alimentar:"
									}),
									" os 10 novos itens abaixo estão em",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-semibold text-[#3A1D18]",
										children: "pré-lançamento com vendas temporariamente suspensas"
									}),
									" até a confirmação oficial, junto ao fornecedor, de ingredientes, tabela nutricional, alergênicos, peso líquido, validade e preço final."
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
								className: "text-xs font-semibold text-[#1E7A4C]",
								children: [
									"Disponível hoje · ",
									STRAWBERRY_CLASSIC.weight,
									" · 7 sabores oficiais"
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-xs text-[#6E5650]",
									children: ["Preço normal ", STRAWBERRY_CLASSIC.normalPriceLabel]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl font-extrabold text-[#C21A35]",
									children: STRAWBERRY_CLASSIC.pixPriceLabel
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-xs font-semibold text-[#6E5650]",
									children: "no Pix"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] text-[#7D6660]",
									children: STRAWBERRY_CLASSIC.couponNote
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.06em] text-[#C21A35]",
								children: "Pré-lançamento · Em breve"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-novos",
								className: "mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "10 próximos produtos Crocá"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-[#6E5650] sm:text-sm",
								children: "Vendas suspensas até a conclusão da ficha técnica e rotulagem oficial. Cadastre seu e-mail na página do produto para ser avisado."
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
							filtered.length === 1 ? "produto em pré-lançamento" : "produtos em pré-lançamento",
							selectedCategory !== "Todos" ? ` em ${selectedCategory}` : "",
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
						children: filtered.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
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
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-[#C21A35]",
												children: "Em breve · Pré-lançamento"
											})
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
											className: "flex items-center justify-between gap-2 border-t border-[#F3E6DE] pt-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs font-bold text-[#3A1D18]",
												children: "Vendas suspensas"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] text-[#7D6660]",
												children: "Rótulo oficial em validação"
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/produto/$slug",
												params: { slug: product.slug },
												className: "inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-4 text-xs font-bold text-white transition-colors hover:bg-[#C21A35]",
												children: "Ver detalhes e avisar-me"
											})]
										})
									})
								]
							})]
						}, product.id))
					})
				]
			})
		]
	});
}
//#endregion
export { ProdutosPage as component };
