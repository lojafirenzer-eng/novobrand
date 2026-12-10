import { i as __toESM } from "../_runtime.mjs";
import { _ as isValidPhone } from "./cart-5r5xYibk.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { A as maskPhone, a as CheckoutFooter, d as EyeOff, o as CheckoutHeader, t as ArrowLeft, u as Eye } from "./checkout-form-B5rJPWBb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/account-form-BN7r3uPd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountShell({ title, subtitle, children, footer }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto w-full max-w-md flex-1 px-4 py-6 md:py-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/",
						className: "mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
							className: "size-4",
							"aria-hidden": "true"
						}), " Voltar para a loja"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "co-card p-6 md:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-2xl font-extrabold leading-tight text-primary md:text-3xl",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: subtitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-center text-sm text-muted-foreground",
						children: footer
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutFooter, {})
		]
	});
}
function PasswordField({ label, error, className = "", ...input }) {
	const [show, setShow] = (0, import_react.useState)(false);
	const id = `co-${input.name}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: id,
				className: "mb-1.5 block text-sm font-semibold text-foreground",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id,
					type: show ? "text" : "password",
					className: "co-input pr-12",
					"aria-invalid": error ? true : void 0,
					"aria-describedby": error ? `${id}-err` : void 0,
					...input
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShow((s) => !s),
					className: "absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted-foreground hover:text-primary",
					"aria-label": show ? "Esconder senha" : "Mostrar senha",
					children: show ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-5" })
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-err`,
				className: "mt-1 text-xs font-medium text-destructive",
				children: error
			})
		]
	});
}
function Notice({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "status",
		className: "rounded-lg border border-primary/30 bg-primary-soft px-3 py-2 text-sm font-medium text-secondary-foreground",
		children
	});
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
