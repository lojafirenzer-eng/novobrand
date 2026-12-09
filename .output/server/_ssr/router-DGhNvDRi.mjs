import { i as __toESM } from "../_runtime.mjs";
import { a as pixReceiveBody, c as vizzionHeaders, i as cardReceiveBody, n as VIZZIONPAY_API, o as screenStatus, r as cardOutcome } from "./vizzionpay-CAwTaQDH.mjs";
import { a as isValidCep, c as normalizeCoupon, n as KITS, o as isValidCpf, r as buildOrder, s as isValidPhone, t as BUMP } from "./cart-core-C-a43BO3.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { t as Route$31 } from "./produto._slug-BpIrt_tq.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as qrcode } from "../_libs/qrcode-generator.mjs";
import { a as literalType, c as recordType, i as enumType, l as stringType, n as booleanType, o as numberType, r as discriminatedUnionType, s as objectType, t as arrayType } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DGhNvDRi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var styles_default = "/assets/styles-BPI6NjvS.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var X_PIXEL_ID$1 = "rj2co";
var X_PIXEL_SCRIPT = `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','${X_PIXEL_ID$1}');`;
var HEAD_TAG$2 = `<!-- X conversion tracking base code --><script>${X_PIXEL_SCRIPT}<\/script><!-- End X conversion tracking base code -->`;
var CONFIG_CALL = /twq\(\s*['"]config['"]\s*,\s*['"][^'"]*['"]\s*\)/;
function injectXPixel(html) {
	if (CONFIG_CALL.test(html)) return html.replace(CONFIG_CALL, `twq('config','${X_PIXEL_ID$1}')`);
	const i = html.search(/<\/head>/i);
	return i === -1 ? html : html.slice(0, i) + HEAD_TAG$2 + html.slice(i);
}
var TIKTOK_PIXEL_ID = "DC4A2N3C77U205ON7TA0";
var TIKTOK_PIXEL_SCRIPT = `!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
  ttq.load('${TIKTOK_PIXEL_ID}');
  ttq.page();
  try { var clickId = new URLSearchParams(w.location.search).get('ttclid'); if(clickId) w.sessionStorage.setItem('ps-tiktok-ttclid', clickId.slice(0,200)); } catch(e) {}
}(window, document, 'ttq');`;
var HEAD_TAG$1 = `<!-- TikTok Pixel Code Start --><script>${TIKTOK_PIXEL_SCRIPT}<\/script><!-- TikTok Pixel Code End -->`;
function injectTikTokPixel(html) {
	if (html.includes(`ttq.load('DC4A2N3C77U205ON7TA0')`)) return html;
	const i = html.search(/<\/head>/i);
	return i === -1 ? html : html.slice(0, i) + HEAD_TAG$1 + html.slice(i);
}
var GA_ID = "G-J3S2CR67JN";
var GA_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
var GA_INLINE_SCRIPT = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`;
var HEAD_TAG = `<!-- Google tag (gtag.js) --><script async src="${GA_SCRIPT_SRC}"><\/script><script>${GA_INLINE_SCRIPT}<\/script>`;
function insertAfterOpenHead(html) {
	const m = /<head(\s[^>]*)?>/i.exec(html);
	if (!m) return html;
	const at = m.index + m[0].length;
	return html.slice(0, at) + HEAD_TAG + html.slice(at);
}
function injectGoogleTag(html) {
	if (html.includes(GA_SCRIPT_SRC)) return html;
	return insertAfterOpenHead(html);
}
var _jsxFileName = "/app/applet/src/routes/__root.tsx";
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		"data-tsd-source": "/src/routes/__root.tsx:21:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			"data-tsd-source": "/src/routes/__root.tsx:22:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-7xl font-bold text-foreground",
					"data-tsd-source": "/src/routes/__root.tsx:23:9",
					children: "404"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					"data-tsd-source": "/src/routes/__root.tsx:24:9",
					children: "Page not found"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					"data-tsd-source": "/src/routes/__root.tsx:25:9",
					children: "The page you're looking for doesn't exist or has been moved."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6",
					"data-tsd-source": "/src/routes/__root.tsx:28:9",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						"data-tsd-source": "/src/routes/__root.tsx:29:11",
						children: "Go home"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		"data-tsd-source": "/src/routes/__root.tsx:49:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md text-center",
			"data-tsd-source": "/src/routes/__root.tsx:50:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					"data-tsd-source": "/src/routes/__root.tsx:51:9",
					children: "This page didn't load"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					"data-tsd-source": "/src/routes/__root.tsx:54:9",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					"data-tsd-source": "/src/routes/__root.tsx:57:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						"data-tsd-source": "/src/routes/__root.tsx:58:11",
						children: "Try again"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						"data-tsd-source": "/src/routes/__root.tsx:67:11",
						children: "Go home"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 67,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 50,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 49,
		columnNumber: 5
	}, this);
}
var Route$30 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1, maximum-scale=1"
			},
			{ title: "Crocá — Morango crocante com chocolate" },
			{
				name: "description",
				content: "Morango liofilizado crocante coberto de chocolate, em 7 sabores."
			},
			{
				property: "og:title",
				content: "Crocá — Morango crocante com chocolate"
			},
			{
				property: "og:description",
				content: "Morango liofilizado crocante coberto de chocolate, em 7 sabores."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/croca/symbol.svg",
				type: "image/svg+xml"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700;9..40,800&family=Lora:ital,wght@0,600;0,700;1,600;1,700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("html", {
		lang: "pt-BR",
		"data-tsd-source": "/src/routes/__root.tsx:112:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("head", {
			"data-tsd-source": "/src/routes/__root.tsx:113:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", {
					async: true,
					src: GA_SCRIPT_SRC,
					"data-tsd-source": "/src/routes/__root.tsx:114:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", {
					dangerouslySetInnerHTML: { __html: GA_INLINE_SCRIPT },
					"data-tsd-source": "/src/routes/__root.tsx:115:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 115,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeadContent, { "data-tsd-source": "/src/routes/__root.tsx:116:9" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 116,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", {
					dangerouslySetInnerHTML: { __html: X_PIXEL_SCRIPT },
					"data-tsd-source": "/src/routes/__root.tsx:117:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 117,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", {
					dangerouslySetInnerHTML: { __html: TIKTOK_PIXEL_SCRIPT },
					"data-tsd-source": "/src/routes/__root.tsx:118:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 118,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 113,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("body", {
			"data-tsd-source": "/src/routes/__root.tsx:120:7",
			children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scripts, { "data-tsd-source": "/src/routes/__root.tsx:122:9" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 122,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 120,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 112,
		columnNumber: 5
	}, this);
}
function RootComponent() {
	const { queryClient } = Route$30.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(QueryClientProvider, {
		client: queryClient,
		"data-tsd-source": "/src/routes/__root.tsx:132:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, { "data-tsd-source": "/src/routes/__root.tsx:134:7" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 134,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 132,
		columnNumber: 5
	}, this);
}
var COMMERCIAL_TAGS = "<link rel=\"stylesheet\" href=\"/croca/commercial/commercial.css\"><script type=\"module\" src=\"/croca/commercial/index.js\"><\/script><link rel=\"stylesheet\" href=\"/croca/recovery/recovery.css\"><script type=\"module\" src=\"/croca/recovery/recovery-engine.js\"><\/script>";
function injectCommercialModules(html) {
	if (html.includes("/croca/commercial/index.js")) return html;
	const i = html.lastIndexOf("</body>");
	return i === -1 ? html + COMMERCIAL_TAGS : html.slice(0, i) + COMMERCIAL_TAGS + html.slice(i);
}
var pages = {
	index: () => import("./site-BE3MJvyL.mjs"),
	garantia: () => import("./garantia-F7_3rDc5.mjs"),
	"perguntas-frequentes": () => import("./perguntas-frequentes-BDVdzRRg.mjs"),
	"politica-de-privacidade": () => import("./politica-de-privacidade-Du28FS3B.mjs"),
	"termos-e-condicoes": () => import("./termos-e-condicoes-4dpGYjAv.mjs"),
	"seja-uma-influencer": () => import("./seja-uma-influencer-FN74UY5h.mjs"),
	"seja-um-revendedor": () => import("./seja-um-revendedor-BBcEEmW5.mjs"),
	rastreio: () => import("./rastreio-BSOJpyKw.mjs")
};
var CART_TAGS = "<link rel=\"stylesheet\" href=\"/cart/ps-cart.css\"><script type=\"module\" src=\"/cart/ps-cart.js\"><\/script>";
function injectCart(html) {
	const i = html.lastIndexOf("</body>");
	return i === -1 ? html + CART_TAGS : html.slice(0, i) + CART_TAGS + html.slice(i);
}
async function servePage(name) {
	const mod = await pages[name]();
	return new Response(injectTikTokPixel(injectXPixel(injectGoogleTag(injectCommercialModules(injectCart(mod.default.replace(/<meta property="og:image"[^>]*>/g, "<meta name=\"twitter:card\" content=\"summary_large_image\">")))))), { headers: { "content-type": "text/html; charset=utf-8" } });
}
function pageRoute(name) {
	return { handlers: { GET: () => servePage(name) } };
}
var CONTENT = {
	index: ["Crocá — Morango crocante com chocolate | 7 sabores", "Conheça os sete sabores Crocá, monte seu kit e compre morango crocante coberto de chocolate."],
	garantia: ["Trocas e devoluções | Crocá", "Consulte as condições de troca e devolução dos produtos Crocá."],
	"garantia-gummy": ["Garantia dos produtos | Crocá", "Confira a garantia e as condições de devolução da loja Crocá."],
	"garantia-patch-sleep": ["Atendimento e garantia | Crocá", "Saiba como solicitar atendimento, trocas e devoluções na Crocá."],
	"perguntas-frequentes": ["Perguntas frequentes | Crocá", "Tire suas dúvidas sobre sabores, ingredientes, conservação e compras na Crocá."],
	"politica-de-privacidade": ["Política de privacidade | Crocá", "Conheça como a Crocá trata e protege os seus dados pessoais."],
	"politicas-de-privacidade": ["Privacidade e proteção de dados | Crocá", "Consulte as informações sobre o tratamento de dados pessoais pela Crocá."],
	rastreio: ["Rastrear pedido | Crocá", "Acompanhe a entrega do seu pedido Crocá com seu código de rastreamento."],
	"seja-um-revendedor": ["Seja um revendedor | Crocá", "Conheça as informações para revender Crocá na sua loja."],
	"seja-uma-influencer": ["Seja uma influencer | Crocá", "Conheça as oportunidades para criar conteúdo com os produtos Crocá."],
	"termos-e-condicoes": ["Termos e condições | Crocá", "Consulte os termos e condições de uso e compra na loja Crocá."],
	fallback: ["Loja Crocá | Morango crocante com chocolate", "Explore os sabores e kits de morango crocante com chocolate da loja Crocá."]
};
function storePageHead(page) {
	const [title, description] = CONTENT[page];
	return { meta: [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: title
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
var Route$29 = createFileRoute("/")({
	head: () => storePageHead("index"),
	server: pageRoute("index")
});
var Route$28 = createFileRoute("/$")({
	head: () => storePageHead("fallback"),
	server: pageRoute("index")
});
var $$splitComponentImporter$6 = () => import("./checkout-C-NCddYM.mjs");
var Route$27 = createFileRoute("/checkout")({
	head: () => ({
		meta: [
			{ title: "Finalizar compra | Crocá" },
			{
				name: "description",
				content: "Finalize sua compra do Crocá com Pix ou cartão de crédito, rápido e seguro."
			},
			{
				property: "og:title",
				content: "Finalizar compra | Crocá"
			},
			{
				property: "og:description",
				content: "Finalize sua compra do Crocá com Pix ou cartão de crédito, rápido e seguro."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{
				name: "robots",
				content: "noindex"
			}
		],
		links: [...[
			"Regular",
			"SemiBold",
			"Bold",
			"ExtraBold"
		].map((w) => ({
			rel: "preload",
			href: `/fonts/Gilroy-${w}.woff2`,
			as: "font",
			type: "font/woff2",
			crossOrigin: "anonymous"
		})), {
			rel: "preload",
			href: "/croca/logo.svg",
			as: "image"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./criar-conta-BmA89GB6.mjs");
var Route$26 = createFileRoute("/criar-conta")({
	head: () => ({
		meta: [
			{ title: "Criar conta | Crocá" },
			{
				name: "description",
				content: "Crie sua conta na Crocá para comprar mais rápido e acompanhar seus pedidos."
			},
			{
				property: "og:title",
				content: "Criar conta | Crocá"
			},
			{
				property: "og:description",
				content: "Crie sua conta na Crocá para comprar mais rápido e acompanhar seus pedidos."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [...[
			"Regular",
			"SemiBold",
			"Bold",
			"ExtraBold"
		].map((w) => ({
			rel: "preload",
			href: `/fonts/Gilroy-${w}.woff2`,
			as: "font",
			type: "font/woff2",
			crossOrigin: "anonymous"
		})), {
			rel: "preload",
			href: "/croca/logo.svg",
			as: "image"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./entrar-DdOUGFEo.mjs");
var Route$25 = createFileRoute("/entrar")({
	head: () => ({
		meta: [
			{ title: "Entrar | Crocá" },
			{
				name: "description",
				content: "Entre na sua conta Crocá para ver seus pedidos e comprar mais rápido."
			},
			{
				property: "og:title",
				content: "Entrar | Crocá"
			},
			{
				property: "og:description",
				content: "Entre na sua conta Crocá para ver seus pedidos e comprar mais rápido."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary"
			}
		],
		links: [...[
			"Regular",
			"SemiBold",
			"Bold",
			"ExtraBold"
		].map((w) => ({
			rel: "preload",
			href: `/fonts/Gilroy-${w}.woff2`,
			as: "font",
			type: "font/woff2",
			crossOrigin: "anonymous"
		})), {
			rel: "preload",
			href: "/croca/logo.svg",
			as: "image"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var Route$24 = createFileRoute("/garantia")({
	head: () => storePageHead("garantia"),
	server: pageRoute("garantia")
});
var Route$23 = createFileRoute("/garantia-gummy")({
	head: () => storePageHead("garantia-gummy"),
	server: pageRoute("garantia")
});
var Route$22 = createFileRoute("/garantia-patch-sleep")({
	head: () => storePageHead("garantia-patch-sleep"),
	server: pageRoute("garantia")
});
var $$splitComponentImporter$3 = () => import("./novidas-d1uYUqWs.mjs");
var Route$21 = createFileRoute("/novidas")({
	head: () => ({ meta: [
		{ title: "Descubra seu Crocá Ideal | Consultoria de Sabor — Crocá" },
		{
			name: "description",
			content: "Responda 4 perguntas rápidas e descubra qual dos 7 sabores de morango liofilizado com chocolate Crocá foi feito para o seu paladar. Mix de 3 sabores com Frete Grátis acima de R$ 97."
		},
		{
			property: "og:title",
			content: "Descubra seu Crocá Ideal | Consultoria de Sabor"
		},
		{
			property: "og:description",
			content: "Experiência sensorial Crocá: encontre sua combinação ideal entre os 7 sabores e desbloqueie Frete Grátis no Mix de 3 pacotes."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:image",
			content: "/croca/video/estalo-poster.webp?v=2"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var Route$20 = createFileRoute("/perguntas-frequentes")({
	head: () => storePageHead("perguntas-frequentes"),
	server: pageRoute("perguntas-frequentes")
});
var Route$19 = createFileRoute("/politica-de-privacidade")({
	head: () => storePageHead("politica-de-privacidade"),
	server: pageRoute("politica-de-privacidade")
});
var Route$18 = createFileRoute("/politicas-de-privacidade")({
	head: () => storePageHead("politicas-de-privacidade"),
	server: pageRoute("politica-de-privacidade")
});
var $$splitComponentImporter$2 = () => import("./produtos-G8vtK1y9.mjs");
var Route$17 = createFileRoute("/produtos")({
	head: () => ({ meta: [
		{ title: "Produtos Crocá — Linha Completa e Novidades" },
		{
			name: "description",
			content: "Explore a linha completa Crocá: morango liofilizado em 7 sabores e 10 novos produtos com frutas com chocolate, nuts, tâmaras e snacks liofilizados."
		},
		{
			property: "og:title",
			content: "Produtos Crocá — Linha Completa e Novidades"
		},
		{
			property: "og:description",
			content: "Conheça os 10 novos produtos Crocá e os 7 sabores originais de morango crocante com chocolate."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:image",
			content: "/croca/produtos/colecao-gastronomia.webp"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./quizz-CEnsAScA.mjs");
var Route$16 = createFileRoute("/quizz")({
	head: () => ({ meta: [
		{ title: "Descubra seu Crocá | Diagnóstico de Sabor — Crocá" },
		{
			name: "description",
			content: "Responda 3 perguntas rápidas e descubra qual sabor de morango liofilizado com chocolate Crocá combina com você. 7 sabores, 250 g, 15% OFF no Pix com PRIMEIRA15 e Correios Grátis."
		},
		{
			property: "og:title",
			content: "Descubra seu Crocá | Diagnóstico de Sabor"
		},
		{
			property: "og:description",
			content: "Experiência consultiva Crocá: encontre seu sabor ideal de morango crocante com chocolate, monte seu mix de 3 pacotes e finalize com 15% OFF no Pix."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:image",
			content: "/croca/embalagens/linha-completa.webp?v=3"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var Route$15 = createFileRoute("/rastreio")({
	head: () => storePageHead("rastreio"),
	server: pageRoute("rastreio")
});
var Route$14 = createFileRoute("/seja-um-revendedor")({
	head: () => storePageHead("seja-um-revendedor"),
	server: pageRoute("seja-um-revendedor")
});
var Route$13 = createFileRoute("/seja-uma-influencer")({
	head: () => storePageHead("seja-uma-influencer"),
	server: pageRoute("seja-uma-influencer")
});
var Route$12 = createFileRoute("/termos-e-condicoes")({
	head: () => storePageHead("termos-e-condicoes"),
	server: pageRoute("termos-e-condicoes")
});
var $$splitComponentImporter = () => import("./recuperacao-XBc123B4.mjs");
var Route$11 = createFileRoute("/admin/recuperacao")({
	head: () => ({ meta: [{ title: "Painel de Recuperação & Exit Intent | Crocá" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var VIDEO_PATH = "/media/night-coracao.mp4";
var Route$10 = createFileRoute("/download/animacao")({ server: { handlers: { GET: async ({ request }) => {
	const url = new URL(VIDEO_PATH, request.url);
	try {
		const res = await fetch(url);
		if (!res.ok) throw new Error(`status ${res.status}`);
		return new Response(res.body, { headers: {
			"content-type": "video/mp4",
			"content-disposition": "attachment; filename=\"animacao-produto-night-coracao.mp4\""
		} });
	} catch {
		return Response.redirect(url.toString(), 302);
	}
} } } });
var X_PIXEL_ID = "rj2co";
var X_EVENTS = {
	siteVisit: "",
	landingPageView: "",
	purchase: "tw-rj2co-rj8vi"
};
var K = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
var rotr = (x, n) => x >>> n | x << 32 - n;
function utf8Bytes(str) {
	return new TextEncoder().encode(str);
}
function sha256Bytes(data) {
	const len = data.length;
	const bitLen = len * 8;
	const paddedLen = Math.ceil((len + 9) / 64) * 64;
	const buf = new Uint8Array(paddedLen);
	buf.set(data);
	buf[len] = 128;
	const view = new DataView(buf.buffer);
	const hi = Math.floor(bitLen / 4294967296);
	const lo = bitLen >>> 0;
	view.setUint32(paddedLen - 8, hi, false);
	view.setUint32(paddedLen - 4, lo, false);
	let h0 = 1779033703;
	let h1 = 3144134277;
	let h2 = 1013904242;
	let h3 = 2773480762;
	let h4 = 1359893119;
	let h5 = 2600822924;
	let h6 = 528734635;
	let h7 = 1541459225;
	const w = /* @__PURE__ */ new Uint32Array(64);
	for (let offset = 0; offset < paddedLen; offset += 64) {
		for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
		for (let i = 16; i < 64; i++) {
			const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
			const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
			w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
		}
		let a = h0;
		let b = h1;
		let c = h2;
		let d = h3;
		let e = h4;
		let f = h5;
		let g = h6;
		let h = h7;
		for (let i = 0; i < 64; i++) {
			const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
			const ch = e & f ^ ~e & g;
			const temp1 = h + S1 + ch + K[i] + w[i] >>> 0;
			const temp2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c ^ b & c) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		h0 = h0 + a >>> 0;
		h1 = h1 + b >>> 0;
		h2 = h2 + c >>> 0;
		h3 = h3 + d >>> 0;
		h4 = h4 + e >>> 0;
		h5 = h5 + f >>> 0;
		h6 = h6 + g >>> 0;
		h7 = h7 + h >>> 0;
	}
	const out = /* @__PURE__ */ new Uint8Array(32);
	const outView = new DataView(out.buffer);
	outView.setUint32(0, h0, false);
	outView.setUint32(4, h1, false);
	outView.setUint32(8, h2, false);
	outView.setUint32(12, h3, false);
	outView.setUint32(16, h4, false);
	outView.setUint32(20, h5, false);
	outView.setUint32(24, h6, false);
	outView.setUint32(28, h7, false);
	return out;
}
function bytesToHex(bytes) {
	let out = "";
	for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
	return out;
}
function sha256Hex$1(input) {
	return bytesToHex(sha256Bytes(utf8Bytes(input)));
}
function hmacSha256Hex(secret, message) {
	const blockSize = 64;
	let key = utf8Bytes(secret);
	if (key.length > blockSize) key = sha256Bytes(key);
	const paddedKey = new Uint8Array(blockSize);
	paddedKey.set(key);
	const oKeyPad = new Uint8Array(blockSize);
	const iKeyPad = new Uint8Array(blockSize);
	for (let i = 0; i < blockSize; i++) {
		oKeyPad[i] = paddedKey[i] ^ 92;
		iKeyPad[i] = paddedKey[i] ^ 54;
	}
	const msgBytes = utf8Bytes(message);
	const inner = new Uint8Array(blockSize + msgBytes.length);
	inner.set(iKeyPad);
	inner.set(msgBytes, blockSize);
	const innerHash = sha256Bytes(inner);
	const outer = new Uint8Array(blockSize + innerHash.length);
	outer.set(oKeyPad);
	outer.set(innerHash, blockSize);
	return bytesToHex(sha256Bytes(outer));
}
function hashPasswordEdge(password, salt) {
	let digest = hmacSha256Hex(salt, `croca-admin-v1:${password}`);
	for (let i = 0; i < 600; i++) digest = hmacSha256Hex(salt, `${digest}:${i}`);
	return digest;
}
function randomHex(byteCount) {
	const bytes = new Uint8Array(byteCount);
	if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") globalThis.crypto.getRandomValues(bytes);
	else for (let i = 0; i < byteCount; i++) bytes[i] = Math.floor(Math.random() * 256);
	return bytesToHex(bytes);
}
function timingSafeEqualStrings(a, b) {
	const aBytes = utf8Bytes(a);
	const bBytes = utf8Bytes(b);
	if (aBytes.length !== bBytes.length) return false;
	let diff = 0;
	for (let i = 0; i < aBytes.length; i++) diff |= aBytes[i] ^ bBytes[i];
	return diff === 0;
}
function readEnv(name) {
	try {
		if (typeof processModule !== "undefined" && processModule.env) return processModule.env[name];
	} catch {}
}
var X_CONVERSION_API = `https://ads-api.x.com/12/measurement/conversions/${X_PIXEL_ID}`;
async function sha256Hex(value) {
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
	return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function toE164(phone) {
	const d = phone.replace(/\D/g, "");
	return `+${d.startsWith("55") && d.length >= 12 ? d : `55${d}`}`;
}
async function buildIdentifier(id) {
	const out = {};
	if (id.twclid) out["twclid"] = id.twclid;
	if (id.email) out["hashed_email"] = await sha256Hex(id.email.trim().toLowerCase());
	if (id.phone) out["hashed_phone_number"] = await sha256Hex(toE164(id.phone));
	if (id.ip && id.userAgent) {
		out["ip_address"] = id.ip;
		out["user_agent"] = id.userAgent;
	}
	return Object.keys(out).length ? out : null;
}
var sent = /* @__PURE__ */ new Set();
async function sendXPurchase(opts) {
	const token = readEnv("X_PIXEL_TOKEN");
	const eventId = X_EVENTS.purchase;
	if (!token || !eventId || sent.has(opts.conversionId)) return;
	sent.add(opts.conversionId);
	try {
		const identifier = await buildIdentifier(opts.identifiers);
		if (!identifier) return;
		const res = await fetch(X_CONVERSION_API, {
			method: "POST",
			headers: {
				"X-Pixel-Token": token,
				"content-type": "application/json"
			},
			body: JSON.stringify({ conversions: [{
				conversion_time: (/* @__PURE__ */ new Date()).toISOString(),
				event_id: eventId,
				...opts.sourceUrl ? { event_source_url: opts.sourceUrl } : {},
				conversion_id: opts.conversionId,
				value: opts.value.toFixed(2),
				price_currency: "BRL",
				number_items: opts.contents.reduce((n, c) => n + c.quantity, 0),
				contents: opts.contents.map((c) => ({
					content_id: c.id,
					content_name: c.name,
					content_price: c.price.toFixed(2),
					num_items: c.quantity
				})),
				identifiers: [identifier]
			}] })
		});
		if (!res.ok) {
			sent.delete(opts.conversionId);
			console.error("X conversion failed", res.status);
		}
	} catch (err) {
		sent.delete(opts.conversionId);
		console.error("X conversion error", err instanceof Error ? err.message : "");
	}
}
function hashTikTokEmail(email) {
	const clean = String(email || "").trim().toLowerCase();
	if (!clean || !clean.includes("@")) return void 0;
	return sha256Hex$1(clean);
}
function hashTikTokPhone(phone) {
	let digits = String(phone || "").replace(/\D/g, "");
	if (digits.length < 10) return void 0;
	if (!digits.startsWith("55")) digits = "55" + digits;
	return sha256Hex$1(`+${digits}`);
}
function hashTikTokExternalId(document) {
	const digits = String(document || "").replace(/\D/g, "");
	if (digits.length < 6) return void 0;
	return sha256Hex$1(digits);
}
function buildTikTokPayload(event, eventId, properties, url, user, now = Date.now()) {
	return {
		event_source: "web",
		event_source_id: TIKTOK_PIXEL_ID,
		data: [{
			event,
			event_id: eventId,
			event_time: Math.floor(now / 1e3),
			user,
			page: { url },
			properties
		}]
	};
}
async function sendTikTokEvent(token, payload) {
	if (!token) return false;
	try {
		const response = await fetch("https://business-api.tiktok.com/open_api/v1.3/event/track/", {
			method: "POST",
			headers: {
				"Access-Token": token,
				"content-type": "application/json"
			},
			body: JSON.stringify(payload),
			signal: AbortSignal.timeout(3e3)
		});
		const data = await response.json().catch(() => null);
		if (!response.ok || data?.code !== 0) {
			console.error("TikTok event failed", response.status, data?.code);
			return false;
		}
		return true;
	} catch {
		console.error("TikTok event unavailable");
		return false;
	}
}
function tikTokRequestUser(request, ttclid, customer) {
	const ttp = request.headers.get("cookie")?.split(";").map((part) => part.trim()).find((part) => part.startsWith("_ttp="))?.slice(5, 205);
	const ip = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim();
	const agent = request.headers.get("user-agent");
	const email = hashTikTokEmail(customer?.email);
	const phone = hashTikTokPhone(customer?.phone);
	const external_id = hashTikTokExternalId(customer?.document);
	return {
		...ttclid ? { ttclid } : {},
		...ttp ? { ttp } : {},
		...ip ? { ip } : {},
		...agent ? { user_agent: agent } : {},
		...email ? { email } : {},
		...phone ? { phone } : {},
		...external_id ? { external_id } : {}
	};
}
var CATALOG = KITS;
var BUMP_ITEM = BUMP;
var IN_STOCK_SKUS = new Set(CATALOG.map((k) => k.id));
var DEFAULT_RECOVERY_SETTINGS = {
	unitCostBrl: 14.5,
	minMarginPct: 35,
	maxDiscountPct: 18,
	controlGroupPct: 10,
	sessionMaxOffers: 2,
	minCooldownSeconds: 45,
	enableMobileTriggers: true
};
var DEFAULT_RECOVERY_CAMPAIGNS = [
	{
		id: "cycle-01-first-exit",
		cycleNumber: 1,
		name: "Primeira tentativa de saída",
		trigger: "exit_intent",
		enabled: true,
		discountPct: 5,
		headline: "Ainda está decidindo? Temos uma surpresa para você.",
		subheadline: "Sua Crocá ficou ainda mais irresistível.",
		body: "Aproveite um benefício exclusivo nesta visita e finalize seu pedido direto no checkout.",
		ctaLabel: "Quero aproveitar",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 01 · Oferta especial",
		ttlMinutes: 30,
		maxPerVisitorPerDay: 1,
		delaySeconds: 0,
		minCartItems: 0,
		maxCartItems: 0,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 40
	},
	{
		id: "cycle-02-indecision",
		cycleNumber: 2,
		name: "Visitante demonstra indecisão",
		trigger: "indecision_40s",
		enabled: true,
		discountPct: 5,
		headline: "Está difícil escolher seu sabor favorito? Que tal experimentar com um benefício especial?",
		subheadline: "Escolha sua Crocá 250 g com desconto aplicado automaticamente.",
		body: "Você seleciona seu sabor preferido e nós já aplicamos a condição especial direto no seu pedido.",
		ctaLabel: "Escolher meu sabor",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 02 · Benefício especial",
		ttlMinutes: 30,
		maxPerVisitorPerDay: 1,
		delaySeconds: 40,
		minCartItems: 0,
		maxCartItems: 0,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 30
	},
	{
		id: "cycle-03-product-abandon",
		cycleNumber: 3,
		name: "Abandono da página do produto",
		trigger: "product_abandon",
		enabled: true,
		discountPct: 7,
		headline: "Antes de ir, que tal garantir sua Crocá com uma condição especial?",
		subheadline: "Seu sabor selecionado preservado para compra em um clique.",
		body: "Ative sua condição exclusiva agora e vá direto ao checkout sem precisar escolher tudo novamente.",
		ctaLabel: "Aproveitar oferta",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 03 · Condição do produto",
		ttlMinutes: 30,
		maxPerVisitorPerDay: 1,
		delaySeconds: 0,
		minCartItems: 0,
		maxCartItems: 0,
		requiresProductView: true,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 50
	},
	{
		id: "cycle-04-cart-abandon",
		cycleNumber: 4,
		name: "Abandono do carrinho",
		trigger: "cart_abandon",
		enabled: true,
		discountPct: 8,
		headline: "Seu momento Crocá está quase garantido! Preparamos um desconto para você.",
		subheadline: "Seus sabores e quantidades continuam salvos no carrinho.",
		body: "Finalize agora com seu desconto exclusivo aplicado automaticamente no checkout.",
		ctaLabel: "Finalizar meu pedido",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 04 · Carrinho reservado",
		ttlMinutes: 45,
		maxPerVisitorPerDay: 1,
		delaySeconds: 0,
		minCartItems: 1,
		maxCartItems: null,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 70
	},
	{
		id: "cycle-05-cart-return",
		cycleNumber: 5,
		name: "Recuperação com incentivo maior",
		trigger: "cart_return",
		enabled: true,
		discountPct: 10,
		headline: "Você voltou! Temos uma condição especial para não deixar sua Crocá para depois.",
		subheadline: "Desconto ampliado para concluir o carrinho que você já montou.",
		body: "Seu pedido está pronto para ir direto ao checkout com a condição especial ativada.",
		ctaLabel: "Usar meu desconto",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 05 · Bem-vindo de volta",
		ttlMinutes: 45,
		maxPerVisitorPerDay: 1,
		delaySeconds: 3,
		minCartItems: 1,
		maxCartItems: null,
		requiresProductView: false,
		requiresReturningCart: true,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 80
	},
	{
		id: "cycle-06-aov-upsell",
		cycleNumber: 6,
		name: "Oferta para aumentar o pedido",
		trigger: "single_pack_cart",
		enabled: true,
		discountPct: 8,
		headline: "Já pensou em experimentar mais um sabor? Seu pedido pode ficar ainda melhor.",
		subheadline: "Monte um kit com 2 ou 3 pacotes de 250 g com desconto progressivo.",
		body: "Compare os kits disponíveis em estoque e adicione ao checkout em um único clique.",
		ctaLabel: "Quero conhecer os kits",
		dismissLabel: "Não, obrigado. Continuar com 1 pacote.",
		badgeText: "Ciclo 06 · Kits progressivos",
		ttlMinutes: 45,
		maxPerVisitorPerDay: 1,
		delaySeconds: 2,
		minCartItems: 1,
		maxCartItems: 1,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: true,
		priority: 65
	},
	{
		id: "cycle-07-last-chance",
		cycleNumber: 7,
		name: "Última oportunidade de recuperação",
		trigger: "last_chance_return",
		enabled: true,
		discountPct: 12,
		headline: "Última condição especial desta visita: aproveite sua Crocá com desconto.",
		subheadline: "Nossa melhor condição automática para concluir seu pedido hoje.",
		body: "Oferta individual válida somente para esta visita, aplicada automaticamente no checkout.",
		ctaLabel: "Garantir minha oferta",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 07 · Última condição",
		ttlMinutes: 30,
		maxPerVisitorPerDay: 1,
		delaySeconds: 0,
		minCartItems: 0,
		maxCartItems: null,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: false,
		isAovUpsell: false,
		priority: 85
	},
	{
		id: "cycle-08-returning-day",
		cycleNumber: 8,
		name: "Recuperação após nova visita",
		trigger: "returning_next_day",
		enabled: true,
		discountPct: 10,
		headline: "Que bom ter você de volta! Sua próxima experiência Crocá pode começar com uma condição especial.",
		subheadline: "Oferta personalizada para o sabor que você conferiu.",
		body: "Preparamos uma condição exclusiva de retorno para você finalizar sua Crocá em um clique.",
		ctaLabel: "Quero aproveitar",
		dismissLabel: "Não, obrigado. Continuar navegando.",
		badgeText: "Ciclo 08 · Oferta personalizada",
		ttlMinutes: 60,
		maxPerVisitorPerDay: 1,
		delaySeconds: 4,
		minCartItems: 0,
		maxCartItems: null,
		requiresProductView: false,
		requiresReturningCart: false,
		requiresNextDayReturn: true,
		isAovUpsell: false,
		priority: 90
	}
];
function round2(value) {
	return Math.round(value * 100) / 100;
}
function findCatalogItem(id) {
	if (id === BUMP_ITEM.id) return BUMP_ITEM;
	return CATALOG.find((item) => item.id === id) ?? null;
}
/**
* Computes the maximum discount percentage allowed without breaching the configured minimum gross margin.
* Margin formula: (netPrice - unitCost) / netPrice >= minMarginPct / 100
* => netPrice >= unitCost / (1 - minMarginPct / 100)
*/
function computeMaxAllowedDiscountPct(items, settings) {
	const validLines = items.map((i) => ({
		item: findCatalogItem(i.id),
		qty: Math.max(0, Math.floor(i.qty))
	})).filter((l) => l.item !== null && l.qty > 0);
	const fallbackPrice = CATALOG[0]?.price ?? 35.89;
	const subtotal = validLines.length ? validLines.reduce((sum, l) => sum + l.item.price * l.qty, 0) : fallbackPrice;
	const totalPacks = validLines.length ? validLines.reduce((sum, l) => sum + l.item.packs * l.qty, 0) : 1;
	if (subtotal <= 0) return 0;
	const minRequiredRevenue = settings.unitCostBrl * totalPacks / (1 - Math.min(.9, Math.max(0, settings.minMarginPct / 100)));
	if (subtotal <= minRequiredRevenue) return 0;
	const marginHeadroomPct = (subtotal - minRequiredRevenue) / subtotal * 100;
	const capped = Math.min(settings.maxDiscountPct, Math.max(0, marginHeadroomPct));
	return Math.floor(capped * 10) / 10;
}
function enforceMarginGuardrail(requestedDiscountPct, items, settings) {
	const cleanRequested = Math.max(0, Math.min(100, requestedDiscountPct));
	const maxAllowedPct = computeMaxAllowedDiscountPct(items, settings);
	const effectiveDiscountPct = Math.min(cleanRequested, maxAllowedPct);
	return {
		effectiveDiscountPct: round2(effectiveDiscountPct),
		maxAllowedPct: round2(maxAllowedPct),
		cappedByMargin: effectiveDiscountPct < cleanRequested
	};
}
/**
* Deterministic visitor bucketing into control vs treatment group based on SHA-256 hash.
* Ensures a visitor always stays in the same experiment bucket across pageviews.
*/
function assignVisitorGroup(visitorId, controlGroupPct) {
	const clamped = Math.max(0, Math.min(50, controlGroupPct));
	if (clamped <= 0) return "treatment";
	const hash = sha256Bytes(new TextEncoder().encode(`croca-recovery-v1:${visitorId}`));
	return ((hash[0] ?? 0) << 8 | (hash[1] ?? 0)) % 1e4 / 100 < clamped ? "control" : "treatment";
}
/**
* Builds curated 2-pack and 3-pack AOV upsell kits from real in-stock 250 g SKUs,
* respecting margin guardrails and never offering out-of-stock flavors.
*/
function buildAovKitOptions(primaryFlavorId, settings, baseCampaignDiscountPct, stockSet = IN_STOCK_SKUS) {
	const inStockCatalog = CATALOG.filter((k) => stockSet.has(k.id));
	if (inStockCatalog.length < 2) return [];
	const primary = inStockCatalog.find((k) => k.id === primaryFlavorId) ?? inStockCatalog.find((k) => k.id === "croca-leite") ?? inStockCatalog[0];
	if (!primary) return [];
	const secondaryCandidates = inStockCatalog.filter((k) => k.id !== primary.id);
	const second = secondaryCandidates.find((k) => k.id === "croca-branco") ?? secondaryCandidates.find((k) => k.id === "croca-rubi") ?? secondaryCandidates[0];
	const third = secondaryCandidates.find((k) => k.id !== second?.id && k.id === "croca-rubi") ?? secondaryCandidates.find((k) => k.id !== second?.id && k.id === "croca-limao") ?? secondaryCandidates.find((k) => k.id !== second?.id);
	const options = [];
	if (second) {
		const duoItems = [{
			id: primary.id,
			title: primary.title,
			qty: 1
		}, {
			id: second.id,
			title: second.title,
			qty: 1
		}];
		const regularTotal = round2(primary.price + second.price);
		const { effectiveDiscountPct } = enforceMarginGuardrail(Math.max(6, Math.min(baseCampaignDiscountPct, 10)), duoItems, settings);
		const finalTotal = round2(regularTotal * (1 - effectiveDiscountPct / 100));
		const savings = round2(regularTotal - finalTotal);
		const cogs = settings.unitCostBrl * 2;
		const marginPct = finalTotal > 0 ? round2((finalTotal - cogs) / finalTotal * 100) : 0;
		options.push({
			id: `kit-2-${primary.id}-${second.id}`,
			name: "Kit Dupla Crocá (2 pacotes · 500 g)",
			subtitle: `${primary.title} + ${second.title}`,
			packs: 2,
			totalGrams: 500,
			items: duoItems,
			regularTotalBrl: regularTotal,
			discountPct: effectiveDiscountPct,
			finalTotalBrl: finalTotal,
			savingsBrl: savings,
			marginPct,
			inStock: stockSet.has(primary.id) && stockSet.has(second.id),
			badge: "Mais pedido em dupla",
			image: "/croca/embalagens/linha-completa.webp?v=3"
		});
	}
	if (second && third) {
		const trioItems = [
			{
				id: primary.id,
				title: primary.title,
				qty: 1
			},
			{
				id: second.id,
				title: second.title,
				qty: 1
			},
			{
				id: third.id,
				title: third.title,
				qty: 1
			}
		];
		const regularTotal = round2(primary.price + second.price + third.price);
		const { effectiveDiscountPct } = enforceMarginGuardrail(Math.max(10, Math.min(baseCampaignDiscountPct + 4, 14)), trioItems, settings);
		const finalTotal = round2(regularTotal * (1 - effectiveDiscountPct / 100));
		const savings = round2(regularTotal - finalTotal);
		const cogs = settings.unitCostBrl * 3;
		const marginPct = finalTotal > 0 ? round2((finalTotal - cogs) / finalTotal * 100) : 0;
		options.push({
			id: `kit-3-${primary.id}-${second.id}-${third.id}`,
			name: "Kit Trio Degustação (3 pacotes · 750 g)",
			subtitle: `${primary.title} + ${second.title} + ${third.title}`,
			packs: 3,
			totalGrams: 750,
			items: trioItems,
			regularTotalBrl: regularTotal,
			discountPct: effectiveDiscountPct,
			finalTotalBrl: finalTotal,
			savingsBrl: savings,
			marginPct,
			inStock: stockSet.has(primary.id) && stockSet.has(second.id) && stockSet.has(third.id),
			badge: "Frete Grátis + Maior desconto",
			image: "/croca/embalagens/mix-3-sabores.webp?v=3"
		});
	}
	return options.filter((o) => o.inStock);
}
var MAX_TOKENS = 4e3;
var MAX_EVENTS = 15e3;
var MAX_ORDERS = 4e3;
var ephemeralTokenSecret = null;
function getSigningSecret() {
	const fromEnv = readEnv("RECOVERY_TOKEN_SECRET")?.trim();
	if (fromEnv && fromEnv.length >= 16) return fromEnv;
	if (!ephemeralTokenSecret) ephemeralTokenSecret = randomHex(32);
	return ephemeralTokenSecret;
}
function cloneDefaults() {
	return {
		version: 1,
		campaigns: DEFAULT_RECOVERY_CAMPAIGNS.map((c) => ({ ...c })),
		settings: { ...DEFAULT_RECOVERY_SETTINGS },
		tokens: [],
		events: [],
		orders: [],
		adminAuth: null
	};
}
var memoryStore = null;
function loadStore() {
	if (!memoryStore) memoryStore = cloneDefaults();
	return memoryStore;
}
function getStoreSnapshot() {
	return loadStore();
}
function getCampaigns() {
	return loadStore().campaigns;
}
function getSettings() {
	return loadStore().settings;
}
function getAdminAuthRecord() {
	return loadStore().adminAuth;
}
function setAdminAuthRecord(record) {
	const store = loadStore();
	store.adminAuth = record;
}
function updateCampaign(id, patch) {
	const store = loadStore();
	const idx = store.campaigns.findIndex((c) => c.id === id);
	if (idx === -1) return null;
	const current = store.campaigns[idx];
	if (!current) return null;
	const updated = {
		...current,
		...patch,
		discountPct: patch.discountPct !== void 0 ? round2(Math.max(0, Math.min(store.settings.maxDiscountPct, patch.discountPct))) : current.discountPct,
		ttlMinutes: patch.ttlMinutes !== void 0 ? Math.max(5, Math.min(1440, Math.round(patch.ttlMinutes))) : current.ttlMinutes,
		maxPerVisitorPerDay: patch.maxPerVisitorPerDay !== void 0 ? Math.max(1, Math.min(5, Math.round(patch.maxPerVisitorPerDay))) : current.maxPerVisitorPerDay,
		delaySeconds: patch.delaySeconds !== void 0 ? Math.max(0, Math.min(300, Math.round(patch.delaySeconds))) : current.delaySeconds
	};
	store.campaigns[idx] = updated;
	return updated;
}
function updateSettings(patch) {
	const store = loadStore();
	const next = {
		unitCostBrl: patch.unitCostBrl !== void 0 ? round2(Math.max(1, Math.min(200, patch.unitCostBrl))) : store.settings.unitCostBrl,
		minMarginPct: patch.minMarginPct !== void 0 ? round2(Math.max(5, Math.min(85, patch.minMarginPct))) : store.settings.minMarginPct,
		maxDiscountPct: patch.maxDiscountPct !== void 0 ? round2(Math.max(1, Math.min(50, patch.maxDiscountPct))) : store.settings.maxDiscountPct,
		controlGroupPct: patch.controlGroupPct !== void 0 ? round2(Math.max(0, Math.min(50, patch.controlGroupPct))) : store.settings.controlGroupPct,
		sessionMaxOffers: patch.sessionMaxOffers !== void 0 ? Math.max(1, Math.min(5, Math.round(patch.sessionMaxOffers))) : store.settings.sessionMaxOffers,
		minCooldownSeconds: patch.minCooldownSeconds !== void 0 ? Math.max(10, Math.min(600, Math.round(patch.minCooldownSeconds))) : store.settings.minCooldownSeconds,
		enableMobileTriggers: patch.enableMobileTriggers !== void 0 ? patch.enableMobileTriggers : store.settings.enableMobileTriggers
	};
	store.settings = next;
	store.campaigns = store.campaigns.map((c) => ({
		...c,
		discountPct: Math.min(c.discountPct, next.maxDiscountPct)
	}));
	return next;
}
function signTokenPayload(id, visitorId, campaignId, expiresAt) {
	return hmacSha256Hex(getSigningSecret(), `${id}|${visitorId}|${campaignId}|${expiresAt}`).slice(0, 32);
}
function issueRecoveryPromoToken(params) {
	const store = loadStore();
	const now = params.now ?? Date.now();
	const campaign = store.campaigns.find((c) => c.id === params.campaignId);
	if (!campaign) return {
		ok: false,
		reason: "campaign_not_found"
	};
	if (!campaign.enabled) return {
		ok: false,
		reason: "campaign_disabled"
	};
	const existingActive = store.tokens.find((t) => t.visitorId === params.visitorId && t.campaignId === params.campaignId && !t.used && t.expiresAt > now);
	if (existingActive) {
		const requested = params.requestedDiscountPct ?? campaign.discountPct;
		const { effectiveDiscountPct, cappedByMargin } = enforceMarginGuardrail(requested, params.items, store.settings);
		if (effectiveDiscountPct !== existingActive.discountPct && effectiveDiscountPct > 0) {
			existingActive.discountPct = effectiveDiscountPct;
			existingActive.requestedDiscountPct = requested;
			existingActive.cappedByMargin = cappedByMargin;
		}
		return {
			ok: true,
			promo: existingActive,
			campaign
		};
	}
	const dayStart = now - 864e5;
	if (store.tokens.filter((t) => t.visitorId === params.visitorId && t.campaignId === params.campaignId && t.createdAt >= dayStart).length >= campaign.maxPerVisitorPerDay) return {
		ok: false,
		reason: "frequency_cap_reached"
	};
	const requested = params.requestedDiscountPct ?? campaign.discountPct;
	const { effectiveDiscountPct, cappedByMargin } = enforceMarginGuardrail(requested, params.items, store.settings);
	if (effectiveDiscountPct <= 0) return {
		ok: false,
		reason: "margin_guardrail_exceeded"
	};
	const id = `rt_${randomHex(6)}`;
	const shortTag = randomHex(2).toUpperCase();
	const code = `CROCA-C${campaign.cycleNumber}-${shortTag}`;
	const expiresAt = now + campaign.ttlMinutes * 60 * 1e3;
	const promo = {
		id,
		code,
		token: `${id}.${signTokenPayload(id, params.visitorId, campaign.id, expiresAt)}`,
		campaignId: campaign.id,
		visitorId: params.visitorId,
		discountPct: effectiveDiscountPct,
		requestedDiscountPct: requested,
		cappedByMargin,
		createdAt: now,
		expiresAt,
		used: false,
		usedAt: null,
		orderId: null,
		transactionId: null
	};
	store.tokens.push(promo);
	if (store.tokens.length > MAX_TOKENS) store.tokens = store.tokens.slice(-4e3);
	return {
		ok: true,
		promo,
		campaign
	};
}
function validateRecoveryToken(params) {
	const store = loadStore();
	const now = params.now ?? Date.now();
	const rawToken = String(params.token || "").trim();
	const dotIdx = rawToken.indexOf(".");
	if (dotIdx <= 0) return {
		valid: false,
		reason: "invalid_format"
	};
	const id = rawToken.slice(0, dotIdx);
	const sig = rawToken.slice(dotIdx + 1);
	const promo = store.tokens.find((t) => t.id === id);
	if (!promo) return {
		valid: false,
		reason: "token_not_found"
	};
	if (!timingSafeEqualStrings(sig, signTokenPayload(promo.id, promo.visitorId, promo.campaignId, promo.expiresAt))) return {
		valid: false,
		reason: "invalid_signature"
	};
	if (promo.used) return {
		valid: false,
		reason: "token_already_used"
	};
	if (promo.expiresAt <= now) return {
		valid: false,
		reason: "token_expired"
	};
	const campaign = store.campaigns.find((c) => c.id === promo.campaignId);
	if (!campaign || !campaign.enabled) return {
		valid: false,
		reason: "campaign_disabled"
	};
	if (params.method === "card") return {
		valid: false,
		reason: "pix_only_discount"
	};
	const { effectiveDiscountPct, cappedByMargin } = enforceMarginGuardrail(promo.discountPct, params.items, store.settings);
	if (effectiveDiscountPct <= 0) return {
		valid: false,
		reason: "margin_guardrail_exceeded"
	};
	const subtotalBrl = params.items.reduce((sum, entry) => {
		const item = findCatalogItem(entry.id);
		if (!item || entry.qty <= 0) return sum;
		return sum + item.price * entry.qty;
	}, 0);
	const subtotalCents = Math.round(round2(subtotalBrl) * 100);
	if (subtotalCents <= 0) return {
		valid: false,
		reason: "empty_cart"
	};
	return {
		valid: true,
		promo,
		campaign,
		discountPct: effectiveDiscountPct,
		discountCents: Math.round(subtotalCents * (effectiveDiscountPct / 100)),
		subtotalCents,
		cappedByMargin: cappedByMargin || promo.cappedByMargin
	};
}
function redeemRecoveryToken(tokenId, orderId, transactionId, now = Date.now()) {
	const promo = loadStore().tokens.find((t) => t.id === tokenId);
	if (!promo || promo.used) return false;
	promo.used = true;
	promo.usedAt = now;
	promo.orderId = orderId;
	promo.transactionId = transactionId;
	return true;
}
function recordRecoveryEvent(input) {
	const store = loadStore();
	const now = input.now ?? Date.now();
	const group = assignVisitorGroup(input.visitorId, store.settings.controlGroupPct);
	if (input.event === "purchase_completed" && input.transactionId) {
		const dup = store.events.find((e) => e.event === "purchase_completed" && e.transactionId === input.transactionId);
		if (dup) return dup;
	}
	const record = {
		id: `ev_${randomHex(6)}`,
		event: input.event,
		visitorId: input.visitorId,
		sessionId: input.sessionId,
		group,
		campaignId: input.campaignId ?? null,
		tokenId: input.tokenId ?? null,
		orderId: input.orderId ?? null,
		transactionId: input.transactionId ?? null,
		cartValueBrl: round2(Math.max(0, input.cartValueBrl ?? 0)),
		discountBrl: round2(Math.max(0, input.discountBrl ?? 0)),
		itemCount: Math.max(0, Math.round(input.itemCount ?? 0)),
		device: input.device === "mobile" ? "mobile" : "desktop",
		path: String(input.path || "/").slice(0, 120),
		createdAt: now
	};
	store.events.push(record);
	if (store.events.length > MAX_EVENTS) store.events = store.events.slice(-15e3);
	return record;
}
function recordAttributedOrder(input) {
	const store = loadStore();
	const now = input.now ?? Date.now();
	const group = assignVisitorGroup(input.visitorId, store.settings.controlGroupPct);
	const existing = store.orders.find((o) => o.transactionId === input.transactionId);
	if (existing) {
		existing.status = input.status;
		if (input.status === "PAID" && existing.paidAt === null) existing.paidAt = now;
		return existing;
	}
	const record = {
		orderId: input.orderId,
		transactionId: input.transactionId,
		visitorId: input.visitorId,
		group,
		campaignId: input.campaignId,
		tokenId: input.tokenId,
		promoCode: input.promoCode,
		method: input.method,
		status: input.status,
		grossBrl: round2(Math.max(0, input.grossBrl)),
		discountBrl: round2(Math.max(0, input.discountBrl)),
		shippingBrl: round2(Math.max(0, input.shippingBrl)),
		netBrl: round2(Math.max(0, input.netBrl)),
		itemCount: Math.max(1, Math.round(input.itemCount)),
		cogsBrl: round2(store.settings.unitCostBrl * Math.max(1, Math.round(input.itemCount))),
		createdAt: now,
		paidAt: input.status === "PAID" ? now : null
	};
	store.orders.push(record);
	if (store.orders.length > MAX_ORDERS) store.orders = store.orders.slice(-4e3);
	if (input.status === "PAID") recordRecoveryEvent({
		event: "purchase_completed",
		visitorId: input.visitorId,
		sessionId: `tx_${input.transactionId}`,
		campaignId: input.campaignId,
		tokenId: input.tokenId,
		orderId: input.orderId,
		transactionId: input.transactionId,
		cartValueBrl: input.netBrl,
		discountBrl: input.discountBrl,
		itemCount: input.itemCount,
		path: "/checkout",
		now
	});
	return record;
}
function markAttributedOrderStatus(transactionId, status, now = Date.now()) {
	const order = loadStore().orders.find((o) => o.transactionId === transactionId);
	if (!order) return null;
	const wasPaid = order.status === "PAID";
	order.status = status;
	if (status === "PAID" && order.paidAt === null) order.paidAt = now;
	if (status === "PAID" && !wasPaid) recordRecoveryEvent({
		event: "purchase_completed",
		visitorId: order.visitorId,
		sessionId: `tx_${order.transactionId}`,
		campaignId: order.campaignId,
		tokenId: order.tokenId,
		orderId: order.orderId,
		transactionId: order.transactionId,
		cartValueBrl: order.netBrl,
		discountBrl: order.discountBrl,
		itemCount: order.itemCount,
		path: "/checkout",
		now
	});
	return order;
}
var digits = (s) => s.replace(/\D/g, "");
var text = (max) => stringType().trim().min(1).max(max);
var Body$1 = objectType({
	method: enumType(["pix", "card"]),
	shippingMethod: enumType([
		"correios-gratis",
		"sedex",
		"correios-expresso"
	]).optional().default("correios-gratis"),
	installments: numberType().int().min(1).max(5).optional().default(1),
	items: arrayType(objectType({
		id: enumType([
			"croca-leite",
			"croca-branco",
			"croca-rubi",
			"croca-limao",
			"croca-70",
			"croca-zero-preto",
			"croca-zero-branco",
			"croca-raspberry-white",
			"croca-grape-noir",
			"croca-banana-bites",
			"croca-almond-crunch",
			"croca-pistachio-dark",
			"croca-fruit-mix",
			"croca-mango-crisps",
			"croca-date-pistachio",
			"croca-fruit-selection",
			"croca-yogurt-cubes",
			"kit-1",
			"kit-2",
			"kit-3",
			"bump-1"
		]),
		qty: numberType().int().min(1).max(20)
	})).min(1).max(10).refine((items) => items.some((i) => i.id !== "bump-1"), "Escolha um kit"),
	coupon: stringType().max(40).nullish(),
	customer: objectType({
		name: stringType().trim().min(3).max(120),
		email: stringType().trim().email().max(160),
		document: stringType().refine((v) => isValidCpf(v), "CPF inválido"),
		phone: stringType().refine((v) => isValidPhone(v), "Telefone inválido")
	}),
	address: objectType({
		zipcode: stringType().refine((v) => isValidCep(v), "CEP inválido"),
		street: text(160),
		number: text(20),
		complement: stringType().trim().max(80).optional().default(""),
		district: text(100),
		city: text(100),
		state: stringType().trim().length(2)
	}),
	tracking: recordType(stringType(), stringType().max(200)).optional(),
	card: objectType({
		number: stringType().regex(/^\d{13,19}$/),
		holderName: stringType().trim().min(3).max(60),
		expiryMonth: stringType().regex(/^(0[1-9]|1[0-2])$/),
		expiryYear: stringType().regex(/^20\d{2}$/),
		cvv: stringType().regex(/^\d{3,4}$/)
	}).optional(),
	device: objectType({
		http_browser_language: stringType().max(20),
		http_browser_color_depth: numberType().int().min(0).max(64),
		http_browser_screen_height: numberType().int().min(0).max(2e4),
		http_browser_screen_width: numberType().int().min(0).max(2e4),
		http_browser_time_difference: numberType().int().min(-900).max(900),
		http_browser_java_enabled: booleanType(),
		http_browser_javascript_enabled: booleanType()
	}).partial().optional(),
	recovery: objectType({
		token: stringType().trim().max(120).optional(),
		visitorId: stringType().trim().min(4).max(80).optional()
	}).optional()
});
var FIELD_LABELS = {
	name: "Nome",
	email: "E-mail",
	document: "CPF",
	phone: "Celular",
	zipcode: "CEP",
	street: "Rua",
	number: "Número",
	district: "Bairro",
	city: "Cidade",
	state: "Estado",
	holderName: "Nome no cartão",
	expiryMonth: "Validade",
	expiryYear: "Validade",
	cvv: "CVV"
};
var json$7 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$9 = createFileRoute("/api/public/payment")({ server: { handlers: { POST: async ({ request }) => {
	let parsed;
	try {
		parsed = Body$1.safeParse(await request.json());
	} catch {
		return json$7({ error: "Pedido inválido." }, 400);
	}
	if (!parsed.success) {
		const labels = [...new Set(parsed.error.issues.map((i) => String(i.path[i.path.length - 1])))].map((f) => FIELD_LABELS[f]).filter(Boolean);
		return json$7({ error: labels.length ? `Confira: ${labels.join(", ")}.` : "Confira os dados do pedido." }, 400);
	}
	const { items, coupon, address, method, shippingMethod, recovery } = parsed.data;
	const isCard = method === "card";
	let validatedRecovery = null;
	if (!isCard && recovery?.token) {
		const check = validateRecoveryToken({
			token: recovery.token,
			items,
			method
		});
		if (check.valid) validatedRecovery = check;
	}
	const effectiveCoupon = isCard || validatedRecovery ? null : normalizeCoupon(coupon);
	const order = buildOrder(items, {
		coupon: effectiveCoupon,
		cep: digits(address.zipcode),
		method,
		shippingMethod
	}, new URL(request.url).origin);
	if (!order.products.length || order.totals.total <= 0) return json$7({ error: "Seu carrinho está vazio." }, 400);
	if (validatedRecovery) {
		const discountCents = Math.min(order.totals.products, validatedRecovery.discountCents);
		order.totals.discount = discountCents;
		order.totals.total = Math.max(0, order.totals.products + order.totals.shipping - discountCents);
	}
	const publicKey = readEnv("VIZZIONPAY_PUBLIC_KEY")?.trim();
	const secretKey = readEnv("VIZZIONPAY_SECRET_KEY")?.trim();
	if (!publicKey || !secretKey) return json$7({ error: "Os pagamentos estão sendo configurados. Tente novamente em breve." }, 503);
	const code = "PS" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
	const card = parsed.data.card;
	if (isCard && !card) return json$7({ error: "Confira os dados do cartão." }, 400);
	const origin = new URL(request.url).origin;
	const callbackUrl = /^https:\/\//.test(origin) && !/localhost|127\.0\.0\.1/.test(origin) ? `${origin}/api/public/vizzionpay-webhook` : void 0;
	const ip = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim().slice(0, 45) || "";
	const trackingWithAttribution = validatedRecovery ? {
		...parsed.data.tracking ?? {},
		utm_campaign: parsed.data.tracking?.["utm_campaign"] || validatedRecovery.campaign.id
	} : parsed.data.tracking;
	const chargeInput = {
		...parsed.data,
		tracking: trackingWithAttribution
	};
	const body = isCard && card ? cardReceiveBody(order, chargeInput, code, callbackUrl, card, parsed.data.installments, ip) : pixReceiveBody(order, chargeInput, code, callbackUrl);
	const fail = isCard ? "Não foi possível processar o cartão agora. Tente novamente em instantes ou pague com Pix." : "Não foi possível gerar o Pix agora. Tente novamente em instantes.";
	let data;
	let httpStatus = 0;
	try {
		const res = await fetch(`${VIZZIONPAY_API}/${isCard ? "card" : "pix"}/receive`, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				accept: "application/json",
				...vizzionHeaders(publicKey, secretKey)
			},
			body: JSON.stringify(body)
		});
		httpStatus = res.status;
		data = await res.json().catch(() => ({}));
	} catch (err) {
		console.error("VizzionPay create error", isCard ? "card" : "pix", err instanceof Error ? err.message : "");
		return json$7({ error: fail }, 424);
	}
	if (httpStatus < 200 || httpStatus >= 300 || !data?.transactionId) {
		const paths = Array.isArray(data?.details) ? data.details.map((d) => [].concat(d?.path ?? []).join(".")).join(",") : "";
		console.error("VizzionPay create failed", isCard ? "card" : "pix", httpStatus, String(data?.errorCode ?? ""), String(data?.message ?? "").slice(0, 200), paths);
		const noAcquirer = /adquirente dispon/i.test(String(data?.message ?? ""));
		if (isCard && noAcquirer) return json$7({ error: "O pagamento com cartão está indisponível no momento. Escolha Pix para finalizar seu pedido, com aprovação imediata." }, 424);
		if (httpStatus === 401 || httpStatus === 403) return json$7({ error: `Credenciais da API de pagamento rejeitadas pela VizzionPay${/^[A-Z0-9_]{2,40}$/.test(String(data?.errorCode ?? "")) ? ` (${httpStatus} · ${data.errorCode})` : ` (${httpStatus})`}. Atualize VIZZIONPAY_PUBLIC_KEY e VIZZIONPAY_SECRET_KEY em Settings → Secrets e verifique se a conta está ativa.` }, 424);
		return json$7({ error: httpStatus === 400 || httpStatus === 422 ? isCard ? "Confira os dados do cartão e tente novamente." : "Não foi possível gerar o Pix. Confira seus dados e tente novamente." : fail }, 424);
	}
	const transaction = String(data.transactionId);
	const amount = order.totals.total / 100;
	const firePurchase = async (txId) => sendXPurchase({
		conversionId: txId,
		value: amount,
		contents: order.products.map((p) => ({
			id: p.code,
			name: p.name,
			price: p.unit_price / 100,
			quantity: p.quantity
		})),
		sourceUrl: `${origin}/checkout`,
		identifiers: {
			email: parsed.data.customer.email,
			phone: parsed.data.customer.phone,
			ip,
			userAgent: request.headers.get("user-agent") || void 0,
			twclid: parsed.data.tracking?.["twclid"]
		}
	});
	const tikTokContents = order.products.map((p) => ({
		content_id: p.code,
		content_type: "product",
		content_name: p.name,
		price: p.unit_price / 100,
		quantity: p.quantity
	}));
	const tikTokUser = tikTokRequestUser(request, parsed.data.tracking?.["ttclid"], {
		email: parsed.data.customer.email,
		phone: parsed.data.customer.phone,
		document: parsed.data.customer.document
	});
	const visitorId = recovery?.visitorId || `anon_${code}`;
	const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
	const recordOrder = (status) => {
		if (validatedRecovery) redeemRecoveryToken(validatedRecovery.promo.id, code, transaction);
		recordAttributedOrder({
			orderId: code,
			transactionId: transaction,
			visitorId,
			campaignId: validatedRecovery?.campaign.id ?? null,
			tokenId: validatedRecovery?.promo.id ?? null,
			promoCode: validatedRecovery?.promo.code ?? null,
			method,
			status,
			grossBrl: order.totals.products / 100,
			discountBrl: order.totals.discount / 100,
			shippingBrl: order.totals.shipping / 100,
			netBrl: order.totals.total / 100,
			itemCount
		});
	};
	if (isCard) {
		const outcome = cardOutcome(data);
		if (outcome === "PAID") {
			recordOrder("PAID");
			await Promise.all([firePurchase(transaction), sendTikTokEvent(readEnv("TIKTOK_ACCESS_TOKEN"), buildTikTokPayload("Purchase", `card-${transaction}`, {
				currency: "BRL",
				value: amount,
				contents: tikTokContents
			}, `${origin}/checkout`, tikTokUser))]);
			return json$7({
				status: "PAID",
				code,
				amount,
				transaction
			});
		}
		if (outcome === "NEEDS_3DS") {
			recordOrder("PENDING");
			return json$7({
				status: "PENDING_3DS",
				code,
				amount,
				transaction,
				threeDS: { publicKey }
			});
		}
		if (outcome === "PENDING") {
			recordOrder("PENDING");
			return json$7({
				status: "PENDING",
				code,
				amount,
				transaction
			});
		}
		console.error("VizzionPay card refused", String(data.status ?? ""), String(data.transactionStatus ?? ""));
		return json$7({ error: "Pagamento recusado pelo banco. Confira os dados, tente outro cartão ou pague com Pix." }, 402);
	}
	const pix = data.pix?.code;
	if (typeof pix !== "string" || !pix) return json$7({ error: "Não foi possível gerar o Pix agora. Tente novamente." }, 424);
	let qrSvg = "";
	try {
		const qr = qrcode(0, "M");
		qr.addData(pix);
		qr.make();
		qrSvg = qr.createSvgTag({
			cellSize: 4,
			margin: 0,
			scalable: true
		});
	} catch {}
	const pixScreenStatus = screenStatus(data.transactionStatus ?? data.status);
	recordOrder(pixScreenStatus);
	await Promise.all([firePurchase(transaction), sendTikTokEvent(readEnv("TIKTOK_ACCESS_TOKEN"), buildTikTokPayload("Purchase", `pix-${transaction}`, {
		currency: "BRL",
		value: amount,
		contents: tikTokContents
	}, `${origin}/checkout`, tikTokUser))]);
	const expiresAt = typeof data.pix?.expiresAt === "string" ? data.pix.expiresAt : null;
	return json$7({
		transaction,
		code,
		amount,
		status: pixScreenStatus,
		pix,
		qrSvg,
		expiresAt
	});
} } } });
var json$6 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$8 = createFileRoute("/api/public/payment-status")({ server: { handlers: { GET: async ({ request }) => {
	const id = new URL(request.url).searchParams.get("id") || "";
	if (!/^[A-Za-z0-9_-]{4,80}$/.test(id)) return json$6({ error: "Pedido inválido." }, 400);
	const publicKey = readEnv("VIZZIONPAY_PUBLIC_KEY")?.trim();
	const secretKey = readEnv("VIZZIONPAY_SECRET_KEY")?.trim();
	if (!publicKey || !secretKey) return json$6({ error: "Pagamentos indisponíveis." }, 503);
	try {
		const res = await fetch(`${VIZZIONPAY_API}/transactions?id=${encodeURIComponent(id)}`, { headers: {
			accept: "application/json",
			...vizzionHeaders(publicKey, secretKey)
		} });
		const data = await res.json().catch(() => ({}));
		if (res.status === 429 || data?.error?.code === "TOO_MANY_REQUESTS") return json$6({ status: "PENDING" });
		if (!res.ok) return json$6({ error: "Não encontrado." }, res.status === 404 ? 404 : 424);
		const t = Array.isArray(data) ? data[0] : data?.data && typeof data.data === "object" ? data.data : data;
		const status = screenStatus(t?.status);
		if (status !== "PENDING") markAttributedOrderStatus(id, status);
		return json$6({ status });
	} catch {
		return json$6({ error: "Tente novamente." }, 424);
	}
} } } });
var Body = objectType({
	event: enumType(["InitiateCheckout", "AddPaymentInfo"]).optional().default("InitiateCheckout"),
	eventId: stringType().uuid(),
	method: enumType(["pix", "card"]).optional().default("pix"),
	shippingMethod: enumType([
		"correios-gratis",
		"sedex",
		"correios-expresso"
	]).optional(),
	items: arrayType(objectType({
		id: enumType([
			"croca-leite",
			"croca-branco",
			"croca-rubi",
			"croca-limao",
			"croca-70",
			"croca-zero-preto",
			"croca-zero-branco",
			"croca-raspberry-white",
			"croca-grape-noir",
			"croca-banana-bites",
			"croca-almond-crunch",
			"croca-pistachio-dark",
			"croca-fruit-mix",
			"croca-mango-crisps",
			"croca-date-pistachio",
			"croca-fruit-selection",
			"croca-yogurt-cubes",
			"kit-1",
			"kit-2",
			"kit-3",
			"bump-1"
		]),
		qty: numberType().int().min(1).max(20)
	})).max(10),
	coupon: stringType().max(40).nullish(),
	cep: stringType().max(12),
	ttclid: stringType().max(200),
	customer: objectType({
		email: stringType().max(160).optional(),
		phone: stringType().max(30).optional(),
		document: stringType().max(20).optional()
	}).optional()
});
var Route$7 = createFileRoute("/api/public/tiktok-checkout")({ server: { handlers: { POST: async ({ request }) => {
	const origin = new URL(request.url).origin;
	if (request.headers.get("origin") !== origin) return new Response(null, { status: 403 });
	const parsed = Body.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return new Response(null, { status: 400 });
	const { event, items, coupon, cep, ttclid, eventId, method, shippingMethod, customer } = parsed.data;
	const order = buildOrder(items, {
		coupon: method === "card" ? null : normalizeCoupon(coupon),
		cep: cep.replace(/\D/g, ""),
		method,
		shippingMethod: shippingMethod ?? null
	}, origin);
	const properties = {
		currency: "BRL",
		value: order.totals.total / 100,
		contents: order.products.map((p) => ({
			content_id: p.code,
			content_type: "product",
			content_name: p.name,
			price: p.unit_price / 100,
			quantity: p.quantity
		}))
	};
	const delivered = await sendTikTokEvent(readEnv("TIKTOK_ACCESS_TOKEN"), buildTikTokPayload(event, eventId, properties, `${origin}/checkout`, tikTokRequestUser(request, ttclid, customer)));
	return Response.json({ delivered }, { headers: { "cache-control": "no-store" } });
} } } });
var Route$6 = createFileRoute("/api/public/vizzionpay-webhook")({ server: { handlers: { POST: async () => new Response("ok", {
	status: 200,
	headers: { "cache-control": "no-store" }
}) } } });
var SESSION_TTL_MS = 288e5;
var activeSessions = /* @__PURE__ */ new Map();
function getAdminAuthMode() {
	const envPass = readEnv("RECOVERY_ADMIN_PASSCODE")?.trim();
	if (envPass && envPass.length >= 6) return "env_configured";
	return getAdminAuthRecord() ? "password_configured" : "setup_required";
}
function hashPassword(password, salt) {
	return hashPasswordEdge(password, salt);
}
function safeEqualStrings(a, b) {
	return timingSafeEqualStrings(a, b);
}
function claimInitialAdminPassword(password) {
	if (getAdminAuthMode() !== "setup_required") return {
		ok: false,
		status: 409,
		error: "A senha de administrador já foi configurada."
	};
	const trimmed = password.trim();
	if (trimmed.length < 8 || trimmed.length > 128) return {
		ok: false,
		status: 400,
		error: "Escolha uma senha com 8 a 128 caracteres."
	};
	const salt = randomHex(16);
	setAdminAuthRecord({
		passwordHash: hashPassword(trimmed, salt),
		salt,
		claimedAt: Date.now()
	});
	return {
		ok: true,
		...issueAdminSession()
	};
}
function verifyAdminPassword(password) {
	const mode = getAdminAuthMode();
	if (mode === "setup_required") return {
		ok: false,
		status: 409,
		error: "Configure a senha de administrador antes de entrar."
	};
	const trimmed = password.trim();
	if (!trimmed) return {
		ok: false,
		status: 401,
		error: "Senha inválida."
	};
	if (mode === "env_configured") {
		if (!safeEqualStrings(trimmed, readEnv("RECOVERY_ADMIN_PASSCODE")?.trim() ?? "")) return {
			ok: false,
			status: 401,
			error: "Senha de administrador incorreta."
		};
		return {
			ok: true,
			...issueAdminSession()
		};
	}
	const stored = getAdminAuthRecord();
	if (!stored) return {
		ok: false,
		status: 409,
		error: "Configure a senha de administrador antes de entrar."
	};
	if (!safeEqualStrings(hashPassword(trimmed, stored.salt), stored.passwordHash)) return {
		ok: false,
		status: 401,
		error: "Senha de administrador incorreta."
	};
	return {
		ok: true,
		...issueAdminSession()
	};
}
function issueAdminSession() {
	pruneExpiredSessions();
	const token = randomHex(32);
	const expiresAt = Date.now() + SESSION_TTL_MS;
	activeSessions.set(token, { expiresAt });
	return {
		token,
		expiresAt
	};
}
function pruneExpiredSessions() {
	const now = Date.now();
	for (const [token, session] of activeSessions.entries()) if (session.expiresAt <= now) activeSessions.delete(token);
}
function extractBearerToken(request) {
	const header = request.headers.get("authorization") || "";
	return /^Bearer\s+([A-Za-z0-9_-]{32,128})$/.exec(header.trim())?.[1] ?? null;
}
function verifyAdminRequest(request) {
	const token = extractBearerToken(request);
	if (!token) return false;
	const session = activeSessions.get(token);
	if (!session) return false;
	if (session.expiresAt <= Date.now()) {
		activeSessions.delete(token);
		return false;
	}
	return true;
}
function revokeAdminSession(request) {
	const token = extractBearerToken(request);
	if (token) activeSessions.delete(token);
}
var AuthActionBody = discriminatedUnionType("action", [
	objectType({
		action: literalType("setup"),
		password: stringType().min(8).max(128)
	}),
	objectType({
		action: literalType("login"),
		password: stringType().min(1).max(128)
	}),
	objectType({ action: literalType("logout") })
]);
var json$5 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$5 = createFileRoute("/api/admin/recovery/auth")({ server: { handlers: {
	GET: async ({ request }) => {
		return json$5({
			mode: getAdminAuthMode(),
			authenticated: verifyAdminRequest(request)
		});
	},
	POST: async ({ request }) => {
		let parsed;
		try {
			parsed = AuthActionBody.safeParse(await request.json());
		} catch {
			return json$5({ error: "Requisição inválida." }, 400);
		}
		if (!parsed.success) return json$5({ error: "Verifique a senha informada (mínimo de 8 caracteres para cadastro)." }, 400);
		if (parsed.data.action === "logout") {
			revokeAdminSession(request);
			return json$5({ ok: true });
		}
		if (parsed.data.action === "setup") {
			const res = claimInitialAdminPassword(parsed.data.password);
			if (!res.ok) return json$5({ error: res.error }, res.status);
			return json$5({
				ok: true,
				token: res.token,
				expiresAt: res.expiresAt,
				mode: getAdminAuthMode()
			});
		}
		const res = verifyAdminPassword(parsed.data.password);
		if (!res.ok) return json$5({ error: res.error }, res.status);
		return json$5({
			ok: true,
			token: res.token,
			expiresAt: res.expiresAt,
			mode: getAdminAuthMode()
		});
	}
} } });
function pct(numerator, denominator) {
	if (denominator <= 0) return 0;
	return round2(numerator / denominator * 100);
}
function computeRecoveryDashboardSummary(campaigns, events, orders, settings) {
	const paidOrders = orders.filter((o) => o.status === "PAID");
	const recoveredPaidOrders = paidOrders.filter((o) => o.campaignId !== null);
	const byCycle = campaigns.map((campaign) => {
		const cEvents = events.filter((e) => e.campaignId === campaign.id);
		const exitDetected = cEvents.filter((e) => e.event === "exit_intent_detected").length;
		const impressions = cEvents.filter((e) => e.event === "offer_impression").length;
		const acceptances = cEvents.filter((e) => e.event === "offer_accepted").length;
		const rejections = cEvents.filter((e) => e.event === "offer_rejected").length;
		const checkoutRedirects = cEvents.filter((e) => e.event === "checkout_redirected").length;
		const checkoutsStarted = cEvents.filter((e) => e.event === "checkout_started").length;
		const cPaidOrders = recoveredPaidOrders.filter((o) => o.campaignId === campaign.id);
		const paidCount = cPaidOrders.length;
		const recoveredRevenueBrl = round2(cPaidOrders.reduce((sum, o) => sum + o.netBrl, 0));
		const totalDiscountBrl = round2(cPaidOrders.reduce((sum, o) => sum + o.discountBrl, 0));
		const totalCogsBrl = round2(cPaidOrders.reduce((sum, o) => sum + (o.cogsBrl || settings.unitCostBrl * o.itemCount), 0));
		const avgDiscountBrl = paidCount > 0 ? round2(totalDiscountBrl / paidCount) : 0;
		const recoveredAovBrl = paidCount > 0 ? round2(recoveredRevenueBrl / paidCount) : 0;
		const incrementalProfitBrl = round2(recoveredRevenueBrl - totalCogsBrl);
		const postCheckoutAbandonmentPct = checkoutsStarted > 0 ? round2(Math.max(0, (checkoutsStarted - paidCount) / checkoutsStarted * 100)) : 0;
		return {
			campaignId: campaign.id,
			cycleNumber: campaign.cycleNumber,
			name: campaign.name,
			enabled: campaign.enabled,
			discountPct: campaign.discountPct,
			exitDetected,
			impressions,
			acceptances,
			rejections,
			acceptanceRatePct: pct(acceptances, impressions),
			checkoutRedirects,
			checkoutsStarted,
			paidOrders: paidCount,
			recoveredRevenueBrl,
			totalDiscountBrl,
			avgDiscountBrl,
			recoveredAovBrl,
			incrementalProfitBrl,
			postCheckoutAbandonmentPct
		};
	});
	const totalExitIntents = events.filter((e) => e.event === "exit_intent_detected").length;
	const totalImpressions = events.filter((e) => e.event === "offer_impression").length;
	const totalAcceptances = events.filter((e) => e.event === "offer_accepted").length;
	const totalRejections = events.filter((e) => e.event === "offer_rejected").length;
	const checkoutsRedirected = events.filter((e) => e.event === "checkout_redirected").length;
	const checkoutsStarted = events.filter((e) => e.event === "checkout_started" && e.campaignId !== null).length;
	const paidRecoveredCount = recoveredPaidOrders.length;
	const recoveredRevenueBrl = round2(recoveredPaidOrders.reduce((sum, o) => sum + o.netBrl, 0));
	const totalDiscountBrl = round2(recoveredPaidOrders.reduce((sum, o) => sum + o.discountBrl, 0));
	const totalCogsBrl = round2(recoveredPaidOrders.reduce((sum, o) => sum + (o.cogsBrl || settings.unitCostBrl * o.itemCount), 0));
	const recoveredAovBrl = paidRecoveredCount > 0 ? round2(recoveredRevenueBrl / paidRecoveredCount) : 0;
	const avgDiscountBrl = paidRecoveredCount > 0 ? round2(totalDiscountBrl / paidRecoveredCount) : 0;
	const treatmentVisitorsSet = /* @__PURE__ */ new Set();
	const controlVisitorsSet = /* @__PURE__ */ new Set();
	for (const ev of events) if (ev.group === "control") controlVisitorsSet.add(ev.visitorId);
	else treatmentVisitorsSet.add(ev.visitorId);
	for (const ord of orders) if (ord.group === "control") controlVisitorsSet.add(ord.visitorId);
	else treatmentVisitorsSet.add(ord.visitorId);
	const treatmentVisitors = treatmentVisitorsSet.size;
	const controlVisitors = controlVisitorsSet.size;
	const treatmentPaidOrders = paidOrders.filter((o) => o.group === "treatment").length;
	const controlPaidOrders = paidOrders.filter((o) => o.group === "control").length;
	const treatmentConversionPct = pct(treatmentPaidOrders, treatmentVisitors);
	const controlConversionPct = pct(controlPaidOrders, controlVisitors);
	const incrementalLiftPct = round2(treatmentConversionPct - controlConversionPct);
	const estimatedBaselineOrdersPct = treatmentConversionPct > 0 ? round2(Math.min(100, controlConversionPct / treatmentConversionPct * 100)) : 0;
	const organicShare = controlVisitors > 0 ? Math.min(1, estimatedBaselineOrdersPct / 100) : 0;
	const incrementalProfitBrl = round2((recoveredRevenueBrl - totalCogsBrl) * (1 - organicShare) - totalDiscountBrl * organicShare);
	const controlComparison = {
		treatmentVisitors,
		controlVisitors,
		treatmentPaidOrders,
		controlPaidOrders,
		treatmentConversionPct,
		controlConversionPct,
		incrementalLiftPct,
		estimatedBaselineOrdersPct
	};
	return {
		totalExitIntents,
		totalImpressions,
		totalAcceptances,
		totalRejections,
		acceptanceRatePct: pct(totalAcceptances, totalImpressions),
		checkoutsRedirected,
		checkoutsStarted,
		paidOrders: paidRecoveredCount,
		recoveredConversionPct: pct(paidRecoveredCount, totalImpressions),
		recoveredRevenueBrl,
		recoveredAovBrl,
		avgDiscountBrl,
		totalDiscountBrl,
		incrementalProfitBrl,
		postCheckoutAbandonmentPct: checkoutsStarted > 0 ? round2(Math.max(0, (checkoutsStarted - paidRecoveredCount) / checkoutsStarted * 100)) : 0,
		controlComparison,
		byCycle
	};
}
var PatchBody = discriminatedUnionType("type", [objectType({
	type: literalType("campaign"),
	id: enumType([
		"cycle-01-first-exit",
		"cycle-02-indecision",
		"cycle-03-product-abandon",
		"cycle-04-cart-abandon",
		"cycle-05-cart-return",
		"cycle-06-aov-upsell",
		"cycle-07-last-chance",
		"cycle-08-returning-day"
	]),
	patch: objectType({
		enabled: booleanType().optional(),
		discountPct: numberType().min(0).max(50).optional(),
		headline: stringType().trim().min(4).max(200).optional(),
		subheadline: stringType().trim().min(2).max(200).optional(),
		body: stringType().trim().min(4).max(320).optional(),
		ctaLabel: stringType().trim().min(2).max(60).optional(),
		dismissLabel: stringType().trim().min(2).max(80).optional(),
		badgeText: stringType().trim().min(2).max(60).optional(),
		ttlMinutes: numberType().int().min(5).max(1440).optional(),
		maxPerVisitorPerDay: numberType().int().min(1).max(5).optional(),
		delaySeconds: numberType().int().min(0).max(300).optional()
	})
}), objectType({
	type: literalType("settings"),
	patch: objectType({
		unitCostBrl: numberType().min(1).max(200).optional(),
		minMarginPct: numberType().min(5).max(85).optional(),
		maxDiscountPct: numberType().min(1).max(50).optional(),
		controlGroupPct: numberType().min(0).max(50).optional(),
		sessionMaxOffers: numberType().int().min(1).max(5).optional(),
		minCooldownSeconds: numberType().int().min(10).max(600).optional(),
		enableMobileTriggers: booleanType().optional()
	})
})]);
var json$4 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
function buildDashboardPayload() {
	const store = getStoreSnapshot();
	const summary = computeRecoveryDashboardSummary(store.campaigns, store.events, store.orders, store.settings);
	const maxSafeDiscountPct = computeMaxAllowedDiscountPct([{
		id: "croca-leite",
		qty: 1
	}], store.settings);
	return {
		campaigns: store.campaigns,
		settings: store.settings,
		maxSafeDiscountPct,
		summary,
		recentOrders: store.orders.slice(-20).reverse(),
		recentEventsCount: store.events.length,
		activeTokensCount: store.tokens.filter((t) => !t.used && t.expiresAt > Date.now()).length
	};
}
var Route$4 = createFileRoute("/api/admin/recovery/dashboard")({ server: { handlers: {
	GET: async ({ request }) => {
		if (!verifyAdminRequest(request)) return json$4({ error: "Não autorizado." }, 401);
		return json$4(buildDashboardPayload());
	},
	PATCH: async ({ request }) => {
		if (!verifyAdminRequest(request)) return json$4({ error: "Não autorizado." }, 401);
		let parsed;
		try {
			parsed = PatchBody.safeParse(await request.json());
		} catch {
			return json$4({ error: "Alteração inválida." }, 400);
		}
		if (!parsed.success) return json$4({ error: "Verifique os valores enviados." }, 400);
		if (parsed.data.type === "campaign") {
			const cleanPatch = {};
			const p = parsed.data.patch;
			if (p.enabled !== void 0) cleanPatch.enabled = p.enabled;
			if (p.discountPct !== void 0) cleanPatch.discountPct = p.discountPct;
			if (p.headline !== void 0) cleanPatch.headline = p.headline;
			if (p.subheadline !== void 0) cleanPatch.subheadline = p.subheadline;
			if (p.body !== void 0) cleanPatch.body = p.body;
			if (p.ctaLabel !== void 0) cleanPatch.ctaLabel = p.ctaLabel;
			if (p.dismissLabel !== void 0) cleanPatch.dismissLabel = p.dismissLabel;
			if (p.badgeText !== void 0) cleanPatch.badgeText = p.badgeText;
			if (p.ttlMinutes !== void 0) cleanPatch.ttlMinutes = p.ttlMinutes;
			if (p.maxPerVisitorPerDay !== void 0) cleanPatch.maxPerVisitorPerDay = p.maxPerVisitorPerDay;
			if (p.delaySeconds !== void 0) cleanPatch.delaySeconds = p.delaySeconds;
			if (!updateCampaign(parsed.data.id, cleanPatch)) return json$4({ error: "Campanha não encontrada." }, 404);
		} else {
			const cleanSettings = {};
			const p = parsed.data.patch;
			if (p.unitCostBrl !== void 0) cleanSettings.unitCostBrl = p.unitCostBrl;
			if (p.minMarginPct !== void 0) cleanSettings.minMarginPct = p.minMarginPct;
			if (p.maxDiscountPct !== void 0) cleanSettings.maxDiscountPct = p.maxDiscountPct;
			if (p.controlGroupPct !== void 0) cleanSettings.controlGroupPct = p.controlGroupPct;
			if (p.sessionMaxOffers !== void 0) cleanSettings.sessionMaxOffers = p.sessionMaxOffers;
			if (p.minCooldownSeconds !== void 0) cleanSettings.minCooldownSeconds = p.minCooldownSeconds;
			if (p.enableMobileTriggers !== void 0) cleanSettings.enableMobileTriggers = p.enableMobileTriggers;
			updateSettings(cleanSettings);
		}
		return json$4(buildDashboardPayload());
	}
} } });
var json$3 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$3 = createFileRoute("/api/public/recovery/config")({ server: { handlers: { GET: async ({ request }) => {
	const url = new URL(request.url);
	const visitorId = (url.searchParams.get("visitorId") || "").trim().slice(0, 80);
	const primaryFlavor = (url.searchParams.get("flavor") || "").trim().slice(0, 40) || null;
	const settings = getSettings();
	const campaigns = getCampaigns();
	const group = visitorId ? assignVisitorGroup(visitorId, settings.controlGroupPct) : "treatment";
	const aovKits = buildAovKitOptions(primaryFlavor, settings, campaigns.find((c) => c.id === "cycle-06-aov-upsell")?.discountPct ?? 8);
	return json$3({
		group,
		sessionMaxOffers: settings.sessionMaxOffers,
		minCooldownSeconds: settings.minCooldownSeconds,
		enableMobileTriggers: settings.enableMobileTriggers,
		campaigns: campaigns.map((c) => ({
			id: c.id,
			cycleNumber: c.cycleNumber,
			name: c.name,
			trigger: c.trigger,
			enabled: c.enabled,
			discountPct: c.discountPct,
			headline: c.headline,
			subheadline: c.subheadline,
			body: c.body,
			ctaLabel: c.ctaLabel,
			dismissLabel: c.dismissLabel,
			badgeText: c.badgeText,
			ttlMinutes: c.ttlMinutes,
			maxPerVisitorPerDay: c.maxPerVisitorPerDay,
			delaySeconds: c.delaySeconds,
			minCartItems: c.minCartItems,
			maxCartItems: c.maxCartItems,
			requiresProductView: c.requiresProductView,
			requiresReturningCart: c.requiresReturningCart,
			requiresNextDayReturn: c.requiresNextDayReturn,
			isAovUpsell: c.isAovUpsell,
			priority: c.priority
		})),
		aovKits: aovKits.map((k) => ({
			id: k.id,
			name: k.name,
			subtitle: k.subtitle,
			packs: k.packs,
			totalGrams: k.totalGrams,
			items: k.items,
			regularTotalBrl: k.regularTotalBrl,
			discountPct: k.discountPct,
			finalTotalBrl: k.finalTotalBrl,
			savingsBrl: k.savingsBrl,
			inStock: k.inStock,
			badge: k.badge,
			image: k.image
		}))
	});
} } } });
var EventBody = objectType({
	event: enumType([
		"exit_intent_detected",
		"offer_impression",
		"offer_accepted",
		"offer_rejected",
		"discount_applied",
		"checkout_redirected",
		"checkout_started",
		"purchase_completed"
	]),
	visitorId: stringType().trim().min(4).max(80),
	sessionId: stringType().trim().min(4).max(80),
	campaignId: enumType([
		"cycle-01-first-exit",
		"cycle-02-indecision",
		"cycle-03-product-abandon",
		"cycle-04-cart-abandon",
		"cycle-05-cart-return",
		"cycle-06-aov-upsell",
		"cycle-07-last-chance",
		"cycle-08-returning-day"
	]).nullish(),
	tokenId: stringType().trim().max(80).nullish(),
	orderId: stringType().trim().max(80).nullish(),
	transactionId: stringType().trim().max(80).nullish(),
	cartValueBrl: numberType().min(0).max(5e4).optional().default(0),
	discountBrl: numberType().min(0).max(1e4).optional().default(0),
	itemCount: numberType().int().min(0).max(50).optional().default(0),
	device: enumType(["mobile", "desktop"]).optional().default("desktop"),
	path: stringType().trim().max(120).optional().default("/")
});
var json$2 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$2 = createFileRoute("/api/public/recovery/events")({ server: { handlers: { POST: async ({ request }) => {
	let parsed;
	try {
		parsed = EventBody.safeParse(await request.json());
	} catch {
		return json$2({ error: "Evento inválido." }, 400);
	}
	if (!parsed.success) return json$2({ error: "Dados do evento inválidos." }, 400);
	if (parsed.data.event === "purchase_completed") return json$2({
		ok: true,
		ignored: "server_attributed_only"
	}, 202);
	const saved = recordRecoveryEvent({
		event: parsed.data.event,
		visitorId: parsed.data.visitorId,
		sessionId: parsed.data.sessionId,
		campaignId: parsed.data.campaignId ?? null,
		tokenId: parsed.data.tokenId ?? null,
		orderId: parsed.data.orderId ?? null,
		transactionId: parsed.data.transactionId ?? null,
		cartValueBrl: parsed.data.cartValueBrl,
		discountBrl: parsed.data.discountBrl,
		itemCount: parsed.data.itemCount,
		device: parsed.data.device,
		path: parsed.data.path
	});
	return json$2({
		ok: true,
		id: saved.id,
		group: saved.group
	});
} } } });
var OfferBody = objectType({
	visitorId: stringType().trim().min(4).max(80),
	campaignId: enumType([
		"cycle-01-first-exit",
		"cycle-02-indecision",
		"cycle-03-product-abandon",
		"cycle-04-cart-abandon",
		"cycle-05-cart-return",
		"cycle-06-aov-upsell",
		"cycle-07-last-chance",
		"cycle-08-returning-day"
	]),
	items: arrayType(objectType({
		id: enumType([
			"croca-leite",
			"croca-branco",
			"croca-rubi",
			"croca-limao",
			"croca-70",
			"croca-zero-preto",
			"croca-zero-branco",
			"bump-1"
		]),
		qty: numberType().int().min(1).max(20)
	})).max(10).optional().default([]),
	aovKitId: stringType().trim().max(80).optional()
});
var json$1 = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route$1 = createFileRoute("/api/public/recovery/offer")({ server: { handlers: { POST: async ({ request }) => {
	let parsed;
	try {
		parsed = OfferBody.safeParse(await request.json());
	} catch {
		return json$1({ error: "Solicitação inválida." }, 400);
	}
	if (!parsed.success) return json$1({ error: "Dados da oferta inválidos." }, 400);
	const { visitorId, campaignId, aovKitId } = parsed.data;
	let items = parsed.data.items;
	let requestedDiscountPct;
	if (campaignId === "cycle-06-aov-upsell" && aovKitId) {
		const settings = getSettings();
		const campaign = getCampaigns().find((c) => c.id === campaignId);
		const matched = buildAovKitOptions(items[0]?.id ?? "croca-leite", settings, campaign?.discountPct ?? 8).find((k) => k.id === aovKitId && k.inStock);
		if (!matched) return json$1({ error: "Kit indisponível no momento." }, 409);
		items = matched.items.map((i) => ({
			id: i.id,
			qty: i.qty
		}));
		requestedDiscountPct = matched.discountPct;
	}
	const issueParams = {
		visitorId,
		campaignId,
		items
	};
	if (requestedDiscountPct !== void 0) issueParams.requestedDiscountPct = requestedDiscountPct;
	const result = issueRecoveryPromoToken(issueParams);
	if (!result.ok) {
		const status = result.reason === "frequency_cap_reached" ? 429 : 409;
		return json$1({
			error: "Oferta indisponível no momento.",
			reason: result.reason
		}, status);
	}
	return json$1({
		token: result.promo.token,
		tokenId: result.promo.id,
		code: result.promo.code,
		campaignId: result.promo.campaignId,
		discountPct: result.promo.discountPct,
		expiresAt: result.promo.expiresAt,
		cappedByMargin: result.promo.cappedByMargin,
		label: `${result.campaign.name} (${result.promo.discountPct}% OFF)`,
		items
	});
} } } });
var ValidateBody = objectType({
	token: stringType().trim().min(6).max(120),
	method: enumType(["pix", "card"]).optional().default("pix"),
	items: arrayType(objectType({
		id: enumType([
			"croca-leite",
			"croca-branco",
			"croca-rubi",
			"croca-limao",
			"croca-70",
			"croca-zero-preto",
			"croca-zero-branco",
			"bump-1"
		]),
		qty: numberType().int().min(1).max(20)
	})).min(1).max(10)
});
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: {
		"content-type": "application/json; charset=utf-8",
		"cache-control": "no-store"
	}
});
var Route = createFileRoute("/api/public/recovery/validate")({ server: { handlers: { POST: async ({ request }) => {
	let parsed;
	try {
		parsed = ValidateBody.safeParse(await request.json());
	} catch {
		return json({
			valid: false,
			reason: "invalid_payload"
		}, 400);
	}
	if (!parsed.success) return json({
		valid: false,
		reason: "invalid_payload"
	}, 400);
	const result = validateRecoveryToken({
		token: parsed.data.token,
		items: parsed.data.items,
		method: parsed.data.method
	});
	if (!result.valid) return json({
		valid: false,
		reason: result.reason
	}, 200);
	return json({
		valid: true,
		tokenId: result.promo.id,
		code: result.promo.code,
		campaignId: result.promo.campaignId,
		campaignName: result.campaign.name,
		discountPct: result.discountPct,
		discountCents: result.discountCents,
		discountBrl: Math.round(result.discountCents) / 100,
		expiresAt: result.promo.expiresAt,
		cappedByMargin: result.cappedByMargin
	});
} } } });
var rootRouteChildren = {
	IndexRoute: Route$29.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$30
	}),
	SplatRoute: Route$28.update({
		id: "/$",
		path: "/$",
		getParentRoute: () => Route$30
	}),
	CheckoutRoute: Route$27.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$30
	}),
	CriarContaRoute: Route$26.update({
		id: "/criar-conta",
		path: "/criar-conta",
		getParentRoute: () => Route$30
	}),
	EntrarRoute: Route$25.update({
		id: "/entrar",
		path: "/entrar",
		getParentRoute: () => Route$30
	}),
	GarantiaRoute: Route$24.update({
		id: "/garantia",
		path: "/garantia",
		getParentRoute: () => Route$30
	}),
	GarantiaGummyRoute: Route$23.update({
		id: "/garantia-gummy",
		path: "/garantia-gummy",
		getParentRoute: () => Route$30
	}),
	GarantiaPatchSleepRoute: Route$22.update({
		id: "/garantia-patch-sleep",
		path: "/garantia-patch-sleep",
		getParentRoute: () => Route$30
	}),
	NovidasRoute: Route$21.update({
		id: "/novidas",
		path: "/novidas",
		getParentRoute: () => Route$30
	}),
	PerguntasFrequentesRoute: Route$20.update({
		id: "/perguntas-frequentes",
		path: "/perguntas-frequentes",
		getParentRoute: () => Route$30
	}),
	PoliticaDePrivacidadeRoute: Route$19.update({
		id: "/politica-de-privacidade",
		path: "/politica-de-privacidade",
		getParentRoute: () => Route$30
	}),
	PoliticasDePrivacidadeRoute: Route$18.update({
		id: "/politicas-de-privacidade",
		path: "/politicas-de-privacidade",
		getParentRoute: () => Route$30
	}),
	ProdutosRoute: Route$17.update({
		id: "/produtos",
		path: "/produtos",
		getParentRoute: () => Route$30
	}),
	QuizzRoute: Route$16.update({
		id: "/quizz",
		path: "/quizz",
		getParentRoute: () => Route$30
	}),
	RastreioRoute: Route$15.update({
		id: "/rastreio",
		path: "/rastreio",
		getParentRoute: () => Route$30
	}),
	SejaUmRevendedorRoute: Route$14.update({
		id: "/seja-um-revendedor",
		path: "/seja-um-revendedor",
		getParentRoute: () => Route$30
	}),
	SejaUmaInfluencerRoute: Route$13.update({
		id: "/seja-uma-influencer",
		path: "/seja-uma-influencer",
		getParentRoute: () => Route$30
	}),
	TermosECondicoesRoute: Route$12.update({
		id: "/termos-e-condicoes",
		path: "/termos-e-condicoes",
		getParentRoute: () => Route$30
	}),
	AdminRecuperacaoRoute: Route$11.update({
		id: "/admin/recuperacao",
		path: "/admin/recuperacao",
		getParentRoute: () => Route$30
	}),
	DownloadAnimacaoRoute: Route$10.update({
		id: "/download/animacao",
		path: "/download/animacao",
		getParentRoute: () => Route$30
	}),
	ProdutoSlugRoute: Route$31.update({
		id: "/produto/$slug",
		path: "/produto/$slug",
		getParentRoute: () => Route$30
	}),
	ApiPublicPaymentRoute: Route$9.update({
		id: "/api/public/payment",
		path: "/api/public/payment",
		getParentRoute: () => Route$30
	}),
	ApiPublicPaymentStatusRoute: Route$8.update({
		id: "/api/public/payment-status",
		path: "/api/public/payment-status",
		getParentRoute: () => Route$30
	}),
	ApiPublicTiktokCheckoutRoute: Route$7.update({
		id: "/api/public/tiktok-checkout",
		path: "/api/public/tiktok-checkout",
		getParentRoute: () => Route$30
	}),
	ApiPublicVizzionpayWebhookRoute: Route$6.update({
		id: "/api/public/vizzionpay-webhook",
		path: "/api/public/vizzionpay-webhook",
		getParentRoute: () => Route$30
	}),
	ApiAdminRecoveryAuthRoute: Route$5.update({
		id: "/api/admin/recovery/auth",
		path: "/api/admin/recovery/auth",
		getParentRoute: () => Route$30
	}),
	ApiAdminRecoveryDashboardRoute: Route$4.update({
		id: "/api/admin/recovery/dashboard",
		path: "/api/admin/recovery/dashboard",
		getParentRoute: () => Route$30
	}),
	ApiPublicRecoveryConfigRoute: Route$3.update({
		id: "/api/public/recovery/config",
		path: "/api/public/recovery/config",
		getParentRoute: () => Route$30
	}),
	ApiPublicRecoveryEventsRoute: Route$2.update({
		id: "/api/public/recovery/events",
		path: "/api/public/recovery/events",
		getParentRoute: () => Route$30
	}),
	ApiPublicRecoveryOfferRoute: Route$1.update({
		id: "/api/public/recovery/offer",
		path: "/api/public/recovery/offer",
		getParentRoute: () => Route$30
	}),
	ApiPublicRecoveryValidateRoute: Route.update({
		id: "/api/public/recovery/validate",
		path: "/api/public/recovery/validate",
		getParentRoute: () => Route$30
	})
};
var routeTree = Route$30._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
