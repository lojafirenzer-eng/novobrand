import { i as __toESM } from "../_runtime.mjs";
import { a as DISPATCH_ORIGIN, t as BRAND_TRANSPARENCY_PILLARS } from "./cart-5r5xYibk.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, t as ProductImage } from "./StoreChrome-CFv25nSB.mjs";
import { a as getRelatedProducts, i as findCatalogProductBySlug, r as STRAWBERRY_CLASSIC } from "./catalog-CjlGqwke.mjs";
import { t as Route } from "./produto._slug-BcZ3ovoJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._slug-MfiAIZKA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var WAITLIST_KEY = "croca-waitlist-v1";
function saveWaitlistEntry(slug, email) {
	if (typeof window === "undefined") return;
	try {
		const raw = window.localStorage.getItem(WAITLIST_KEY);
		const list = raw ? JSON.parse(raw) : [];
		if (!list.some((entry) => entry.slug === slug && entry.email.toLowerCase() === email.toLowerCase())) {
			list.push({
				slug,
				email: email.trim().toLowerCase(),
				savedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			window.localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
		}
	} catch {}
}
function buildProductJsonLd(product) {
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
			availability: "https://schema.org/OutOfStock",
			url: `/produto/${product.slug}`
		}
	};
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
					children: "O link que você acessou não corresponde a um produto ativo. Veja os produtos disponíveis e os próximos lançamentos no catálogo."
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
	const [waitlistEmail, setWaitlistEmail] = (0, import_react.useState)("");
	const [waitlistSaved, setWaitlistSaved] = (0, import_react.useState)(false);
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
	const handleWaitlistSubmit = (e) => {
		e.preventDefault();
		const trimmed = waitlistEmail.trim();
		if (!trimmed || !trimmed.includes("@")) return;
		saveWaitlistEntry(product.slug, trimmed);
		setWaitlistSaved(true);
		setWaitlistEmail("");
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
			label: "Status de venda",
			value: "Pré-lançamento · Vendas temporariamente suspensas até aprovação do rótulo",
			pending: true
		},
		{
			label: "Peso líquido",
			value: `${product.weight} — aguardando confirmação definitiva`,
			pending: true
		},
		...product.preparationNote ? [{
			label: "Preparo da fruta",
			value: product.preparationNote,
			pending: true
		}] : [],
		{
			label: "Ingredientes",
			value: product.ingredients ?? "Pendente de confirmação oficial com o fornecedor",
			pending: !product.ingredients
		},
		{
			label: "Informações nutricionais",
			value: product.nutritionalInfo ?? "Pendente de confirmação oficial com o fornecedor",
			pending: !product.nutritionalInfo
		},
		{
			label: "Alergênicos",
			value: product.allergens ?? "Pendente de confirmação oficial — vendas liberadas apenas após rotulagem definitiva",
			pending: !product.allergens
		},
		{
			label: "Validade",
			value: product.shelfLife ?? "Pendente de confirmação oficial",
			pending: !product.shelfLife
		},
		{
			label: "Conservação",
			value: product.storage ?? "Pendente de confirmação oficial",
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
								"aria-label": "Galeria de fotos do produto",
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: "avisar-lancamento",
						className: "scroll-mt-24",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[#C21A35]",
										children: "Pré-lançamento · Em breve"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.category })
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
								className: "mt-5 rounded-2xl border border-[#E3CFC5] bg-white p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold uppercase tracking-[0.06em] text-[#C21A35]",
										children: "Vendas temporariamente suspensas · Pré-lançamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm leading-relaxed text-[#523E39]",
										children: [
											"Por transparência e segurança alimentar, este produto não está aberto para compra enquanto confirmamos com o fornecedor a rotulagem definitiva: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-semibold text-[#3A1D18]",
												children: "ingredientes, tabela nutricional, alergênicos, peso líquido, validade e preço final"
											}),
											"."
										]
									}),
									waitlistSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 rounded-xl border border-[#CBE4D6] bg-[#F2FAF5] p-4 text-sm text-[#1E7A4C]",
										role: "status",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block font-bold",
											children: "Interesse registrado!"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "mt-1 block text-xs text-[#2A5A3E]",
											children: [
												"Assim que a ficha técnica oficial do ",
												product.name,
												" for aprovada e as vendas abrirem, avisaremos você."
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleWaitlistSubmit,
										className: "mt-4 space-y-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											htmlFor: "waitlist-email",
											className: "block text-xs font-bold text-[#3A1D18]",
											children: [
												"Avise-me por e-mail quando ",
												product.name,
												" estiver disponível"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-2 sm:flex-row",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "waitlist-email",
												type: "email",
												required: true,
												value: waitlistEmail,
												onChange: (e) => setWaitlistEmail(e.target.value),
												placeholder: "seu@email.com.br",
												className: "h-12 flex-1 rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-4 text-sm text-[#3A1D18] outline-none transition-colors focus:border-[#C21A35] focus:bg-white"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												className: "inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold text-white transition-colors hover:bg-[#A1152B]",
												children: "Avise-me no lançamento"
											})]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-col gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quizz/$slug",
									params: { slug: product.slug },
									className: "inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
									children: "Explorar diagnóstico de pré-lançamento deste sabor"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#comprar",
									className: "inline-flex h-11 w-full items-center justify-center rounded-full bg-[#3A1D18] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
									children: "Comprar linha de Morango disponível hoje (7 sabores)"
								})]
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
											"Pedidos ativos despachados de ",
											DISPATCH_ORIGIN,
											" em até 24 h úteis após aprovação"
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
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correios Grátis para todo o Brasil em qualquer pedido (SEDEX e Expresso opcionais)" })]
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M9 12l2 2 4-4" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Direito de arrependimento garantido em 7 dias corridos (art. 49 do CDC)" })]
									})
								]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				id: "transparencia-produto",
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "titulo-transparencia-produto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Transparência Crocá"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "titulo-transparencia-produto",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								style: { textWrap: "balance" },
								children: [
									"Sem avaliações ainda — e",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										children: "nenhuma avaliação reaproveitada"
									}),
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm leading-relaxed text-[#6E5650] sm:text-base",
								children: [
									"Exibimos opiniões de clientes apenas para o produto efetivamente comprado e avaliado. Como o ",
									product.name,
									" está em pré-lançamento, as avaliações aparecerão aqui somente após a entrega dos primeiros pedidos reais deste sabor."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-9 grid gap-5 md:grid-cols-3",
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
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#avisar-lancamento",
								className: "inline-flex h-12 items-center justify-center rounded-full bg-[#3A1D18] px-7 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
								children: "Quero ser avisado no lançamento"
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
								children: "Ficha técnica em validação"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "titulo-caracteristicas",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "Características do produto"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mx-auto mt-2.5 max-w-xl text-sm text-[#6E5650]",
								children: "Não comercializamos alimentos sem rotulagem completa. Todos os campos abaixo serão publicados na íntegra antes da abertura das vendas."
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
								children: "Outros produtos em pré-lançamento"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/produtos",
								className: "text-sm font-bold text-[#C21A35] transition-colors hover:text-[#3A1D18]",
								children: "Ver todo o catálogo →"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
							children: related.map((rel) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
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
											className: "mt-auto flex items-baseline justify-between pt-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-bold text-[#C21A35]",
												children: "Pré-lançamento"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/produto/$slug",
												params: { slug: rel.slug },
												className: "text-xs font-bold text-[#3A1D18] hover:text-[#C21A35]",
												children: "Conhecer →"
											})]
										})
									]
								})]
							}, rel.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-5 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-[#1E7A4C]",
									children: "Disponível para compra hoje · 7 sabores oficiais"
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
								href: "/#comprar",
								className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-5 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]",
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
								"Quer saber assim que o",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
									children: product.name
								}),
								" abrir vendas?"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
							children: "Cadastre seu e-mail para receber o aviso assim que a rotulagem oficial for concluída — ou experimente hoje mesmo os 7 sabores de Morango Crocá."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-wrap justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#avisar-lancamento",
								className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-7 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#D92341]",
								children: "Avise-me no lançamento"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/#comprar",
								className: "inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
								children: "Comprar Morango Crocá hoje"
							})]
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold text-[#6E5650]",
						children: "Pré-lançamento · Em breve"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#avisar-lancamento",
					className: "inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-5 text-xs font-extrabold text-white",
					children: "Avise-me"
				})]
			})
		]
	});
}
//#endregion
export { ProductDetailRoute as component };
