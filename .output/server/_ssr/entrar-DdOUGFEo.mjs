import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { f as Field, n as Button } from "./checkout-form-CqOjsayQ.mjs";
import { a as emptyLogin, n as Notice, r as PasswordField, s as validateLogin, t as AccountShell } from "./account-form-BGLuRS5B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/entrar-DdOUGFEo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/entrar.tsx?tsr-split=component";
function LoginPage() {
	const [form, setForm] = (0, import_react.useState)(emptyLogin);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [sent, setSent] = (0, import_react.useState)(false);
	const update = (name, value) => {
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
		const errs = validateLogin(form);
		setErrors(errs);
		const first = Object.keys(errs)[0];
		if (first) return void setTimeout(() => document.getElementById(`co-${first}`)?.focus(), 0);
		setSent(true);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AccountShell, {
		title: "Entrar",
		subtitle: "Acesse sua conta para ver seus pedidos.",
		footer: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			"Ainda não tem conta?",
			" ",
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: "/criar-conta",
				className: "font-bold text-primary hover:underline",
				children: "Criar conta"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 98
		}, this),
		"data-tsd-source": "/src/routes/entrar.tsx:48:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
			onSubmit: submit,
			noValidate: true,
			className: "grid gap-4",
			"data-tsd-source": "/src/routes/entrar.tsx:60:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
					name: "email",
					label: "E-mail",
					type: "email",
					autoComplete: "email",
					placeholder: "seu@email.com",
					value: form.email,
					error: errors.email,
					onChange: (e) => update("email", e.target.value),
					"data-tsd-source": "/src/routes/entrar.tsx:61:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PasswordField, {
					name: "password",
					label: "Senha",
					autoComplete: "current-password",
					placeholder: "Sua senha",
					value: form.password,
					error: errors.password,
					onChange: (e) => update("password", e.target.value),
					"data-tsd-source": "/src/routes/entrar.tsx:62:9"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 9
				}, this),
				sent && /* @__PURE__ */ (void 0)(Notice, {
					"data-tsd-source": "/src/routes/entrar.tsx:63:18",
					children: "O acesso às contas estará disponível em breve. Enquanto isso, você pode comprar normalmente, sem conta."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 18
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					type: "submit",
					variant: "checkout",
					size: "xl",
					"data-tsd-source": "/src/routes/entrar.tsx:64:9",
					children: "Entrar"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 10
	}, this);
}
//#endregion
export { LoginPage as component };
