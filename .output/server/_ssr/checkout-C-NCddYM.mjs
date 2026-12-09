import { i as __toESM } from "../_runtime.mjs";
import { s as threeDsParams, t as VIZZIONPAY_3DS_SDK } from "./vizzionpay-CAwTaQDH.mjs";
import { C as summarize, S as setQty, _ as loadCart, b as readTracking, c as SHIPPING_METHODS, d as findShippingMethod, f as formatBRL, m as isValidCep, n as COUPONS, o as MAX_INSTALLMENTS, p as getRecoveryVisitorId, r as DISPATCH_ORIGIN, s as PRODUCT_NAME, t as BUMP, v as markPurchaseCompletedLocally, w as thumb, x as saveCart, y as normalizeCoupon } from "./cart-BZ2RDuCO.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { C as Truck, D as cardForGateway, E as cardBrand, M as validateCard, N as validateIdentity, O as emptyCard, S as Trash2, T as Zap, _ as PixIcon, a as CheckoutFooter, b as StepCard, c as Copy, f as Field, g as Minus, h as MASKS, i as CheckCircle2, j as validateAddress, k as emptyForm, l as CreditCard, m as Lock, n as Button, o as CheckoutHeader, p as Loader2, r as CARD_MASKS, s as ChevronDown, t as ArrowLeft, v as Plus, w as X, x as Tag, y as ShoppingBag } from "./checkout-form-CqOjsayQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-C-NCddYM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$3 = "/app/applet/src/components/checkout/OrderSummary.tsx";
function SummaryBody({ summary: s, loading, coupon, recoveryOffer = null, paymentMethod = "pix", shippingOption = null, onQty, onCoupon, onRemoveRecovery }) {
	const [code, setCode] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const isCard = paymentMethod === "card";
	const apply = (e) => {
		e.preventDefault();
		const c = normalizeCoupon(code);
		if (!c) return setError("Cupom inválido.");
		setError("");
		setCode("");
		onCoupon(c);
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SummarySkeleton, { "data-tsd-source": "/src/components/checkout/OrderSummary.tsx:49:23" }, void 0, false, {
		fileName: _jsxFileName$3,
		lineNumber: 49,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:52:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: "divide-y divide-border",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:53:7",
				children: s.lines.map(({ kit, qty }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "flex items-start gap-2.5 py-3.5 first:pt-0 sm:gap-3 sm:py-4",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:55:11",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative shrink-0",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:56:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: thumb(kit.image),
								alt: "",
								width: "64",
								height: "64",
								className: "size-14 rounded-lg border border-border bg-primary-soft object-cover sm:size-16",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:57:15"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 57,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground sm:-right-2 sm:-top-2 sm:size-6 sm:text-xs",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:58:15",
								children: qty
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 58,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 56,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "min-w-0 flex-1",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:60:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-sm font-bold leading-tight sm:text-base",
									"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:61:15",
									children: PRODUCT_NAME
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 61,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs text-muted-foreground sm:text-sm",
									"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:62:15",
									children: [
										kit.title,
										" · ",
										kit.dose
									]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 62,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-2 inline-flex items-center rounded-lg border border-border",
									"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:65:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											className: "p-2 text-muted-foreground hover:text-primary sm:p-1.5",
											onClick: () => onQty(kit.id, qty - 1),
											"aria-label": qty === 1 ? `Remover ${kit.title}` : `Diminuir ${kit.title}`,
											"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:66:17",
											children: qty === 1 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trash2, {
												className: "size-4",
												"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:67:32"
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 67,
												columnNumber: 32
											}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Minus, {
												className: "size-4",
												"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:67:64"
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 67,
												columnNumber: 130
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 66,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "w-7 text-center text-sm font-bold tabular-nums",
											"aria-live": "polite",
											"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:69:17",
											children: qty
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 69,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											disabled: kit.id === "bump-1",
											className: "p-2 text-muted-foreground hover:text-primary disabled:opacity-30 sm:p-1.5",
											onClick: () => onQty(kit.id, qty + 1),
											"aria-label": `Aumentar ${kit.title}`,
											"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:70:17",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, {
												className: "size-4",
												"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:71:19"
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 71,
												columnNumber: 19
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName$3,
											lineNumber: 70,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 65,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 60,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "shrink-0 text-right tabular-nums",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:75:13",
							children: isCard ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm font-bold sm:text-base",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:77:17",
								children: formatBRL(kit.oldPrice * qty)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 77,
								columnNumber: 17
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs text-muted-foreground line-through",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:80:19",
								children: formatBRL(kit.oldPrice * qty)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 80,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-sm font-bold sm:text-base",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:81:19",
								children: formatBRL(kit.price * qty)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 81,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 79,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 75,
							columnNumber: 13
						}, this)
					]
				}, kit.id, true, {
					fileName: _jsxFileName$3,
					lineNumber: 55,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 53,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-4 border-t border-border pt-4",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:89:7",
				children: [isCard ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:91:11",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
							className: "text-foreground",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:92:13",
							children: "Cartão de crédito (preço cheio):"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 92,
							columnNumber: 13
						}, this),
						" descontos promocionais e cupons",
						recoveryOffer ? ` (${recoveryOffer.code})` : coupon ? ` (${coupon})` : "",
						" são válidos apenas no Pix."
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 91,
					columnNumber: 11
				}, this) : recoveryOffer ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "rounded-lg border border-success/30 bg-success-soft px-3 py-2.5 text-sm",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:95:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center justify-between gap-2",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:96:13",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex items-center gap-2 font-semibold text-success",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:97:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, {
								className: "size-4 shrink-0",
								"aria-hidden": "true",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:98:17"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 98,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:99:17",
								children: [
									recoveryOffer.code,
									" · ",
									recoveryOffer.discountPct,
									"% OFF"
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 99,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 97,
							columnNumber: 15
						}, this), onRemoveRecovery && /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: onRemoveRecovery,
							className: "text-muted-foreground hover:text-destructive",
							"aria-label": "Remover oferta especial",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:102:17",
							children: /* @__PURE__ */ (void 0)(X, {
								className: "size-4",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:108:19"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 108,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 102,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 96,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:112:13",
						children: [
							"Oferta exclusiva aplicada automaticamente (",
							recoveryOffer.campaignName,
							"). Não acumulável com outros cupons."
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 112,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 95,
					columnNumber: 11
				}, this) : coupon ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center justify-between rounded-lg bg-success-soft px-3 py-2 text-sm",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:117:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex items-center gap-2 font-semibold text-success",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:118:13",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, {
								className: "size-4",
								"aria-hidden": "true",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:119:15"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 119,
								columnNumber: 15
							}, this),
							" ",
							coupon,
							" · ",
							Math.round((COUPONS[coupon] || 0) * 100),
							"% OFF"
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 118,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						onClick: () => onCoupon(null),
						className: "text-muted-foreground hover:text-destructive",
						"aria-label": "Remover cupom",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:121:13",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, {
							className: "size-4",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:122:15"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 122,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 121,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 117,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: apply,
					className: "flex gap-2",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:126:11",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
							htmlFor: "co-coupon",
							className: "sr-only",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:127:13",
							children: "Cupom de desconto"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 127,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
							id: "co-coupon",
							className: "co-input h-11 uppercase",
							placeholder: "Cupom de desconto",
							value: code,
							onChange: (e) => setCode(e.target.value),
							"aria-invalid": error ? true : void 0,
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:128:13"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 128,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "submit",
							variant: "soft",
							className: "h-11 px-5",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:129:13",
							children: "Aplicar"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 129,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 126,
					columnNumber: 11
				}, this), !isCard && error && /* @__PURE__ */ (void 0)("p", {
					className: "mt-1 text-xs font-medium text-destructive",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:132:30",
					children: error
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 132,
					columnNumber: 30
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 89,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
				className: "mt-4 space-y-2 border-t border-border pt-4 text-sm tabular-nums",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:135:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex justify-between gap-2",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:136:9",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
							className: "text-muted-foreground",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:137:11",
							children: isCard ? "Subtotal (preço cheio)" : "Subtotal"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 137,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
							className: "font-semibold",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:138:11",
							children: formatBRL(s.subtotal)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 138,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 136,
						columnNumber: 9
					}, this),
					!isCard && s.discount > 0 && /* @__PURE__ */ (void 0)("div", {
						className: "flex justify-between gap-2 text-success",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:141:11",
						children: [/* @__PURE__ */ (void 0)("dt", {
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:142:13",
							children: "Desconto"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 142,
							columnNumber: 13
						}, this), /* @__PURE__ */ (void 0)("dd", {
							className: "font-semibold",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:143:13",
							children: ["- ", formatBRL(s.discount)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 143,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 141,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex justify-between gap-2",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:146:9",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
							className: "flex items-center gap-1.5 text-muted-foreground",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:147:11",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Truck, {
									className: "size-4 shrink-0",
									"aria-hidden": "true",
									"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:148:13"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 148,
									columnNumber: 13
								}, this),
								" ",
								shippingOption && s.shipping != null ? `Frete (${shippingOption.name})` : "Frete"
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 147,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
							className: "shrink-0 font-semibold",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:150:11",
							children: s.shipping != null ? s.shipping === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-success",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:152:34",
								children: "Grátis"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 152,
								columnNumber: 34
							}, this) : formatBRL(s.shipping) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-muted-foreground",
								"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:154:15",
								children: "Informe o CEP"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 154,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 150,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 146,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-baseline justify-between border-t border-border pt-3",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:158:9",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
							className: "text-base font-bold",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:159:11",
							children: "Total"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 159,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
							className: "text-xl font-extrabold text-primary sm:text-2xl",
							"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:160:11",
							children: formatBRL(s.total)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 160,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 158,
						columnNumber: 9
					}, this),
					!isCard && s.oldSubtotal > s.subtotal && /* @__PURE__ */ (void 0)("p", {
						className: "text-right text-xs font-semibold text-success",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:163:11",
						children: ["Você economiza ", formatBRL(s.oldSubtotal - s.subtotal + s.discount)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 163,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 135,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 52,
		columnNumber: 5
	}, this);
}
function SummarySkeleton() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "animate-pulse space-y-4",
		"aria-label": "Carregando resumo",
		role: "status",
		"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:172:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex gap-3",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:173:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "size-16 rounded-lg bg-muted",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:174:9"
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 174,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex-1 space-y-2 pt-1",
					"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:175:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-4 w-3/4 rounded bg-muted",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:176:11"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 176,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-3 w-1/2 rounded bg-muted",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:177:11"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 177,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 175,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 173,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "h-11 rounded-lg bg-muted",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:180:7"
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 180,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "space-y-2 border-t border-border pt-4",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:181:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-4 rounded bg-muted",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:182:9"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 182,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-4 rounded bg-muted",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:183:9"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 183,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "h-7 rounded bg-muted",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:184:9"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 184,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 181,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 172,
		columnNumber: 5
	}, this);
}
function OrderSummary(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("aside", {
		className: "co-card hidden p-6 lg:block",
		"aria-label": "Resumo do pedido",
		"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:192:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
			className: "mb-4 text-lg font-extrabold text-primary",
			"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:193:7",
			children: "Resumo do pedido"
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 193,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SummaryBody, { ...props }, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 194,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 192,
		columnNumber: 5
	}, this);
}
function MobileSummary(props) {
	const [open, setOpen] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "co-card overflow-hidden lg:hidden",
		"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:202:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			onClick: () => setOpen((o) => !o),
			"aria-expanded": open,
			className: "flex w-full items-center justify-between gap-2 px-4 py-3 text-left",
			"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:203:7",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex items-center gap-1.5 text-sm font-bold text-primary sm:gap-2 sm:text-base",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:204:9",
				children: [
					"Resumo do pedido",
					!props.loading && ` (${props.summary.count} ${props.summary.count === 1 ? "item" : "itens"})`,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
						className: `size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`,
						"aria-hidden": "true",
						"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:207:11"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 207,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 204,
				columnNumber: 9
			}, this), props.loading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "h-6 w-20 animate-pulse rounded bg-muted",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:209:26"
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 209,
				columnNumber: 26
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "shrink-0 text-base font-extrabold tabular-nums sm:text-lg",
				"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:209:89",
				children: formatBRL(props.summary.total)
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 209,
				columnNumber: 156
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 203,
			columnNumber: 7
		}, this), open && /* @__PURE__ */ (void 0)("div", {
			className: "border-t border-border p-3.5 sm:p-4",
			"data-tsd-source": "/src/components/checkout/OrderSummary.tsx:212:9",
			children: /* @__PURE__ */ (void 0)(SummaryBody, { ...props }, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 213,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 212,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 202,
		columnNumber: 5
	}, this);
}
var _jsxFileName$2 = "/app/applet/src/components/checkout/CardScreens.tsx";
function PaidScreen({ code, amount, email, transaction, onDone }) {
	(0, import_react.useEffect)(() => {
		if (!transaction) return;
		const twq = window.twq;
		if (typeof twq !== "function") return;
		try {
			if (sessionStorage.getItem(`ps_x_purchase_${transaction}`)) return;
			sessionStorage.setItem(`ps_x_purchase_${transaction}`, "1");
		} catch {}
		twq("event", "tw-rj2co-rj8vi", {
			value: amount,
			currency: "BRL",
			conversion_id: transaction,
			email_address: email || null
		});
	}, [
		transaction,
		amount,
		email
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-lg",
		"data-tsd-source": "/src/components/checkout/CardScreens.tsx:30:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "co-card p-6 text-center md:p-8",
			"data-tsd-source": "/src/components/checkout/CardScreens.tsx:31:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckCircle2, {
					className: "mx-auto size-14 text-success",
					"aria-hidden": "true",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:32:9"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 32,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-3 text-2xl font-extrabold text-primary",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:33:9",
					children: "Pagamento confirmado!"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 33,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-2 text-muted-foreground",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:34:9",
					children: [
						"Pedido ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
							className: "text-foreground",
							"data-tsd-source": "/src/components/checkout/CardScreens.tsx:35:18",
							children: code
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 35,
							columnNumber: 18
						}, this),
						" · ",
						formatBRL(amount)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 34,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-4 text-sm",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:37:9",
					children: [
						"Obrigado pela compra! Enviaremos os detalhes e o rastreio para ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
							"data-tsd-source": "/src/components/checkout/CardScreens.tsx:38:74",
							children: email || "seu e-mail"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 38,
							columnNumber: 74
						}, this),
						"."
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 37,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					variant: "checkout",
					size: "xl",
					className: "mt-6",
					onClick: onDone,
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:40:9",
					children: "Voltar para a loja"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 40,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 31,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 30,
		columnNumber: 5
	}, this);
}
function loadSdk() {
	const w = window;
	if (w.VizzionPay3DS) return Promise.resolve(w.VizzionPay3DS);
	return new Promise((resolve, reject) => {
		const el = document.createElement("script");
		el.src = VIZZIONPAY_3DS_SDK.src;
		el.integrity = VIZZIONPAY_3DS_SDK.integrity;
		el.crossOrigin = "anonymous";
		el.async = true;
		el.onload = () => w.VizzionPay3DS ? resolve(w.VizzionPay3DS) : reject(/* @__PURE__ */ new Error("sdk"));
		el.onerror = () => reject(/* @__PURE__ */ new Error("sdk"));
		document.head.appendChild(el);
	});
}
function ThreeDSScreen({ data, onResult }) {
	const [challenge, setChallenge] = (0, import_react.useState)(false);
	const [polling, setPolling] = (0, import_react.useState)(!data.auth);
	const resultRef = (0, import_react.useRef)(onResult);
	resultRef.current = onResult;
	(0, import_react.useEffect)(() => {
		if (!data.auth || !data.publicKey || !data.transaction) return;
		let sdk = null;
		let cancelled = false;
		loadSdk().then(async (Ctor) => {
			if (cancelled) return;
			sdk = new Ctor({
				transactionId: data.transaction,
				publicKey: data.publicKey,
				...data.auth
			});
			const r = await sdk.authenticate({ onChallenge: () => setChallenge(true) });
			if (cancelled) return;
			if (r?.status === "FAILED") resultRef.current("FAILED");
			else setPolling(true);
		}).catch(() => !cancelled && setPolling(true));
		return () => {
			cancelled = true;
			sdk?.destroy?.();
		};
	}, [
		data.auth,
		data.publicKey,
		data.transaction
	]);
	(0, import_react.useEffect)(() => {
		if (!polling || !data.transaction) return;
		let stop = false;
		const started = Date.now();
		const t = setInterval(async () => {
			try {
				const s = (await (await fetch(`/api/public/payment-status?id=${encodeURIComponent(data.transaction)}`)).json()).status;
				if (stop) return;
				if (s === "PAID") resultRef.current("PAID");
				else if (s === "FAILED" || s === "CANCELLED" || s === "REFUSED") resultRef.current("FAILED");
			} catch {}
			if (Date.now() - started > 6e5) resultRef.current("FAILED");
		}, 6e3);
		return () => {
			stop = true;
			clearInterval(t);
		};
	}, [polling, data.transaction]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-lg",
		"data-tsd-source": "/src/components/checkout/CardScreens.tsx:120:5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "co-card p-5 text-center md:p-6",
			"data-tsd-source": "/src/components/checkout/CardScreens.tsx:121:7",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lock, {
					className: "mx-auto size-9 text-primary",
					"aria-hidden": "true",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:122:9"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 122,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-2 text-xl font-extrabold text-primary",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:123:9",
					children: "Confirme a compra com seu banco"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 123,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:124:9",
					children: challenge ? "Siga as instruções do seu banco na janela que abriu ou no app do banco." : "Estamos verificando a segurança do seu cartão com o banco."
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 124,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
					"data-tsd-source": "/src/components/checkout/CardScreens.tsx:127:9",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Loader2, {
						className: "size-4 animate-spin",
						"aria-hidden": "true",
						"data-tsd-source": "/src/components/checkout/CardScreens.tsx:128:11"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 128,
						columnNumber: 11
					}, this), " Aguardando a confirmação do banco…"]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 127,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 121,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 120,
		columnNumber: 5
	}, this);
}
function getTtq() {
	return window.ttq;
}
function tikTokClickId() {
	try {
		return sessionStorage.getItem("ps-tiktok-ttclid") || "";
	} catch {
		return "";
	}
}
async function sha256Browser(input) {
	try {
		if (!globalThis.crypto?.subtle) return void 0;
		const buf = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
		return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
	} catch {
		return;
	}
}
async function identifyTikTokBrowser(customer) {
	const ttq = getTtq();
	if (!ttq?.identify) return;
	const cleanEmail = String(customer.email || "").trim().toLowerCase();
	let cleanPhone = String(customer.phone || "").replace(/\D/g, "");
	if (cleanPhone.length >= 10 && !cleanPhone.startsWith("55")) cleanPhone = "55" + cleanPhone;
	const cleanId = String(customer.externalId || "").replace(/\D/g, "");
	const [email, phone_number, external_id] = await Promise.all([
		cleanEmail.includes("@") ? sha256Browser(cleanEmail) : Promise.resolve(void 0),
		cleanPhone.length >= 12 ? sha256Browser(`+${cleanPhone}`) : Promise.resolve(void 0),
		cleanId.length >= 6 ? sha256Browser(cleanId) : Promise.resolve(void 0)
	]);
	const payload = {};
	if (email) payload.email = email;
	if (phone_number) payload.phone_number = phone_number;
	if (external_id) payload.external_id = external_id;
	if (Object.keys(payload).length > 0) ttq.identify(payload);
}
function trackTikTokBrowser(event, eventId, properties) {
	getTtq()?.track?.(event, properties, { event_id: eventId });
}
function trackPixGenerated(result, properties) {
	if (!result.transaction || !result.pix || typeof result.amount !== "number") return;
	trackTikTokBrowser("Purchase", `pix-${result.transaction}`, {
		...properties,
		value: result.amount
	});
}
function trackCardPaid(result, properties) {
	const id = result.transaction || result.code;
	if (!id || typeof result.amount !== "number") return;
	trackTikTokBrowser("Purchase", `card-${id}`, {
		...properties,
		value: result.amount
	});
}
var _jsxFileName$1 = "/app/applet/src/components/checkout/PixScreen.tsx";
function PixScreen({ pix, onDone }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)(pix.status || "PENDING");
	const paid = status === "PAID";
	const cancelled = status === "CANCELLED";
	(0, import_react.useEffect)(() => {
		const id = pix.transaction;
		const twq = window.twq;
		if (!id || typeof twq !== "function") return;
		try {
			if (sessionStorage.getItem(`ps_x_purchase_${id}`)) return;
			sessionStorage.setItem(`ps_x_purchase_${id}`, "1");
		} catch {}
		twq("event", "tw-rj2co-rj8vi", {
			value: pix.amount,
			currency: "BRL",
			conversion_id: id,
			email_address: pix.email || null
		});
	}, [
		pix.transaction,
		pix.amount,
		pix.email
	]);
	(0, import_react.useEffect)(() => {
		const id = pix.transaction;
		if (!paid || !id) return;
		try {
			if (sessionStorage.getItem(`ps_tt_purchase_paid_${id}`)) return;
			sessionStorage.setItem(`ps_tt_purchase_paid_${id}`, "1");
		} catch {}
		identifyTikTokBrowser({ email: pix.email });
		trackTikTokBrowser("Purchase", `pix-${id}`, {
			currency: "BRL",
			value: pix.amount,
			contents: pix.contents && pix.contents.length ? pix.contents : [{
				content_id: "croca-leite",
				content_type: "product",
				content_name: "Crocá (250 g)",
				price: pix.amount,
				quantity: 1
			}]
		});
	}, [
		paid,
		pix.transaction,
		pix.amount,
		pix.email,
		pix.contents
	]);
	(0, import_react.useEffect)(() => {
		const transaction = pix.transaction;
		if (!transaction || paid || cancelled) return;
		let stop = false;
		const check = async () => {
			try {
				const data = await (await fetch(`/api/public/payment-status?id=${encodeURIComponent(transaction)}`)).json();
				if (!stop && data.status) setStatus(data.status);
			} catch {}
		};
		const t = setInterval(check, 1e4);
		return () => {
			stop = true;
			clearInterval(t);
		};
	}, [
		pix.transaction,
		paid,
		cancelled
	]);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(pix.pix);
		} catch {
			document.getElementById("co-pix-code")?.select();
			document.execCommand?.("copy");
		}
		setCopied(true);
		setTimeout(() => setCopied(false), 2500);
	};
	if (paid) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaidScreen, {
		code: pix.code,
		amount: pix.amount,
		email: pix.email,
		transaction: pix.transaction ?? null,
		onDone,
		"data-tsd-source": "/src/components/checkout/PixScreen.tsx:88:20"
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 88,
		columnNumber: 20
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "mx-auto max-w-lg",
		"data-tsd-source": "/src/components/checkout/PixScreen.tsx:91:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "co-card p-6 text-center md:p-8",
				"data-tsd-source": "/src/components/checkout/PixScreen.tsx:92:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckCircle2, {
						className: "mx-auto size-12 text-success",
						"aria-hidden": "true",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:93:9"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 93,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
						className: "mt-3 text-2xl font-extrabold text-primary",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:94:9",
						children: "Pedido criado!"
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 94,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-1 text-muted-foreground",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:95:9",
						children: [
							"Pedido ",
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
								className: "text-foreground",
								"data-tsd-source": "/src/components/checkout/PixScreen.tsx:96:18",
								children: pix.code
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 96,
								columnNumber: 18
							}, this),
							". Pague o Pix para confirmar."
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 95,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-4 text-4xl font-extrabold",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:98:9",
						children: formatBRL(pix.amount)
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 98,
						columnNumber: 9
					}, this),
					cancelled ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						role: "alert",
						className: "mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:101:11",
						children: "Este Pix expirou. Volte à loja para gerar um novo."
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 101,
						columnNumber: 11
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
						pix.qrImage ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							src: pix.qrImage,
							alt: "QR Code do Pix",
							width: "224",
							height: "224",
							className: "mx-auto mt-6 size-56 rounded-xl border border-border bg-surface p-3",
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:107:15"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 107,
							columnNumber: 15
						}, this) : pix.qrSvg ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "co-qr mx-auto mt-6 w-56 rounded-xl border border-border bg-surface p-3",
							"aria-label": "QR Code do Pix",
							dangerouslySetInnerHTML: { __html: pix.qrSvg },
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:109:15"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 109,
							columnNumber: 15
						}, this) : null,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
							htmlFor: "co-pix-code",
							className: "mt-6 block text-left text-sm font-semibold",
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:112:13",
							children: "Pix Copia e Cola"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 112,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("textarea", {
							id: "co-pix-code",
							readOnly: true,
							rows: 3,
							value: pix.pix,
							className: "co-input mt-1.5 h-auto resize-none py-2 font-mono text-xs",
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:113:13"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 113,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "pay",
							size: "xl",
							className: "mt-3",
							onClick: copy,
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:114:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Copy, {
									"aria-hidden": "true",
									"data-tsd-source": "/src/components/checkout/PixScreen.tsx:115:15"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 115,
									columnNumber: 15
								}, this),
								" ",
								copied ? "Código copiado!" : "Copiar código Pix"
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 114,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:118:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Loader2, {
								className: "size-4 animate-spin",
								"aria-hidden": "true",
								"data-tsd-source": "/src/components/checkout/PixScreen.tsx:119:15"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 119,
								columnNumber: 15
							}, this), " Aguardando o pagamento…"]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 118,
							columnNumber: 13
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 105,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", {
						className: "mt-6 space-y-2 text-left text-sm",
						"data-tsd-source": "/src/components/checkout/PixScreen.tsx:124:9",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
								"Abra o app do seu banco e escolha ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
									"data-tsd-source": "/src/components/checkout/PixScreen.tsx:126:49",
									children: "Pix"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 126,
									columnNumber: 49
								}, this),
								"."
							] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 126,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
								"Escaneie o QR Code ou cole o código ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
									"data-tsd-source": "/src/components/checkout/PixScreen.tsx:127:51",
									children: "Pix Copia e Cola"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 127,
									columnNumber: 51
								}, this),
								"."
							] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 127,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
								"Confirme o pagamento. Esta tela atualiza sozinha e a confirmação chega em ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
									"data-tsd-source": "/src/components/checkout/PixScreen.tsx:128:89",
									children: pix.email || "seu e-mail"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 128,
									columnNumber: 89
								}, this),
								"."
							] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 128,
								columnNumber: 13
							}, this)
						].map((t, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
							className: "flex gap-3",
							"data-tsd-source": "/src/components/checkout/PixScreen.tsx:130:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "co-step-badge size-6 text-xs",
								"data-tsd-source": "/src/components/checkout/PixScreen.tsx:131:15",
								children: i + 1
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 131,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "pt-0.5",
								"data-tsd-source": "/src/components/checkout/PixScreen.tsx:132:15",
								children: t
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 132,
								columnNumber: 15
							}, this)]
						}, i, true, {
							fileName: _jsxFileName$1,
							lineNumber: 130,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 124,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 92,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
				"data-tsd-source": "/src/components/checkout/PixScreen.tsx:137:7",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PixIcon, {
					className: "size-4 text-success",
					"data-tsd-source": "/src/components/checkout/PixScreen.tsx:138:9"
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 138,
					columnNumber: 9
				}, this), " Aprovação imediata após o pagamento"]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 137,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
				variant: "link",
				className: "mx-auto mt-2 flex",
				onClick: onDone,
				"data-tsd-source": "/src/components/checkout/PixScreen.tsx:140:7",
				children: "Voltar para a loja"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 140,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 91,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/routes/checkout.tsx?tsr-split=component";
