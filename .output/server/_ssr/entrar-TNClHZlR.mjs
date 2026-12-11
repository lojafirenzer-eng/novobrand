import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as Field, n as Button } from "./checkout-form-CH0r3Qtk.mjs";
import { a as emptyLogin, n as Notice, r as PasswordField, s as validateLogin, t as AccountShell } from "./account-form-BPl_RpW3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/entrar-TNClHZlR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountShell, {
		title: "Entrar",
		subtitle: "Acesse sua conta para ver seus pedidos.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Ainda não tem conta?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/criar-conta",
				className: "font-bold text-primary hover:underline",
				children: "Criar conta"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			noValidate: true,
			className: "grid gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					name: "email",
					label: "E-mail",
					type: "email",
					autoComplete: "email",
					placeholder: "seu@email.com",
					value: form.email,
					error: errors.email,
					onChange: (e) => update("email", e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordField, {
					name: "password",
					label: "Senha",
					autoComplete: "current-password",
					placeholder: "Sua senha",
					value: form.password,
					error: errors.password,
					onChange: (e) => update("password", e.target.value)
				}),
				sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "O acesso às contas estará disponível em breve. Enquanto isso, você pode comprar normalmente, sem conta." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "checkout",
					size: "xl",
					children: "Entrar"
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
