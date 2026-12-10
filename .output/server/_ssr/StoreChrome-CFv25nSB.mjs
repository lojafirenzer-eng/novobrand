import { i as __toESM } from "../_runtime.mjs";
import { r as COMPANY_INFO, v as loadCart, w as summarize } from "./cart-5r5xYibk.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StoreChrome-CFv25nSB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductImage({ src, alt, fallbackTitle, className = "", width, height, loading = "lazy" }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed || !src) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "img",
		"aria-label": alt,
		className: `flex flex-col items-center justify-center bg-[#FDEEF0] p-6 text-center text-[#3A1D18] ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/croca/symbol.svg",
				alt: "",
				width: 36,
				height: 36,
				className: "mb-3 opacity-80"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold leading-snug",
				children: fallbackTitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-[#7D6660]",
				children: "Imagem do produto em preparação"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		width,
		height,
		loading,
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className
	});
}
var cartAssetsLoaded = false;
function ensureStoreCartAssets() {
	if (typeof document === "undefined") return;
	if (!document.querySelector("link[href=\"/cart/ps-cart.css\"]")) {
		const link = document.createElement("link");
		link.rel = "stylesheet";
		link.href = "/cart/ps-cart.css";
		document.head.appendChild(link);
	}
	if (!cartAssetsLoaded && !document.querySelector("script[src=\"/cart/ps-cart.js\"]")) {
		cartAssetsLoaded = true;
		const script = document.createElement("script");
		script.type = "module";
		script.src = "/cart/ps-cart.js";
		document.body.appendChild(script);
	}
}
function openStoreCart() {
	if (typeof window === "undefined") return;
	ensureStoreCartAssets();
	if (window.__crocaCart?.open) {
		window.__crocaCart.open();
		return;
	}
	const tryOpen = (attempts) => {
		if (window.__crocaCart?.open) window.__crocaCart.open();
		else if (attempts > 0) setTimeout(() => tryOpen(attempts - 1), 80);
	};
	tryOpen(15);
}
function StoreChrome({ children, activeNav, extraBottomPadding = false }) {
	const [cartCount, setCartCount] = (0, import_react.useState)(0);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		ensureStoreCartAssets();
		const sync = () => {
			const state = loadCart();
			setCartCount(summarize(state.items).count);
		};
		sync();
		const onUpdated = (e) => {
			const detail = e.detail;
			if (typeof detail?.count === "number") setCartCount(detail.count);
			else sync();
		};
		const onStorage = () => sync();
		window.addEventListener("croca:cart-updated", onUpdated);
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener("croca:cart-updated", onUpdated);
			window.removeEventListener("storage", onStorage);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex min-h-screen flex-col bg-[#FFF8F1] text-[#2A1512] ${extraBottomPadding ? "pb-20 md:pb-0" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "overflow-hidden bg-[#3A1D18] py-2 text-xs font-medium text-[#FFF8F1] sm:text-[13px]",
				"aria-label": "Avisos da loja",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "co-marquee flex w-max gap-10 whitespace-nowrap",
					children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-bold text-white",
								children: "Correios Grátis"
							}), " para todo o Brasil"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"1ª compra no Pix: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-white",
									children: "15% OFF"
								}),
								" com ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-white",
									children: "PRIMEIRA15"
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"Cartão em até ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-white",
									children: "5x"
								}),
								" · Despacho em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-bold text-white",
									children: "24 h úteis"
								})
							] })
						]
					}, i))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-40 border-b border-[#EFDFD6] bg-[#FFF8F1]/95 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/",
							className: "shrink-0 whitespace-nowrap",
							"aria-label": "Crocá — página inicial",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/croca/logo.svg",
								alt: "Crocá",
								width: "120",
								height: "34",
								className: "h-8 w-auto sm:h-[34px]"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "hidden items-center gap-6 text-[15px] font-medium text-[#2A1512] md:flex",
							"aria-label": "Principal",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#comprar",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									children: "Sabores"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/produtos",
									className: `shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${activeNav === "produtos" ? "font-bold text-[#C21A35]" : ""}`,
									children: "Produtos"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/quizz",
									className: `shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${activeNav === "quizz" ? "font-bold text-[#C21A35]" : ""}`,
									children: "Quizz"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/#transparencia",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									children: "Transparência"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/rastreio",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									children: "Rastrear pedido"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openStoreCart(),
								"aria-label": `Abrir carrinho (${cartCount} ${cartCount === 1 ? "item" : "itens"})`,
								className: "relative inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
									width: "24",
									height: "24",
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
									className: "js-cart-widget-amount absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C21A35] px-1 text-[11px] font-bold tabular-nums text-white",
									children: cartCount
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMenuOpen((o) => !o),
								"aria-expanded": menuOpen,
								"aria-controls": "croca-mobile-nav",
								"aria-label": menuOpen ? "Fechar menu" : "Abrir menu",
								className: "inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] md:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									width: "24",
									height: "24",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									"aria-hidden": "true",
									children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M6 6l12 12M18 6L6 18" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M4 7h16M4 12h16M4 17h16" })
								})
							})]
						})
					]
				}), menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					id: "croca-mobile-nav",
					"aria-label": "Menu mobile",
					className: "flex flex-col border-t border-[#EFDFD6] bg-[#FFF8F1] px-5 py-3 text-[15px] font-medium md:hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#comprar",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							children: "Sabores (Morango)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/produtos",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							children: "Todos os produtos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/quizz",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							children: "Quizz de sabor"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/#transparencia",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							children: "Transparência"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/rastreio",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							children: "Rastrear pedido"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "conteudo",
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "bg-[#3A1D18] text-[#FFF8F1]/85",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:py-14",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.1fr_1.15fr_0.9fr]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: "/croca/logo-white.svg",
										alt: "Crocá",
										width: "120",
										height: "34",
										className: "h-[34px] w-auto"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 max-w-xs text-sm leading-relaxed text-[#FFF8F1]/75",
										children: "Morango liofilizado crocante coberto com chocolate em 7 sabores oficiais (250 g) e linha em pré-lançamento."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-[#FFF8F1]/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1",
											children: "Compra segura · SSL"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1",
											children: "Correios Grátis"
										})]
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
									children: "Fale conosco"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-3.5 space-y-2 text-sm text-[#FFF8F1]/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#FFF8F1]/60",
												children: "Vendas:"
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: COMPANY_INFO.salesPhoneHref,
												className: "font-medium text-white hover:underline",
												children: COMPANY_INFO.salesPhone
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#FFF8F1]/60",
												children: "Telefone:"
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: COMPANY_INFO.landlinePhoneHref,
												className: "font-medium text-white hover:underline",
												children: COMPANY_INFO.landlinePhone
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[#FFF8F1]/60",
												children: "E-mail:"
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: `mailto:${COMPANY_INFO.supportEmail}`,
												className: "underline hover:text-white",
												children: COMPANY_INFO.supportEmail
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: `mailto:${COMPANY_INFO.adminEmail}`,
											className: "underline hover:text-white",
											children: COMPANY_INFO.adminEmail
										}) })
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
									children: "Endereço"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 space-y-1.5 text-sm leading-relaxed text-[#FFF8F1]/80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold text-white",
											children: COMPANY_INFO.distributionLabel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: COMPANY_INFO.districtLabel }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: COMPANY_INFO.streetAddress }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "pt-1 text-xs font-medium text-[#FFF8F1]/65",
											children: COMPANY_INFO.physicalStoreNote
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-xs font-bold uppercase tracking-[0.12em] text-white",
									children: "Loja & Políticas"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-3.5 space-y-2 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/#comprar",
											className: "transition-colors hover:text-white",
											children: "Sabores de Morango"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/produtos",
											className: "transition-colors hover:text-white",
											children: "Todos os produtos"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/quizz",
											className: "transition-colors hover:text-white",
											children: "Quizz de sabor"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/perguntas-frequentes",
											className: "transition-colors hover:text-white",
											children: "Perguntas frequentes"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/rastreio",
											className: "transition-colors hover:text-white",
											children: "Rastrear pedido"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/garantia",
											className: "transition-colors hover:text-white",
											children: "Trocas e devoluções"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/termos-e-condicoes",
											className: "transition-colors hover:text-white",
											children: "Termos e condições"
										}) }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/politica-de-privacidade",
											className: "transition-colors hover:text-white",
											children: "Política de privacidade"
										}) })
									]
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 grid gap-6 border-t border-white/15 pt-7 text-xs text-[#FFF8F1]/80 md:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold uppercase tracking-[0.12em] text-white",
								children: "Pague com"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-semibold text-white",
									children: "Pix · Com desconto no pedido"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-md border border-white/15 bg-white/5 px-2.5 py-1",
									children: ["Cartão de crédito: ", COMPANY_INFO.paymentBrands.join(" · ")]
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "md:text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold uppercase tracking-[0.12em] text-white",
									children: "Compra segura"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[#FFF8F1]/75",
									children: "Site protegido com certificado SSL · Correios Grátis para todo o Brasil"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#FFF8F1]/65 sm:flex-row sm:items-center sm:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"© 2026 ",
								COMPANY_INFO.brandName,
								" | ",
								COMPANY_INFO.legalName,
								" - ",
								COMPANY_INFO.cnpjFormatted,
								" | Todos os direitos reservados"
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "/politica-de-privacidade",
								className: "underline hover:text-white",
								children: "Preferências de cookies e privacidade"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { openStoreCart as i, StoreChrome as n, ensureStoreCartAssets as r, ProductImage as t };
