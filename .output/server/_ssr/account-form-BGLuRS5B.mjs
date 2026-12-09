import { i as __toESM } from "../_runtime.mjs";
import { g as isValidPhone } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { A as maskPhone, a as CheckoutFooter, d as EyeOff, o as CheckoutHeader, t as ArrowLeft, u as Eye } from "./checkout-form-CqOjsayQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-form-BGLuRS5B.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/account/parts.tsx";
function AccountShell({ title, subtitle, children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		"data-tsd-source": "/src/components/account/parts.tsx:8:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckoutHeader, { "data-tsd-source": "/src/components/account/parts.tsx:9:7" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "mx-auto w-full max-w-md flex-1 px-4 py-6 md:py-12",
				"data-tsd-source": "/src/components/account/parts.tsx:10:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary",
						"data-tsd-source": "/src/components/account/parts.tsx:11:9",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, {
							className: "size-4",
							"aria-hidden": "true",
							"data-tsd-source": "/src/components/account/parts.tsx:12:11"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 12,
							columnNumber: 11
						}, this), " Voltar para a loja"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 11,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "co-card p-6 md:p-8",
						"data-tsd-source": "/src/components/account/parts.tsx:14:9",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-2xl font-extrabold leading-tight text-primary md:text-3xl",
								"data-tsd-source": "/src/components/account/parts.tsx:15:11",
								children: title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 15,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								"data-tsd-source": "/src/components/account/parts.tsx:16:11",
								children: subtitle
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 16,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6",
								"data-tsd-source": "/src/components/account/parts.tsx:17:11",
								children
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 17,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 14,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-5 text-center text-sm text-muted-foreground",
						"data-tsd-source": "/src/components/account/parts.tsx:19:9",
						children: footer
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckoutFooter, { "data-tsd-source": "/src/components/account/parts.tsx:21:7" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
function PasswordField({ label, error, className = "", ...input }) {
	const [show, setShow] = (0, import_react.useState)(false);
	const id = `co-${input.name}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className,
		"data-tsd-source": "/src/components/account/parts.tsx:35:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
				htmlFor: id,
				className: "mb-1.5 block text-sm font-semibold text-foreground",
				"data-tsd-source": "/src/components/account/parts.tsx:36:7",
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative",
				"data-tsd-source": "/src/components/account/parts.tsx:39:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
					id,
					type: show ? "text" : "password",
					className: "co-input pr-12",
					"aria-invalid": error ? true : void 0,
					"aria-describedby": error ? `${id}-err` : void 0,
					...input
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					onClick: () => setShow((s) => !s),
					className: "absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted-foreground hover:text-primary",
					"aria-label": show ? "Esconder senha" : "Mostrar senha",
					"data-tsd-source": "/src/components/account/parts.tsx:48:9",
					children: show ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EyeOff, {
						className: "size-5",
						"data-tsd-source": "/src/components/account/parts.tsx:54:19"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 54,
						columnNumber: 19
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, {
						className: "size-5",
						"data-tsd-source": "/src/components/account/parts.tsx:54:51"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 54,
						columnNumber: 109
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			error && /* @__PURE__ */ (void 0)("p", {
				id: `${id}-err`,
				className: "mt-1 text-xs font-medium text-destructive",
				"data-tsd-source": "/src/components/account/parts.tsx:58:9",
				children: error
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 5
	}, this);
}
function Notice({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		role: "status",
		className: "rounded-lg border border-primary/30 bg-primary-soft px-3 py-2 text-sm font-medium text-secondary-foreground",
		"data-tsd-source": "/src/components/account/parts.tsx:68:5",
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 68,
		columnNumber: 5
	}, this);
}
var emptyRegister = {
	name: "",
	email: "",
	phone: "",
	password: "",
	confirm: ""
};
var emptyLogin = {
	email: "",
	password: ""
};
var REGISTER_MASKS = { phone: maskPhone };
var isEmail = (v) => /^\S+@\S+\.\S+$/.test(v.trim());
function validateRegister(f) {
	const e = {};
	if (f.name.trim().split(/\s+/).filter(Boolean).length < 2) e.name = "Informe seu nome completo.";
	if (!isEmail(f.email)) e.email = "Digite um e-mail válido.";
	if (!isValidPhone(f.phone)) e.phone = "Digite um celular válido com DDD.";
	if (f.password.length < 8) e.password = `A senha precisa ter pelo menos 8 caracteres.`;
	if (!f.confirm) e.confirm = "Repita a senha.";
	else if (f.confirm !== f.password) e.confirm = "As senhas não são iguais.";
	return e;
}
function validateLogin(f) {
	const e = {};
	if (!isEmail(f.email)) e.email = "Digite um e-mail válido.";
	if (!f.password) e.password = "Digite sua senha.";
	return e;
}
//#endregion
export { emptyLogin as a, validateRegister as c, REGISTER_MASKS as i, Notice as n, emptyRegister as o, PasswordField as r, validateLogin as s, AccountShell as t };
