import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { f as Field, n as Button } from "./checkout-form-CqOjsayQ.mjs";
import { c as validateRegister, i as REGISTER_MASKS, n as Notice, o as emptyRegister, r as PasswordField, t as AccountShell } from "./account-form-BGLuRS5B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-conta-BmA89GB6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/criar-conta.tsx?tsr-split=component";
function RegisterPage() {
	const [form, setForm] = (0, import_react.useState)(emptyRegister);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(false);
	const update = (name, raw) => {
		const value = REGISTER_MASKS[name] ? REGISTER_MASKS[name](raw) : raw;
		setForm((f) => ({
			...f,
			[name]: value
		}));
		if (errors[name]) setErrors((e) => ({
			...e,
			[name]: void 0
		}));
		setSent(false);
	};
	const submit = (e) => {
		e.preventDefault();
		const errs = validateRegister(form);
		setErrors(errs);
		const first = Object.keys(errs)[0];
		if (first) return void setTimeout(() => document.getElementById(`co-${first}`)?.focus(), 0);
		setSent(true);
	};
	const field = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value),
		"data-tsd-source": "/src/routes/criar-conta.tsx:49:5"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 30,
		columnNumber: 119
	}, this);
	const password = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PasswordField, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value),
		"data-tsd-source": "/src/routes/criar-conta.tsx:52:5"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 126
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccountShell, {
		title: "Criar sua conta",
		subtitle: "Compre mais rápido e acompanhe seus pedidos em um só lugar.",
		footer: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			"Já tem conta?",
			" ",
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: "/entrar",
				className: "font-bold text-primary hover:underline",
				children: "Entrar"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 127
		}, this),
		"data-tsd-source": "/src/routes/criar-conta.tsx:56:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
			onSubmit: submit,
			noValidate: true,
			className: "grid gap-4",
			"data-tsd-source": "/src/routes/criar-conta.tsx:68:7",
			children: [
				field("name", "Nome completo", {
					autoComplete: "name",
					placeholder: "Seu nome e sobrenome"
				}),
				field("email", "E-mail", {
					type: "email",
					autoComplete: "email",
					placeholder: "seu@email.com"
				}),
				field("phone", "Celular / WhatsApp", {
					type: "tel",
					autoComplete: "tel-national",
					placeholder: "(11) 99999-9999"
				}),
				password("password", "Senha", {
					autoComplete: "new-password",
					placeholder: `Mínimo de 8 caracteres`
				}),
				password("confirm", "Confirmar senha", {
					autoComplete: "new-password",
					placeholder: "Repita a senha"
				}),
				sent && /* @__PURE__ */ (void 0)(Notice, {
					"data-tsd-source": "/src/routes/criar-conta.tsx:74:18",
					children: "O cadastro de contas estará disponível em breve. Enquanto isso, você pode comprar normalmente, sem conta."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 61,
					columnNumber: 18
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					type: "submit",
					variant: "checkout",
					size: "xl",
					"data-tsd-source": "/src/routes/criar-conta.tsx:75:9",
					children: "Criar conta"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-center text-xs text-muted-foreground",
					"data-tsd-source": "/src/routes/criar-conta.tsx:78:9",
					children: [
						"Ao criar sua conta, você concorda com os",
						" ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/termos-e-condicoes",
							className: "font-semibold text-primary hover:underline",
							"data-tsd-source": "/src/routes/criar-conta.tsx:80:11",
							children: "Termos"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 11
						}, this),
						" ",
						"e a",
						" ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/politica-de-privacidade",
							className: "font-semibold text-primary hover:underline",
							"data-tsd-source": "/src/routes/criar-conta.tsx:84:11",
							children: "Política de Privacidade"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 71,
							columnNumber: 11
						}, this),
						"."
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 10
	}, this);
}
//#endregion
export { RegisterPage as component };
