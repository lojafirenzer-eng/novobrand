import { i as __toESM } from "../_runtime.mjs";
import { C as summarize, _ as loadCart, l as addItem, x as saveCart } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/StoreChrome-CdcPArHm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/app/applet/src/components/store/ProductImage.tsx";
function ProductImage({ src, alt, fallbackTitle, className = "", width, height, loading = "lazy" }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	if (failed || !src) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "img",
		"aria-label": alt,
		className: `flex flex-col items-center justify-center bg-[#FDEEF0] p-6 text-center text-[#3A1D18] ${className}`,
		"data-tsd-source": "/src/components/store/ProductImage.tsx:24:7",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				src: "/croca/symbol.svg",
				alt: "",
				width: 36,
				height: 36,
				className: "mb-3 opacity-80",
				"data-tsd-source": "/src/components/store/ProductImage.tsx:29:9"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 29,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-sm font-bold leading-snug",
				"data-tsd-source": "/src/components/store/ProductImage.tsx:30:9",
				children: fallbackTitle
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 30,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1 text-xs text-[#7D6660]",
				"data-tsd-source": "/src/components/store/ProductImage.tsx:31:9",
				children: "Imagem do produto em preparação"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 31,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 24,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
		src,
		alt,
		width,
		height,
		loading,
		referrerPolicy: "no-referrer",
		onError: () => setFailed(true),
		className,
		"data-tsd-source": "/src/components/store/ProductImage.tsx:37:5"
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 37,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/components/store/StoreChrome.tsx";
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
function addToStoreCart(kitId, qty = 1) {
	if (typeof window === "undefined") return;
	ensureStoreCartAssets();
	if (window.__crocaCart?.add) {
		window.__crocaCart.add(kitId, qty, true);
		return;
	}
	const current = loadCart();
	const next = {
		...current,
		items: addItem(current.items, kitId, qty)
	};
	saveCart(next);
	const count = summarize(next.items).count;
	window.dispatchEvent(new CustomEvent("croca:cart-updated", { detail: { count } }));
	const tryOpen = (attempts) => {
		if (window.__crocaCart?.open) window.__crocaCart.open();
		else if (attempts > 0) setTimeout(() => tryOpen(attempts - 1), 80);
	};
	tryOpen(15);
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `flex min-h-screen flex-col bg-[#FFF8F1] text-[#2A1512] ${extraBottomPadding ? "pb-20 md:pb-0" : ""}`,
		"data-tsd-source": "/src/components/store/StoreChrome.tsx:112:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "overflow-hidden bg-[#3A1D18] py-2 text-xs font-medium text-[#FFF8F1] sm:text-[13px]",
				"aria-label": "Avisos da loja",
				"data-tsd-source": "/src/components/store/StoreChrome.tsx:114:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "co-marquee flex w-max gap-10 whitespace-nowrap",
					"data-tsd-source": "/src/components/store/StoreChrome.tsx:115:9",
					children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex items-center gap-10",
						"data-tsd-source": "/src/components/store/StoreChrome.tsx:117:13",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:118:15",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
									className: "font-bold text-white",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:119:17",
									children: "Correios Grátis"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 119,
									columnNumber: 17
								}, this), " para todo o Brasil"]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 118,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:121:15",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-white",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:122:17",
										children: "15% OFF no Pix"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 122,
										columnNumber: 17
									}, this),
									" automático com ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-white",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:122:97",
										children: "PRIMEIRA15"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 122,
										columnNumber: 160
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 121,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:124:15",
								children: [
									"Cartão em até ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-white",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:125:31",
										children: "5x"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 31
									}, this),
									" · Despacho em ",
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
										className: "font-bold text-white",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:125:98",
										children: "24 h úteis"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 161
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 124,
								columnNumber: 15
							}, this)
						]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 117,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 115,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 114,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
				className: "sticky top-0 z-40 border-b border-[#EFDFD6] bg-[#FFF8F1]/95 backdrop-blur-md",
				"data-tsd-source": "/src/components/store/StoreChrome.tsx:133:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-4 sm:px-6",
					"data-tsd-source": "/src/components/store/StoreChrome.tsx:134:9",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							className: "shrink-0 whitespace-nowrap",
							"aria-label": "Crocá — página inicial",
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:135:11",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: "/croca/logo.svg",
								alt: "Crocá",
								width: "120",
								height: "34",
								className: "h-8 w-auto sm:h-[34px]",
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:136:13"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 136,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 135,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
							className: "hidden items-center gap-6 text-[15px] font-medium text-[#2A1512] md:flex",
							"aria-label": "Principal",
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:139:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									href: "/#comprar",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:140:13",
									children: "Sabores"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 140,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/produtos",
									className: `shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${activeNav === "produtos" ? "font-bold text-[#C21A35]" : ""}`,
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:143:13",
									children: "Produtos"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 143,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/quizz",
									className: `shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${activeNav === "quizz" ? "font-bold text-[#C21A35]" : ""}`,
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:151:13",
									children: "Quizz"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 151,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									href: "/#avaliacoes",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:159:13",
									children: "Avaliações"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 159,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									href: "/rastreio",
									className: "shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:162:13",
									children: "Rastrear pedido"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 162,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 139,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex shrink-0 items-center gap-2",
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:167:11",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => openStoreCart(),
								"aria-label": `Abrir carrinho (${cartCount} ${cartCount === 1 ? "item" : "itens"})`,
								className: "relative inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0]",
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:168:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									width: "24",
									height: "24",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									"aria-hidden": "true",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:174:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
											d: "M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20 8H7",
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:175:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 175,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
											cx: "9.5",
											cy: "19.5",
											r: "1.3",
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:176:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 176,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
											cx: "17",
											cy: "19.5",
											r: "1.3",
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:177:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 177,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 174,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "js-cart-widget-amount absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C21A35] px-1 text-[11px] font-bold tabular-nums text-white",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:179:15",
									children: cartCount
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 179,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 168,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => setMenuOpen((o) => !o),
								"aria-expanded": menuOpen,
								"aria-controls": "croca-mobile-nav",
								"aria-label": menuOpen ? "Fechar menu" : "Abrir menu",
								className: "inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] md:hidden",
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:184:13",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
									width: "24",
									height: "24",
									viewBox: "0 0 24 24",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.8",
									strokeLinecap: "round",
									"aria-hidden": "true",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:192:15",
									children: menuOpen ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
										d: "M6 6l12 12M18 6L6 18",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:193:29"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 193,
										columnNumber: 29
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
										d: "M4 7h16M4 12h16M4 17h16",
										"data-tsd-source": "/src/components/store/StoreChrome.tsx:193:65"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 193,
										columnNumber: 128
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 192,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 184,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 167,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 134,
					columnNumber: 9
				}, this), menuOpen && /* @__PURE__ */ (void 0)("nav", {
					id: "croca-mobile-nav",
					"aria-label": "Menu mobile",
					className: "flex flex-col border-t border-[#EFDFD6] bg-[#FFF8F1] px-5 py-3 text-[15px] font-medium md:hidden",
					"data-tsd-source": "/src/components/store/StoreChrome.tsx:200:11",
					children: [
						/* @__PURE__ */ (void 0)("a", {
							href: "/#comprar",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:205:13",
							children: "Sabores (Morango)"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 205,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)(Link, {
							to: "/produtos",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:208:13",
							children: "Todos os produtos"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 208,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)(Link, {
							to: "/quizz",
							className: "py-2.5 font-semibold text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:211:13",
							children: "Quizz de sabor"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 211,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("a", {
							href: "/#avaliacoes",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:214:13",
							children: "Avaliações"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 214,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("a", {
							href: "/rastreio",
							className: "py-2.5 text-[#2A1512] hover:text-[#C21A35]",
							onClick: () => setMenuOpen(false),
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:217:13",
							children: "Rastrear pedido"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 217,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 200,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 133,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				id: "conteudo",
				className: "flex-1",
				"data-tsd-source": "/src/components/store/StoreChrome.tsx:224:7",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 224,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
				className: "bg-[#3A1D18] text-[#FFF8F1]/85",
				"data-tsd-source": "/src/components/store/StoreChrome.tsx:229:7",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:py-14",
					"data-tsd-source": "/src/components/store/StoreChrome.tsx:230:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]",
						"data-tsd-source": "/src/components/store/StoreChrome.tsx:231:11",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:232:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: "/croca/logo-white.svg",
									alt: "Crocá",
									width: "120",
									height: "34",
									className: "h-[34px] w-auto",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:233:15"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 233,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-4 max-w-xs text-sm leading-relaxed text-[#FFF8F1]/75",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:234:15",
									children: "Morango liofilizado crocante, frutas com chocolate, nuts e seleções especiais da linha Crocá."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 234,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 232,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:239:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h4", {
									className: "text-sm font-bold tracking-wide text-white",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:240:15",
									children: "Loja"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 240,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "mt-3.5 space-y-2.5 text-sm",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:241:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:242:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/#comprar",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:243:19",
												children: "Sabores de Morango"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 243,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 242,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:247:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
												to: "/produtos",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:248:19",
												children: "Todos os produtos"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 248,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 247,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:252:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
												to: "/quizz",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:253:19",
												children: "Quizz de sabor"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 253,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 252,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:257:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/#avaliacoes",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:258:19",
												children: "Avaliações"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 258,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 257,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:262:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/perguntas-frequentes",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:263:19",
												children: "Perguntas frequentes"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 263,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 262,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:267:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/rastreio",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:268:19",
												children: "Rastrear pedido"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 268,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 267,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:272:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/seja-um-revendedor",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:273:19",
												children: "Seja um revendedor"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 273,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 272,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:277:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/seja-uma-influencer",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:278:19",
												children: "Seja uma influencer"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 278,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 277,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 241,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 239,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-tsd-source": "/src/components/store/StoreChrome.tsx:285:13",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h4", {
									className: "text-sm font-bold tracking-wide text-white",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:286:15",
									children: "Informações"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 286,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "mt-3.5 space-y-2.5 text-sm",
									"data-tsd-source": "/src/components/store/StoreChrome.tsx:287:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:288:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/garantia",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:289:19",
												children: "Trocas e devoluções"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 289,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 288,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:293:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/termos-e-condicoes",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:294:19",
												children: "Termos e condições"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 294,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 293,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:298:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/politica-de-privacidade",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:299:19",
												children: "Política de privacidade"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 299,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 298,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
											"data-tsd-source": "/src/components/store/StoreChrome.tsx:303:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
												href: "/entrar",
												className: "transition-colors hover:text-white",
												"data-tsd-source": "/src/components/store/StoreChrome.tsx:304:19",
												children: "Minha conta"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 304,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 303,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 287,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 285,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 231,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#FFF8F1]/65 sm:flex-row sm:items-center sm:justify-between",
						"data-tsd-source": "/src/components/store/StoreChrome.tsx:312:11",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:313:13",
							children: "© 2026 Crocá. Todos os direitos reservados."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 313,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-tsd-source": "/src/components/store/StoreChrome.tsx:314:13",
							children: "Pagamento seguro via Pix e Cartão em até 5x · Correios Grátis"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 314,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 312,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 230,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 229,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 112,
		columnNumber: 5
	}, this);
}
//#endregion
export { openStoreCart as a, ensureStoreCartAssets as i, StoreChrome as n, addToStoreCart as r, ProductImage as t };