var FORM_KEY = "ps-checkout-form-v1";
var SHIPPING_KEY = "ps-checkout-shipping-v1";
function CheckoutPage() {
	const [cart, setCart] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [shippingMethod, setShippingMethod] = (0, import_react.useState)("correios-gratis");
	const [step, setStep] = (0, import_react.useState)(1);
	const [completed, setCompleted] = (0, import_react.useState)(0);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [payError, setPayError] = (0, import_react.useState)("");
	const [method, setMethod] = (0, import_react.useState)("pix");
	const [installments, setInstallments] = (0, import_react.useState)(MAX_INSTALLMENTS);
	const [card, setCard] = (0, import_react.useState)(emptyCard);
	const [cardErrors, setCardErrors] = (0, import_react.useState)({});
	const [threeDS, setThreeDS] = (0, import_react.useState)(null);
	const [done, setDone] = (0, import_react.useState)(null);
	const [validatedRecovery, setValidatedRecovery] = (0, import_react.useState)(null);
	const lastCep = (0, import_react.useRef)("");
	const recoveryStartedFired = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const c = loadCart();
		setCart(c);
		try {
			const saved = JSON.parse(sessionStorage.getItem(FORM_KEY) || "{}");
			const initialZip = saved.zipcode || (c.cep ? MASKS.zipcode?.(c.cep) ?? c.cep : "");
			setForm({
				...emptyForm,
				...saved,
				zipcode: initialZip
			});
			const savedShip = sessionStorage.getItem(SHIPPING_KEY);
			if (savedShip && findShippingMethod(savedShip)) setShippingMethod(savedShip);
			if (initialZip && isValidCep(initialZip) && !saved.city) {
				const cleanCep = initialZip.replace(/\D/g, "");
				lastCep.current = cleanCep;
				fetch(`https://viacep.com.br/ws/${cleanCep}/json/`).then((r) => r.json()).then((a) => {
					if (!a || a.erro) return;
					setForm((f) => ({
						...f,
						street: f.street || a.logradouro || "",
						district: f.district || a.bairro || "",
						city: f.city || a.localidade || "",
						state: f.state || a.uf || ""
					}));
				}).catch(() => {});
			}
		} catch {}
		readTracking();
	}, []);
	(0, import_react.useEffect)(() => {
		if (cart) saveCart(cart);
	}, [cart]);
	const recoveryTokenKey = cart?.recovery?.token ?? "";
	const itemsSignature = (cart?.items ?? []).map((i) => `${i.id}:${i.qty}`).join(",");
	(0, import_react.useEffect)(() => {
		if (!cart || !recoveryTokenKey || cart.items.length === 0) {
			setValidatedRecovery(null);
			return;
		}
		let cancelled = false;
		fetch("/api/public/recovery/validate", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				token: recoveryTokenKey,
				method: "pix",
				items: cart.items
			})
		}).then((r) => r.json()).then((res) => {
			if (cancelled) return;
			if (res && res.valid === true) setValidatedRecovery({
				token: recoveryTokenKey,
				tokenId: String(res.tokenId || ""),
				code: String(res.code || ""),
				campaignId: String(res.campaignId || ""),
				campaignName: String(res.campaignName || "Oferta especial"),
				discountPct: Number(res.discountPct || 0),
				discountBrl: Number(res.discountBrl || 0)
			});
			else {
				setValidatedRecovery(null);
				setCart((prev) => prev && prev.recovery ? {
					...prev,
					recovery: null
				} : prev);
			}
		}).catch(() => {
			if (!cancelled) setValidatedRecovery(null);
		});
		return () => {
			cancelled = true;
		};
	}, [recoveryTokenKey, itemsSignature]);
	(0, import_react.useEffect)(() => {
		if (!cart || recoveryStartedFired.current || !cart.items.some((i) => i.id !== BUMP.id)) return;
		recoveryStartedFired.current = true;
		const baseSummary = summarize(cart.items, {
			coupon: cart.coupon,
			cep: cart.cep,
			method: "pix",
			shippingMethod
		});
		const visitorId = getRecoveryVisitorId();
		const sessionId = (() => {
			try {
				let sid = sessionStorage.getItem("croca-recovery-sid-v1");
				if (!sid) {
					sid = `s_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
					sessionStorage.setItem("croca-recovery-sid-v1", sid);
				}
				return sid;
			} catch {
				return `s_${Date.now().toString(36)}`;
			}
		})();
		fetch("/api/public/recovery/events", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				event: "checkout_started",
				visitorId,
				sessionId,
				campaignId: cart.recovery?.campaignId ?? null,
				tokenId: cart.recovery?.tokenId ?? null,
				cartValueBrl: baseSummary.subtotal,
				itemCount: baseSummary.count,
				device: window.innerWidth < 768 ? "mobile" : "desktop",
				path: "/checkout"
			})
		}).catch(() => {});
	}, [cart, shippingMethod]);
	const tikTokFired = (0, import_react.useRef)(false);
	const addPaymentInfoFired = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!cart || tikTokFired.current || !cart.items.some((i) => i.id !== BUMP.id)) return;
		tikTokFired.current = true;
		const eventId = crypto.randomUUID();
		const s = summarize(cart.items, {
			coupon: cart.coupon,
			cep: cart.cep,
			method: "pix",
			shippingMethod
		});
		trackTikTokBrowser("InitiateCheckout", eventId, {
			currency: "BRL",
			value: s.total,
			contents: s.lines.map((l) => ({
				content_id: l.id,
				content_type: "product",
				content_name: `Crocá (${l.kit.title} · ${l.kit.dose})`,
				price: l.kit.price,
				quantity: l.qty
			}))
		});
		fetch("/api/public/tiktok-checkout", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				event: "InitiateCheckout",
				eventId,
				method: "pix",
				shippingMethod,
				items: cart.items,
				coupon: cart.coupon,
				cep: cart.cep,
				ttclid: tikTokClickId()
			})
		}).catch(() => {});
	}, [cart, shippingMethod]);
	const xFired = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!cart || xFired.current) return;
		const twq = window.twq;
		if (typeof twq !== "function") return;
		xFired.current = true;
		const s = summarize(cart.items, {
			coupon: cart.coupon,
			cep: cart.cep
		});
		twq("event", "tw-rj2co-rjegc", {
			value: s.total > 0 ? s.total : null,
			currency: "BRL",
			contents: s.lines.map((l) => ({
				content_id: l.id,
				num_items: l.qty
			}))
		});
	}, [cart]);
	(0, import_react.useEffect)(() => {
		try {
			sessionStorage.setItem(FORM_KEY, JSON.stringify(form));
		} catch {}
	}, [form]);
	(0, import_react.useEffect)(() => {
		try {
			sessionStorage.setItem(SHIPPING_KEY, shippingMethod);
		} catch {}
	}, [shippingMethod]);
	const loading = cart === null;
	const finishCard = (0, import_react.useCallback)((code, amount, transaction) => {
		const cardLines = summarize(cart?.items ?? [], {
			coupon: null,
			cep: form.zipcode,
			method: "card",
			shippingMethod
		}).lines;
		identifyTikTokBrowser({
			email: form.email,
			phone: form.phone,
			externalId: form.document
		});
		trackCardPaid({
			transaction,
			code,
			amount
		}, {
			currency: "BRL",
			value: amount,
			contents: cardLines.map((l) => ({
				content_id: l.id,
				content_type: "product",
				content_name: `Crocá (${l.kit.title} · ${l.kit.dose})`,
				price: l.kit.oldPrice,
				quantity: l.qty
			}))
		});
		markPurchaseCompletedLocally(code);
		setThreeDS(null);
		setCard(emptyCard);
		setValidatedRecovery(null);
		setCart({
			items: [],
			coupon: null,
			cep: "",
			pix: null,
			recovery: null
		});
		setDone({
			code,
			amount,
			email: form.email.trim(),
			transaction
		});
		window.scrollTo({ top: 0 });
	}, [
		cart?.items,
		form.document,
		form.email,
		form.phone,
		form.zipcode,
		shippingMethod
	]);
	const onThreeDSResult = (0, import_react.useCallback)((status) => {
		if (!threeDS) return;
		if (status === "PAID") return finishCard(threeDS.code, threeDS.amount, threeDS.transaction);
		setThreeDS(null);
		setPayError("O banco não confirmou o pagamento. Tente novamente, use outro cartão ou pague com Pix.");
	}, [threeDS, finishCard]);
	if (done) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shell, {
		"data-tsd-source": "/src/routes/checkout.tsx:291:7",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PaidScreen, {
			code: done.code,
			amount: done.amount,
			email: done.email,
			transaction: done.transaction,
			onDone: () => window.location.href = "/",
			"data-tsd-source": "/src/routes/checkout.tsx:292:9"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 313,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 312,
		columnNumber: 12
	}, this);
	if (threeDS) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shell, {
		"data-tsd-source": "/src/routes/checkout.tsx:299:7",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ThreeDSScreen, {
			data: threeDS,
			onResult: onThreeDSResult,
			"data-tsd-source": "/src/routes/checkout.tsx:300:9"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 318,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 317,
		columnNumber: 12
	}, this);
	if (cart && cart.pix && cart.items.length === 0) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shell, {
		"data-tsd-source": "/src/routes/checkout.tsx:307:7",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PixScreen, {
			pix: cart.pix,
			onDone: () => {
				saveCart({
					...cart,
					pix: null
				});
				window.location.href = "/";
			},
			"data-tsd-source": "/src/routes/checkout.tsx:308:9"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 323,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 322,
		columnNumber: 12
	}, this);
	if (cart && !cart.items.some((i) => i.id !== BUMP.id)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shell, {
		"data-tsd-source": "/src/routes/checkout.tsx:321:7",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "co-card mx-auto max-w-md p-8 text-center",
			"data-tsd-source": "/src/routes/checkout.tsx:322:9",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, {
					className: "mx-auto size-10 text-primary",
					"aria-hidden": "true",
					"data-tsd-source": "/src/routes/checkout.tsx:323:11"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 335,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-3 text-2xl font-extrabold text-primary",
					"data-tsd-source": "/src/routes/checkout.tsx:324:11",
					children: "Seu carrinho está vazio"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 336,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-muted-foreground",
					"data-tsd-source": "/src/routes/checkout.tsx:325:11",
					children: "Escolha seu sabor Crocá para continuar."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 337,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					asChild: true,
					variant: "checkout",
					size: "xl",
					className: "mt-6",
					"data-tsd-source": "/src/routes/checkout.tsx:326:11",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						"data-tsd-source": "/src/routes/checkout.tsx:327:13",
						children: "Ver produtos"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 339,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 338,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 334,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 333,
		columnNumber: 12
	}, this);
	const selectedShipping = findShippingMethod(shippingMethod) ?? SHIPPING_METHODS[0];
	if (!selectedShipping) return null;
	const activeCep = isValidCep(form.zipcode) ? form.zipcode.replace(/\D/g, "") : cart?.cep ?? "";
	const rawPixSummary = summarize(cart?.items ?? [], {
		coupon: validatedRecovery ? null : cart?.coupon ?? null,
		cep: activeCep,
		method: "pix",
		shippingMethod
	});
	const pixSummary = validatedRecovery ? (() => {
		const discount = Math.min(rawPixSummary.subtotal, Math.round(validatedRecovery.discountBrl * 100) / 100);
		const total = Math.round(Math.max(0, rawPixSummary.subtotal - discount + (rawPixSummary.shipping || 0)) * 100) / 100;
		return {
			...rawPixSummary,
			discount,
			total,
			installment: Math.round(total / MAX_INSTALLMENTS * 100) / 100
		};
	})() : rawPixSummary;
	const cardSummary = summarize(cart?.items ?? [], {
		coupon: null,
		cep: activeCep,
		method: "card",
		shippingMethod
	});
	const summary = method === "card" ? cardSummary : pixSummary;
	const pixSavings = Math.max(0, Math.round((cardSummary.total - pixSummary.total) * 100) / 100);
	const hasBump = !!cart?.items.some((i) => i.id === BUMP.id);
	const toggleBump = () => setCart((c) => c ? {
		...c,
		items: hasBump ? c.items.filter((i) => i.id !== BUMP.id) : [...c.items, {
			id: BUMP.id,
			qty: 1
		}]
	} : c);
	const update = (name, raw) => {
		const value = MASKS[name]?.(raw) ?? raw;
		setForm((f) => ({
			...f,
			[name]: value
		}));
		if (errors[name]) setErrors((e) => ({
			...e,
			[name]: void 0
		}));
		if (name === "zipcode") onCep(value);
	};
	async function onCep(value) {
		const cep = value.replace(/\D/g, "");
		setCart((c) => c ? {
			...c,
			cep: isValidCep(cep) ? cep : ""
		} : c);
		if (!isValidCep(cep) || cep === lastCep.current) return;
		lastCep.current = cep;
		try {
			const a = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
			if (a.erro) {
				setErrors((e) => ({
					...e,
					zipcode: "CEP não encontrado. Confira os números."
				}));
				return;
			}
			setForm((f) => ({
				...f,
				street: f.street || a.logradouro || "",
				district: f.district || a.bairro || "",
				city: f.city || a.localidade || "",
				state: f.state || a.uf || ""
			}));
			setTimeout(() => document.getElementById(a.logradouro ? "co-number" : "co-street")?.focus(), 0);
		} catch {}
	}
	const stateOf = (n) => n === step ? "open" : n <= completed ? "done" : "locked";
	const go = (n) => {
		setPayError("");
		setStep(n);
	};
	const fireAddPaymentInfo = (activeMethod = method) => {
		if (!cart || addPaymentInfoFired.current) return;
		addPaymentInfoFired.current = true;
		const eventId = crypto.randomUUID();
		const s = activeMethod === "card" ? cardSummary : pixSummary;
		const properties = {
			currency: "BRL",
			value: s.total,
			contents: s.lines.map((l) => ({
				content_id: l.id,
				content_type: "product",
				content_name: `Crocá (${l.kit.title} · ${l.kit.dose})`,
				price: activeMethod === "card" ? l.kit.oldPrice : l.kit.price,
				quantity: l.qty
			}))
		};
		identifyTikTokBrowser({
			email: form.email,
			phone: form.phone,
			externalId: form.document
		});
		trackTikTokBrowser("AddPaymentInfo", eventId, properties);
		fetch("/api/public/tiktok-checkout", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				event: "AddPaymentInfo",
				eventId,
				method: activeMethod,
				shippingMethod,
				items: cart.items,
				coupon: activeMethod === "card" ? null : cart.coupon,
				cep: activeCep,
				ttclid: tikTokClickId(),
				customer: {
					email: form.email.trim(),
					phone: form.phone,
					document: form.document
				}
			})
		}).catch(() => {});
	};
	const submitIdentity = (e) => {
		e.preventDefault();
		const errs = validateIdentity(form);
		setErrors(errs);
		if (Object.keys(errs).length) return focusFirst(errs);
		identifyTikTokBrowser({
			email: form.email,
			phone: form.phone,
			externalId: form.document
		});
		setCompleted((c) => c < 1 ? 1 : c);
		if (completed >= 2) fireAddPaymentInfo(method);
		go(completed >= 2 ? 3 : 2);
	};
	const submitAddress = (e) => {
		e.preventDefault();
		const errs = validateAddress(form);
		setErrors(errs);
		if (Object.keys(errs).length) return focusFirst(errs);
		setCompleted(2);
		fireAddPaymentInfo(method);
		go(3);
	};
	async function pay() {
		if (submitting || !cart) return;
		const idErrs = validateIdentity(form);
		const addrErrs = validateAddress(form);
		if (Object.keys(idErrs).length || Object.keys(addrErrs).length) {
			setErrors({
				...idErrs,
				...addrErrs
			});
			go(Object.keys(idErrs).length ? 1 : 2);
			return;
		}
		if (method === "card") {
			const errs = validateCard(card);
			setCardErrors(errs);
			const first = Object.keys(errs)[0];
			if (first) {
				setTimeout(() => document.getElementById(`co-card-${first}`)?.focus(), 0);
				return;
			}
		}
		setSubmitting(true);
		setPayError("");
		try {
			const res = await fetch("/api/public/payment", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					method,
					shippingMethod,
					installments: method === "card" ? installments : 1,
					items: cart.items,
					coupon: method === "card" || validatedRecovery ? null : cart.coupon,
					recovery: {
						...method === "pix" && validatedRecovery ? { token: validatedRecovery.token } : {},
						visitorId: getRecoveryVisitorId()
					},
					customer: {
						name: form.name.trim(),
						email: form.email.trim(),
						document: form.document,
						phone: form.phone
					},
					address: {
						zipcode: form.zipcode,
						street: form.street.trim(),
						number: form.number.trim(),
						complement: form.complement.trim(),
						district: form.district.trim(),
						city: form.city.trim(),
						state: form.state.trim()
					},
					tracking: {
						...readTracking(),
						ttclid: tikTokClickId()
					},
					...method === "card" ? {
						card: cardForGateway(card),
						device: {
							http_browser_language: navigator.language,
							http_browser_color_depth: screen.colorDepth,
							http_browser_screen_height: screen.height,
							http_browser_screen_width: screen.width,
							http_browser_time_difference: -(/* @__PURE__ */ new Date()).getTimezoneOffset(),
							http_browser_java_enabled: false,
							http_browser_javascript_enabled: true
						}
					} : {}
				})
			});
			const data = await res.json().catch(() => ({}));
			if (method === "card") {
				if (!res.ok) throw new Error(data.error || "Não foi possível processar o cartão agora. Tente novamente.");
				if (data.status === "PAID") return finishCard(data.code, data.amount, data.transaction ?? null);
				if (data.status === "PENDING_3DS" || data.status === "PENDING") {
					const publicKey = typeof data.threeDS?.publicKey === "string" ? data.threeDS.publicKey : void 0;
					const auth = publicKey ? threeDsParams(cardForGateway(card), {
						zipcode: form.zipcode,
						street: form.street.trim(),
						number: form.number.trim(),
						complement: form.complement.trim(),
						district: form.district.trim(),
						city: form.city.trim(),
						state: form.state.trim()
					}, {
						name: form.name.trim(),
						email: form.email.trim(),
						document: form.document,
						phone: form.phone
					}) : void 0;
					setThreeDS({
						transaction: data.transaction,
						publicKey,
						auth,
						code: data.code,
						amount: data.amount
					});
					window.scrollTo({ top: 0 });
					return;
				}
				throw new Error("Não foi possível processar o cartão agora. Tente novamente.");
			}
			if (!res.ok || !data.pix) throw new Error(data.error || "Não foi possível concluir o pagamento agora. Tente novamente.");
			const pixContents = pixSummary.lines.map((l) => ({
				content_id: l.id,
				content_type: "product",
				content_name: `Crocá (${l.kit.title} · ${l.kit.dose})`,
				price: l.kit.price,
				quantity: l.qty
			}));
			identifyTikTokBrowser({
				email: form.email,
				phone: form.phone,
				externalId: form.document
			});
			trackPixGenerated(data, {
				currency: "BRL",
				value: data.amount,
				contents: pixContents
			});
			markPurchaseCompletedLocally(data.code);
			setValidatedRecovery(null);
			setCart({
				items: [],
				coupon: null,
				cep: "",
				pix: {
					...data,
					email: form.email.trim(),
					contents: pixContents,
					createdAt: Date.now()
				},
				recovery: null
			});
			window.scrollTo({ top: 0 });
		} catch (err) {
			setPayError(err instanceof Error ? err.message : "Não foi possível concluir o pagamento agora. Tente novamente.");
		} finally {
			setSubmitting(false);
		}
	}
	const summaryProps = {
		summary,
		loading,
		coupon: validatedRecovery ? null : cart?.coupon ?? null,
		recoveryOffer: validatedRecovery,
		paymentMethod: method,
		shippingOption: isValidCep(activeCep) ? selectedShipping : null,
		onQty: (id, qty) => setCart((c) => c ? {
			...c,
			items: setQty(c.items, id, qty)
		} : c),
		onCoupon: (code) => {
			if (code) setValidatedRecovery(null);
			setCart((c) => c ? {
				...c,
				coupon: code ?? "",
				recovery: code ? null : c.recovery ?? null
			} : c);
		},
		onRemoveRecovery: () => {
			setValidatedRecovery(null);
			setCart((c) => c ? {
				...c,
				recovery: null
			} : c);
		}
	};
	const updateCard = (name, raw) => {
		setCard((c) => ({
			...c,
			[name]: CARD_MASKS[name]?.(raw) ?? raw
		}));
		if (cardErrors[name]) setCardErrors((e) => ({
			...e,
			[name]: void 0
		}));
	};
	const cardField = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		...extra,
		name: `card-${name}`,
		label,
		value: card[name],
		error: cardErrors[name],
		onChange: (e) => updateCard(name, e.target.value),
		"data-tsd-source": "/src/routes/checkout.tsx:585:5"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 683,
		columnNumber: 119
	}, this);
	const brand = cardBrand(card.number);
	const field = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value),
		"data-tsd-source": "/src/routes/checkout.tsx:590:5"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 685,
		columnNumber: 119
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shell, {
		"data-tsd-source": "/src/routes/checkout.tsx:594:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mb-3.5 flex items-center justify-between sm:mb-5",
			"data-tsd-source": "/src/routes/checkout.tsx:595:7",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: "/",
				className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary sm:text-sm",
				"data-tsd-source": "/src/routes/checkout.tsx:596:9",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, {
					className: "size-4",
					"aria-hidden": "true",
					"data-tsd-source": "/src/routes/checkout.tsx:597:11"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 689,
					columnNumber: 11
				}, this), " Continuar comprando"]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 688,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 687,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8",
			"data-tsd-source": "/src/routes/checkout.tsx:601:7",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "space-y-3.5 sm:space-y-4",
				"data-tsd-source": "/src/routes/checkout.tsx:602:9",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StepCard, {
						number: 1,
						title: "Identificação",
						hint: "Usaremos seu e-mail e celular para enviar a confirmação do pedido.",
						state: stateOf(1),
						onEdit: () => go(1),
						summary: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "font-semibold",
							children: form.name
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 696,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-muted-foreground",
							children: [
								form.email,
								" · ",
								form.phone
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 697,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 695,
							columnNumber: 177
						}, this),
						"data-tsd-source": "/src/routes/checkout.tsx:603:11",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
							onSubmit: submitIdentity,
							noValidate: true,
							className: "grid gap-3.5 sm:grid-cols-2 sm:gap-4",
							"data-tsd-source": "/src/routes/checkout.tsx:617:13",
							children: [
								field("name", "Nome completo", {
									autoComplete: "name",
									className: "sm:col-span-2",
									placeholder: "Seu nome e sobrenome"
								}),
								field("email", "E-mail", {
									type: "email",
									autoComplete: "email",
									className: "sm:col-span-2",
									placeholder: "seu@email.com"
								}),
								field("document", "CPF", {
									inputMode: "numeric",
									placeholder: "000.000.000-00"
								}),
								field("phone", "Celular / WhatsApp", {
									type: "tel",
									autoComplete: "tel-national",
									placeholder: "(11) 99999-9999"
								}),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									type: "submit",
									variant: "checkout",
									size: "xl",
									className: "sm:col-span-2",
									disabled: loading,
									"data-tsd-source": "/src/routes/checkout.tsx:622:15",
									children: "Continuar"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 721,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 700,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 695,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StepCard, {
						number: 2,
						title: "Entrega",
						hint: "Informe o CEP para preencher o endereço automaticamente.",
						state: stateOf(2),
						onEdit: () => go(2),
						summary: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "font-semibold",
								children: [
									form.street,
									", ",
									form.number,
									form.complement ? ` – ${form.complement}` : ""
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 728,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-muted-foreground",
								children: [
									form.district,
									", ",
									form.city,
									" - ",
									form.state,
									" · CEP ",
									form.zipcode
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 732,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-1 text-xs font-semibold text-primary",
								children: [
									selectedShipping.name,
									" (",
									selectedShipping.eta,
									") · ",
									selectedShipping.price === 0 ? "Grátis" : formatBRL(selectedShipping.price),
									" · Despacho de ",
									DISPATCH_ORIGIN
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 735,
								columnNumber: 17
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 727,
							columnNumber: 161
						}, this),
						"data-tsd-source": "/src/routes/checkout.tsx:628:11",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
							onSubmit: submitAddress,
							noValidate: true,
							className: "grid grid-cols-6 gap-3 sm:gap-4",
							"data-tsd-source": "/src/routes/checkout.tsx:649:13",
							children: [
								field("zipcode", "CEP", {
									inputMode: "numeric",
									autoComplete: "postal-code",
									placeholder: "00000-000",
									className: "col-span-6 sm:col-span-3"
								}),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "col-span-6 -mt-1.5 flex items-center sm:col-span-3 sm:mt-0 sm:items-end sm:pb-3",
									"data-tsd-source": "/src/routes/checkout.tsx:651:15",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
										href: "https://buscacepinter.correios.com.br/app/endereco/index.php",
										target: "_blank",
										rel: "noreferrer",
										className: "text-xs font-semibold text-primary hover:underline sm:text-sm",
										"data-tsd-source": "/src/routes/checkout.tsx:652:17",
										children: "Não sei meu CEP"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 747,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 746,
									columnNumber: 15
								}, this),
								field("street", "Rua / Avenida", {
									autoComplete: "address-line1",
									className: "col-span-6 sm:col-span-4"
								}),
								field("number", "Número", {
									inputMode: "numeric",
									className: "col-span-3 sm:col-span-2"
								}),
								field("complement", "Complemento", {
									autoComplete: "address-line2",
									className: "col-span-3 sm:col-span-6",
									placeholder: "Opcional: apto, bloco"
								}),
								field("district", "Bairro", { className: "col-span-6 sm:col-span-2" }),
								field("city", "Cidade", {
									autoComplete: "address-level2",
									className: "col-span-4 sm:col-span-3"
								}),
								field("state", "UF", {
									autoComplete: "address-level1",
									placeholder: "SP",
									className: "col-span-2 sm:col-span-1"
								}),
								isValidCep(form.zipcode) && /* @__PURE__ */ (void 0)("div", {
									className: "col-span-6 space-y-3",
									"data-tsd-source": "/src/routes/checkout.tsx:664:17",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "rounded-xl border border-primary/25 bg-primary-soft/60 px-3 py-2.5 text-xs sm:px-3.5",
										"data-tsd-source": "/src/routes/checkout.tsx:665:19",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex flex-wrap items-center gap-x-1.5 gap-y-1 font-bold text-primary sm:gap-x-2",
											"data-tsd-source": "/src/routes/checkout.tsx:666:21",
											children: [
												/* @__PURE__ */ (void 0)(Truck, {
													className: "size-4 shrink-0",
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/checkout.tsx:667:23"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 780,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"data-tsd-source": "/src/routes/checkout.tsx:668:23",
													children: ["Despacho direto de ", DISPATCH_ORIGIN]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 781,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													"aria-hidden": "true",
													"data-tsd-source": "/src/routes/checkout.tsx:669:23",
													children: "→"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 782,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (void 0)("span", {
													className: "text-foreground",
													"data-tsd-source": "/src/routes/checkout.tsx:670:23",
													children: form.city && form.state ? `${form.city} - ${form.state.toUpperCase()}` : `CEP ${form.zipcode}`
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 783,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 779,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)("p", {
											className: "mt-1 text-muted-foreground",
											"data-tsd-source": "/src/routes/checkout.tsx:674:21",
											children: "Fretes calculados para o seu endereço com saída de São Paulo (SP) e código de rastreio oficial."
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 787,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 778,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("div", {
										"data-tsd-source": "/src/routes/checkout.tsx:679:19",
										children: [/* @__PURE__ */ (void 0)("p", {
											className: "mb-2 text-xs font-semibold sm:text-sm",
											"data-tsd-source": "/src/routes/checkout.tsx:680:21",
											children: "Escolha a forma de envio"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 793,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)("div", {
											role: "radiogroup",
											"aria-label": "Forma de entrega",
											className: "space-y-2.5",
											"data-tsd-source": "/src/routes/checkout.tsx:681:21",
											children: SHIPPING_METHODS.map((opt) => {
												const selected = shippingMethod === opt.id;
												return /* @__PURE__ */ (void 0)(Button, {
													variant: "ghost",
													type: "button",
													role: "radio",
													"aria-checked": selected,
													onClick: () => setShippingMethod(opt.id),
													className: `flex h-auto w-full items-center gap-2.5 whitespace-normal rounded-xl border-2 px-3 py-2.5 text-left transition-colors sm:gap-3 sm:px-3.5 sm:py-3 ${selected ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/50"}`,
													"data-tsd-source": "/src/routes/checkout.tsx:685:27",
													children: [
														/* @__PURE__ */ (void 0)("span", {
															className: `flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-primary" : "border-muted-foreground/40"}`,
															"aria-hidden": "true",
															"data-tsd-source": "/src/routes/checkout.tsx:696:29",
															children: selected && /* @__PURE__ */ (void 0)("span", {
																className: "size-2.5 rounded-full bg-primary",
																"data-tsd-source": "/src/routes/checkout.tsx:702:44"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 799,
																columnNumber: 44
															}, this)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 798,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															className: "flex h-8 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-white px-1.5 py-1 sm:h-10 sm:w-24 sm:px-2",
															"data-tsd-source": "/src/routes/checkout.tsx:704:29",
															children: /* @__PURE__ */ (void 0)("img", {
																src: opt.logo,
																alt: opt.carrier,
																width: "96",
																height: "28",
																className: "max-h-full max-w-full object-contain",
																"data-tsd-source": "/src/routes/checkout.tsx:705:31"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 802,
																columnNumber: 31
															}, this)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 801,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															className: "min-w-0 flex-1",
															"data-tsd-source": "/src/routes/checkout.tsx:713:29",
															children: [/* @__PURE__ */ (void 0)("span", {
																className: "flex flex-wrap items-center gap-1.5 text-sm font-bold leading-tight text-foreground sm:text-base",
																"data-tsd-source": "/src/routes/checkout.tsx:714:31",
																children: [/* @__PURE__ */ (void 0)("span", {
																	"data-tsd-source": "/src/routes/checkout.tsx:715:33",
																	children: opt.name
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 806,
																	columnNumber: 33
																}, this), opt.badge && /* @__PURE__ */ (void 0)("span", {
																	className: "rounded bg-primary px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-primary-foreground",
																	"data-tsd-source": "/src/routes/checkout.tsx:717:35",
																	children: opt.badge
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 807,
																	columnNumber: 47
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 805,
																columnNumber: 31
															}, this), /* @__PURE__ */ (void 0)("span", {
																className: "mt-0.5 block text-[11px] leading-snug text-muted-foreground sm:text-xs",
																"data-tsd-source": "/src/routes/checkout.tsx:722:31",
																children: [
																	opt.eta,
																	" · Saída de ",
																	DISPATCH_ORIGIN
																]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 811,
																columnNumber: 31
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 804,
															columnNumber: 29
														}, this),
														/* @__PURE__ */ (void 0)("span", {
															className: "shrink-0 whitespace-nowrap text-right text-sm font-extrabold tabular-nums sm:text-base",
															"data-tsd-source": "/src/routes/checkout.tsx:726:29",
															children: opt.price === 0 ? /* @__PURE__ */ (void 0)("span", {
																className: "text-success",
																"data-tsd-source": "/src/routes/checkout.tsx:727:50",
																children: "Grátis"
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 816,
																columnNumber: 50
															}, this) : formatBRL(opt.price)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 815,
															columnNumber: 29
														}, this)
													]
												}, opt.id, true, {
													fileName: _jsxFileName,
													lineNumber: 797,
													columnNumber: 28
												}, this);
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 794,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 792,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 777,
									columnNumber: 44
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									type: "submit",
									variant: "checkout",
									size: "xl",
									className: "col-span-6",
									disabled: loading,
									"data-tsd-source": "/src/routes/checkout.tsx:737:15",
									children: "Continuar"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 824,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 739,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 727,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StepCard, {
						number: 3,
						title: "Pagamento",
						hint: stateOf(3) === "open" ? "Escolha Pix (com desconto e aprovação imediata) ou cartão de crédito (preço cheio sem descontos)." : "Preencha os passos anteriores para escolher o pagamento.",
						state: stateOf(3),
						"data-tsd-source": "/src/routes/checkout.tsx:743:11",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-4",
							"data-tsd-source": "/src/routes/checkout.tsx:744:13",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									role: "radiogroup",
									"aria-label": "Forma de pagamento",
									className: "space-y-4 pt-3",
									"data-tsd-source": "/src/routes/checkout.tsx:745:15",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MethodOption, {
										selected: method === "pix",
										onSelect: () => {
											setMethod("pix");
											setPayError("");
										},
										icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PixIcon, { className: "size-5 text-primary" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 836,
											columnNumber: 24
										}, this),
										title: "Pix",
										subtitle: pixSavings > 0 ? `QR Code e Copia e Cola · Economize ${formatBRL(pixSavings)} no Pix` : "QR Code e Copia e Cola",
										price: formatBRL(pixSummary.total),
										badge: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-success px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-success-foreground shadow-sm",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Zap, {
												className: "size-3",
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 837,
												columnNumber: 23
											}, this), " Aprovação imediata"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 836,
											columnNumber: 248
										}, this),
										"data-tsd-source": "/src/routes/checkout.tsx:746:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 833,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MethodOption, {
										selected: method === "card",
										onSelect: () => {
											setMethod("card");
											setPayError("");
										},
										icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CreditCard, {
											className: "size-5 text-primary",
											"aria-hidden": "true"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 842,
											columnNumber: 24
										}, this),
										title: "Cartão de crédito",
										subtitle: `Preço cheio sem desconto · Em até ${MAX_INSTALLMENTS}x de ${formatBRL(cardSummary.total / MAX_INSTALLMENTS)} sem juros`,
										price: formatBRL(cardSummary.total),
										"data-tsd-source": "/src/routes/checkout.tsx:759:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 839,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 832,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
									className: `flex cursor-pointer items-start gap-2.5 rounded-xl border-2 border-dashed p-3.5 transition-colors sm:gap-3 sm:p-4 ${hasBump ? "border-success bg-success-soft" : "border-primary/40 bg-primary-soft/50"}`,
									"data-tsd-source": "/src/routes/checkout.tsx:769:15",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
											type: "checkbox",
											checked: hasBump,
											onChange: toggleBump,
											className: "mt-1 size-5 shrink-0 accent-[var(--color-success)]",
											"data-tsd-source": "/src/routes/checkout.tsx:770:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 846,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
											src: thumb(BUMP.image),
											alt: "",
											width: "64",
											height: "64",
											className: "size-14 shrink-0 rounded-lg bg-surface object-contain sm:size-16",
											"data-tsd-source": "/src/routes/checkout.tsx:771:17"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 847,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "min-w-0 flex-1 text-xs leading-snug sm:text-sm",
											"data-tsd-source": "/src/routes/checkout.tsx:772:17",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "block text-[11px] font-extrabold uppercase tracking-wide text-primary sm:text-xs",
													"data-tsd-source": "/src/routes/checkout.tsx:773:19",
													children: "Oferta única · só nesta compra"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 849,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "mt-0.5 block font-bold",
													"data-tsd-source": "/src/routes/checkout.tsx:774:19",
													children: "Sim! Quero +1 pacote Crocá Rubi (250 g)"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 850,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "mt-0.5 block text-muted-foreground tabular-nums",
													"data-tsd-source": "/src/routes/checkout.tsx:775:19",
													children: method === "card" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
														"No cartão: ",
														/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
															className: "text-foreground",
															"data-tsd-source": "/src/routes/checkout.tsx:778:36",
															children: formatBRL(BUMP.oldPrice)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 853,
															columnNumber: 36
														}, this),
														" (preço cheio sem desconto · ",
														formatBRL(BUMP.price),
														" no Pix)."
													] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 852,
														columnNumber: 42
													}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
														"De ",
														/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("s", {
															"data-tsd-source": "/src/routes/checkout.tsx:782:28",
															children: formatBRL(BUMP.oldPrice)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 855,
															columnNumber: 28
														}, this),
														" por ",
														/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
															className: "text-success",
															"data-tsd-source": "/src/routes/checkout.tsx:782:66",
															children: formatBRL(BUMP.price)
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 855,
															columnNumber: 116
														}, this),
														". Experimente o sabor de cacau rubi."
													] }, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 854,
														columnNumber: 29
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 851,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 848,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 845,
									columnNumber: 15
								}, this),
								method === "pix" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
									className: "space-y-1 text-xs text-muted-foreground sm:text-sm",
									"data-tsd-source": "/src/routes/checkout.tsx:790:17",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										"data-tsd-source": "/src/routes/checkout.tsx:791:19",
										children: "• O código Pix aparece na próxima tela, pronto para pagar no app do seu banco."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 862,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
										"data-tsd-source": "/src/routes/checkout.tsx:792:19",
										children: "• Seu pedido é aprovado na hora, assim que o pagamento é feito."
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 863,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 861,
									columnNumber: 35
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid grid-cols-6 gap-3 rounded-xl border border-border bg-surface p-3.5 sm:gap-4 sm:p-4",
									"data-tsd-source": "/src/routes/checkout.tsx:795:17",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "col-span-6 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground",
											"data-tsd-source": "/src/routes/checkout.tsx:796:19",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
													className: "text-foreground",
													"data-tsd-source": "/src/routes/checkout.tsx:797:21",
													children: "Cartão de crédito sem desconto:"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 866,
													columnNumber: 21
												}, this),
												" o valor cobrado é o preço cheio de tabela (",
												formatBRL(cardSummary.subtotal),
												" + frete), sem descontos promocionais ou cupons."
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 865,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "relative col-span-6",
											"data-tsd-source": "/src/routes/checkout.tsx:799:19",
											children: [cardField("number", "Número do cartão", {
												inputMode: "numeric",
												autoComplete: "cc-number",
												placeholder: "0000 0000 0000 0000"
											}), brand && /* @__PURE__ */ (void 0)("span", {
												className: "pointer-events-none absolute right-3 top-[38px] rounded bg-primary-soft px-1.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-primary",
												"data-tsd-source": "/src/routes/checkout.tsx:802:23",
												children: brand
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 874,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 868,
											columnNumber: 19
										}, this),
										cardField("holder", "Nome impresso no cartão", {
											autoComplete: "cc-name",
											placeholder: "Como está no cartão",
											className: "col-span-6"
										}),
										cardField("expiry", "Validade", {
											inputMode: "numeric",
											autoComplete: "cc-exp",
											placeholder: "MM/AA",
											className: "col-span-3"
										}),
										cardField("cvv", "CVV", {
											inputMode: "numeric",
											autoComplete: "cc-csc",
											placeholder: brand === "amex" ? "0000" : "000",
											className: "col-span-3"
										}),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "col-span-6",
											"data-tsd-source": "/src/routes/checkout.tsx:810:19",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
												className: "mb-1.5 block text-sm font-semibold",
												htmlFor: "co-installments",
												"data-tsd-source": "/src/routes/checkout.tsx:811:21",
												children: "Parcelas"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 896,
												columnNumber: 21
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
												id: "co-installments",
												value: installments,
												onChange: (e) => setInstallments(Number(e.target.value)),
												className: "co-input w-full",
												"data-tsd-source": "/src/routes/checkout.tsx:814:21",
												children: Array.from({ length: MAX_INSTALLMENTS }, (_, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: n,
													"data-tsd-source": "/src/routes/checkout.tsx:816:25",
													children: [
														n,
														"x de ",
														formatBRL(cardSummary.total / n),
														" sem juros"
													]
												}, n, true, {
													fileName: _jsxFileName,
													lineNumber: 902,
													columnNumber: 48
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 899,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 895,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "col-span-6 flex items-center gap-1.5 text-xs text-muted-foreground",
											"data-tsd-source": "/src/routes/checkout.tsx:822:19",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lock, {
												className: "size-3.5 shrink-0",
												"aria-hidden": "true",
												"data-tsd-source": "/src/routes/checkout.tsx:823:21"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 908,
												columnNumber: 21
											}, this), " Seus dados são criptografados e não ficam salvos no site."]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 907,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 864,
									columnNumber: 25
								}, this),
								payError && /* @__PURE__ */ (void 0)("p", {
									role: "alert",
									className: "rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive",
									"data-tsd-source": "/src/routes/checkout.tsx:828:17",
									children: payError
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 911,
									columnNumber: 28
								}, this),
								method === "pix" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									variant: "pay",
									size: "xl",
									onClick: pay,
									disabled: submitting,
									"data-tsd-source": "/src/routes/checkout.tsx:833:17",
									children: [submitting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Loader2, {
										className: "animate-spin",
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/checkout.tsx:834:33"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 915,
										columnNumber: 33
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PixIcon, { "data-tsd-source": "/src/routes/checkout.tsx:834:91" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 915,
										columnNumber: 141
									}, this), submitting ? "Gerando Pix…" : `Pagar ${formatBRL(pixSummary.total)} com Pix`]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 914,
									columnNumber: 35
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									variant: "pay",
									size: "xl",
									onClick: pay,
									disabled: submitting,
									"data-tsd-source": "/src/routes/checkout.tsx:838:17",
									children: [submitting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Loader2, {
										className: "animate-spin",
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/checkout.tsx:839:33"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 918,
										columnNumber: 33
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lock, {
										"aria-hidden": "true",
										"data-tsd-source": "/src/routes/checkout.tsx:839:91"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 918,
										columnNumber: 141
									}, this), submitting ? "Processando…" : `Pagar ${installments}x de ${formatBRL(cardSummary.total / installments)}`]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 917,
									columnNumber: 29
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 831,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 830,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MobileSummary, {
						...summaryProps,
						"data-tsd-source": "/src/routes/checkout.tsx:846:11"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 924,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 694,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "lg:sticky lg:top-6",
				"data-tsd-source": "/src/routes/checkout.tsx:849:9",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OrderSummary, {
					...summaryProps,
					"data-tsd-source": "/src/routes/checkout.tsx:850:11"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 928,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 927,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 693,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 686,
		columnNumber: 10
	}, this);
}
function MethodOption(props) {
	const tone = props.selected ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/50";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		variant: "ghost",
		type: "button",
		role: "radio",
		"aria-checked": props.selected,
		onClick: props.onSelect,
		className: `relative flex h-auto w-full whitespace-normal items-center gap-2.5 rounded-xl border-2 px-3.5 py-3 text-left transition-colors sm:gap-3 sm:px-4 sm:py-3.5 ${tone}`,
		"data-tsd-source": "/src/routes/checkout.tsx:868:5",
		children: [
			props.badge && /* @__PURE__ */ (void 0)("span", {
				className: "absolute -top-3 right-3",
				"data-tsd-source": "/src/routes/checkout.tsx:869:23",
				children: props.badge
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 944,
				columnNumber: 23
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${props.selected ? "border-primary" : "border-muted-foreground/40"}`,
				"aria-hidden": "true",
				"data-tsd-source": "/src/routes/checkout.tsx:870:7",
				children: props.selected && /* @__PURE__ */ (void 0)("span", {
					className: "size-2.5 rounded-full bg-primary",
					"data-tsd-source": "/src/routes/checkout.tsx:871:28"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 946,
					columnNumber: 28
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 945,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "shrink-0",
				"data-tsd-source": "/src/routes/checkout.tsx:873:7",
				children: props.icon
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 948,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "min-w-0 flex-1",
				"data-tsd-source": "/src/routes/checkout.tsx:874:7",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block whitespace-nowrap text-sm font-bold leading-tight sm:text-base",
						"data-tsd-source": "/src/routes/checkout.tsx:875:9",
						children: props.title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 950,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block text-sm font-extrabold text-primary tabular-nums sm:hidden",
						"data-tsd-source": "/src/routes/checkout.tsx:876:9",
						children: props.price
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 951,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block text-xs leading-snug text-muted-foreground",
						"data-tsd-source": "/src/routes/checkout.tsx:877:9",
						children: props.subtitle
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 952,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 949,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "hidden shrink-0 whitespace-nowrap font-extrabold tabular-nums sm:block",
				"data-tsd-source": "/src/routes/checkout.tsx:879:7",
				children: props.price
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 954,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 943,
		columnNumber: 10
	}, this);
}
function focusFirst(errs) {
	const first = Object.keys(errs)[0];
	if (first) setTimeout(() => document.getElementById(`co-${first}`)?.focus(), 0);
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		"data-tsd-source": "/src/routes/checkout.tsx:891:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckoutHeader, { "data-tsd-source": "/src/routes/checkout.tsx:892:7" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 967,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 sm:px-4 sm:py-6 md:py-10",
				"data-tsd-source": "/src/routes/checkout.tsx:893:7",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 968,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckoutFooter, { "data-tsd-source": "/src/routes/checkout.tsx:894:7" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 969,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 966,
		columnNumber: 10
	}, this);
}
//#endregion
export { CheckoutPage as component };
