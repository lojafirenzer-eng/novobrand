import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { f as Field, n as Button } from "./checkout-form-CH0r3Qtk.mjs";
import { c as validateRegister, i as REGISTER_MASKS, n as Notice, o as emptyRegister, r as PasswordField, t as AccountShell } from "./account-form-BPl_RpW3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/criar-conta-CkA_CjlD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	const field = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value)
	});
	const password = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PasswordField, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountShell, {
		title: "Criar sua conta",
		subtitle: "Compre mais rápido e acompanhe seus pedidos em um só lugar.",
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			"Já tem conta?",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "/entrar",
				className: "font-bold text-primary hover:underline",
				children: "Entrar"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			noValidate: true,
			className: "grid gap-4",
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
				sent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, { children: "O cadastro de contas estará disponível em breve. Enquanto isso, você pode comprar normalmente, sem conta." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "checkout",
					size: "xl",
					children: "Criar conta"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-center text-xs text-muted-foreground",
					children: [
						"Ao criar sua conta, você concorda com os",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/termos-e-condicoes",
							className: "font-semibold text-primary hover:underline",
							children: "Termos"
						}),
						" ",
						"e a",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "/politica-de-privacidade",
							className: "font-semibold text-primary hover:underline",
							children: "Política de Privacidade"
						}),
						"."
					]
				})
			]
		})
	});
}
//#endregion
export { RegisterPage as component };
