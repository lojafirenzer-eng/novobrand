import { i as __toESM } from "../_runtime.mjs";
import { C as setQty, S as saveCart, T as thumb, a as DISPATCH_ORIGIN, b as normalizeCoupon, c as PRODUCT_NAME, f as findShippingMethod, h as isValidCep, i as COUPONS, l as SHIPPING_METHODS, m as getRecoveryVisitorId, n as BUMP, p as formatBRL, s as MAX_INSTALLMENTS, v as loadCart, w as summarize, x as readTracking, y as markPurchaseCompletedLocally } from "./cart-5r5xYibk.mjs";
import { s as threeDsParams, t as VIZZIONPAY_3DS_SDK } from "./vizzionpay-CAwTaQDH.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { C as Truck, D as cardForGateway, E as cardBrand, M as validateCard, N as validateIdentity, O as emptyCard, S as Trash2, T as Zap, _ as PixIcon, a as CheckoutFooter, b as StepCard, c as Copy, f as Field, g as Minus, h as MASKS, i as CheckCircle2, j as validateAddress, k as emptyForm, l as CreditCard, m as Lock, n as Button, o as CheckoutHeader, p as Loader2, r as CARD_MASKS, s as ChevronDown, t as ArrowLeft, v as Plus, w as X, x as Tag, y as ShoppingBag } from "./checkout-form-B5rJPWBb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-Bi8FaZzE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummarySkeleton, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: s.lines.map(({ kit, qty }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-start gap-2.5 py-3.5 first:pt-0 sm:gap-3 sm:py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: thumb(kit.image),
							alt: "",
							width: "64",
							height: "64",
							className: "size-14 rounded-lg border border-border bg-primary-soft object-cover sm:size-16"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground sm:-right-2 sm:-top-2 sm:size-6 sm:text-xs",
							children: qty
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold leading-tight sm:text-base",
								children: PRODUCT_NAME
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground sm:text-sm",
								children: [
									kit.title,
									" · ",
									kit.dose
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 inline-flex items-center rounded-lg border border-border",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "p-2 text-muted-foreground hover:text-primary sm:p-1.5",
										onClick: () => onQty(kit.id, qty - 1),
										"aria-label": qty === 1 ? `Remover ${kit.title}` : `Diminuir ${kit.title}`,
										children: qty === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-7 text-center text-sm font-bold tabular-nums",
										"aria-live": "polite",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: kit.id === "bump-1",
										className: "p-2 text-muted-foreground hover:text-primary disabled:opacity-30 sm:p-1.5",
										onClick: () => onQty(kit.id, qty + 1),
										"aria-label": `Aumentar ${kit.title}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "shrink-0 text-right tabular-nums",
						children: isCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold sm:text-base",
							children: formatBRL(kit.oldPrice * qty)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground line-through",
							children: formatBRL(kit.oldPrice * qty)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold sm:text-base",
							children: formatBRL(kit.price * qty)
						})] })
					})
				]
			}, kit.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 border-t border-border pt-4",
			children: [isCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-foreground",
						children: "Cartão de crédito (preço cheio):"
					}),
					" descontos promocionais e cupons",
					recoveryOffer ? ` (${recoveryOffer.code})` : coupon ? ` (${coupon})` : "",
					" são válidos apenas no Pix."
				]
			}) : recoveryOffer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-lg border border-success/30 bg-success-soft px-3 py-2.5 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2 font-semibold text-success",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
							className: "size-4 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							recoveryOffer.code,
							" · ",
							recoveryOffer.discountPct,
							"% OFF"
						] })]
					}), onRemoveRecovery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onRemoveRecovery,
						className: "text-muted-foreground hover:text-destructive",
						"aria-label": "Remover oferta especial",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: [
						"Oferta exclusiva aplicada automaticamente (",
						recoveryOffer.campaignName,
						"). Não acumulável com outros cupons."
					]
				})]
			}) : coupon ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between rounded-lg bg-success-soft px-3 py-2 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2 font-semibold text-success",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, {
							className: "size-4",
							"aria-hidden": "true"
						}),
						" ",
						coupon,
						" · ",
						Math.round((COUPONS[coupon] || 0) * 100),
						"% OFF"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onCoupon(null),
					className: "text-muted-foreground hover:text-destructive",
					"aria-label": "Remover cupom",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: apply,
				className: "flex gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "co-coupon",
						className: "sr-only",
						children: "Cupom de desconto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "co-coupon",
						className: "co-input h-11 uppercase",
						placeholder: "Cupom de desconto",
						value: code,
						onChange: (e) => setCode(e.target.value),
						"aria-invalid": error ? true : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						variant: "soft",
						className: "h-11 px-5",
						children: "Aplicar"
					})
				]
			}), !isCard && error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs font-medium text-destructive",
				children: error
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
			className: "mt-4 space-y-2 border-t border-border pt-4 text-sm tabular-nums",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-muted-foreground",
						children: isCard ? "Subtotal (preço cheio)" : "Subtotal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-semibold",
						children: formatBRL(s.subtotal)
					})]
				}),
				!isCard && s.discount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2 text-success",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Desconto" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "font-semibold",
						children: ["- ", formatBRL(s.discount)]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
						className: "flex items-center gap-1.5 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {
								className: "size-4 shrink-0",
								"aria-hidden": "true"
							}),
							" ",
							shippingOption && s.shipping != null ? `Frete (${shippingOption.name})` : "Frete"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "shrink-0 font-semibold",
						children: s.shipping != null ? s.shipping === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-success",
							children: "Grátis"
						}) : formatBRL(s.shipping) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Informe o CEP"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between border-t border-border pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-base font-bold",
						children: "Total"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "text-xl font-extrabold text-primary sm:text-2xl",
						children: formatBRL(s.total)
					})]
				}),
				!isCard && s.oldSubtotal > s.subtotal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-right text-xs font-semibold text-success",
					children: ["Você economiza ", formatBRL(s.oldSubtotal - s.subtotal + s.discount)]
				})
			]
		})
	] });
}
function SummarySkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "animate-pulse space-y-4",
		"aria-label": "Carregando resumo",
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-16 rounded-lg bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-3/4 rounded bg-muted" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-1/2 rounded bg-muted" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 rounded-lg bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 border-t border-border pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 rounded bg-muted" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-7 rounded bg-muted" })
				]
			})
		]
	});
}
function OrderSummary(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "co-card hidden p-6 lg:block",
		"aria-label": "Resumo do pedido",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-4 text-lg font-extrabold text-primary",
			children: "Resumo do pedido"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryBody, { ...props })]
	});
}
function MobileSummary(props) {
	const [open, setOpen] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "co-card overflow-hidden lg:hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((o) => !o),
			"aria-expanded": open,
			className: "flex w-full items-center justify-between gap-2 px-4 py-3 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-1.5 text-sm font-bold text-primary sm:gap-2 sm:text-base",
				children: [
					"Resumo do pedido",
					!props.loading && ` (${props.summary.count} ${props.summary.count === 1 ? "item" : "itens"})`,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
						className: `size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`,
						"aria-hidden": "true"
					})
				]
			}), props.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-6 w-20 animate-pulse rounded bg-muted" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 text-base font-extrabold tabular-nums sm:text-lg",
				children: formatBRL(props.summary.total)
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border p-3.5 sm:p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryBody, { ...props })
		})]
	});
}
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "co-card p-6 text-center md:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
					className: "mx-auto size-14 text-success",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 text-2xl font-extrabold text-primary",
					children: "Pagamento confirmado!"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-muted-foreground",
					children: [
						"Pedido ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "text-foreground",
							children: code
						}),
						" · ",
						formatBRL(amount)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm",
					children: [
						"Obrigado pela compra! Enviaremos os detalhes e o rastreio para ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: email || "seu e-mail" }),
						"."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "checkout",
					size: "xl",
					className: "mt-6",
					onClick: onDone,
					children: "Voltar para a loja"
				})
			]
		})
	});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "co-card p-5 text-center md:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
					className: "mx-auto size-9 text-primary",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-xl font-extrabold text-primary",
					children: "Confirme a compra com seu banco"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: challenge ? "Siga as instruções do seu banco na janela que abriu ou no app do banco." : "Estamos verificando a segurança do seu cartão com o banco."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
						className: "size-4 animate-spin",
						"aria-hidden": "true"
					}), " Aguardando a confirmação do banco…"]
				})
			]
		})
	});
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
	if (paid) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaidScreen, {
		code: pix.code,
		amount: pix.amount,
		email: pix.email,
		transaction: pix.transaction ?? null,
		onDone
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-lg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "co-card p-6 text-center md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCircle2, {
						className: "mx-auto size-12 text-success",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-2xl font-extrabold text-primary",
						children: "Pedido criado!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-muted-foreground",
						children: [
							"Pedido ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: pix.code
							}),
							". Pague o Pix para confirmar."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-4xl font-extrabold",
						children: formatBRL(pix.amount)
					}),
					cancelled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-4 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive",
						children: "Este Pix expirou. Volte à loja para gerar um novo."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						pix.qrImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: pix.qrImage,
							alt: "QR Code do Pix",
							width: "224",
							height: "224",
							className: "mx-auto mt-6 size-56 rounded-xl border border-border bg-surface p-3"
						}) : pix.qrSvg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "co-qr mx-auto mt-6 w-56 rounded-xl border border-border bg-surface p-3",
							"aria-label": "QR Code do Pix",
							dangerouslySetInnerHTML: { __html: pix.qrSvg }
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "co-pix-code",
							className: "mt-6 block text-left text-sm font-semibold",
							children: "Pix Copia e Cola"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "co-pix-code",
							readOnly: true,
							rows: 3,
							value: pix.pix,
							className: "co-input mt-1.5 h-auto resize-none py-2 font-mono text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "pay",
							size: "xl",
							className: "mt-3",
							onClick: copy,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { "aria-hidden": "true" }),
								" ",
								copied ? "Código copiado!" : "Copiar código Pix"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
								className: "size-4 animate-spin",
								"aria-hidden": "true"
							}), " Aguardando o pagamento…"]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-6 space-y-2 text-left text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Abra o app do seu banco e escolha ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pix" }),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Escaneie o QR Code ou cole o código ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pix Copia e Cola" }),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								"Confirme o pagamento. Esta tela atualiza sozinha e a confirmação chega em ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pix.email || "seu e-mail" }),
								"."
							] })
						].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "co-step-badge size-6 text-xs",
								children: i + 1
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pt-0.5",
								children: t
							})]
						}, i))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PixIcon, { className: "size-4 text-success" }), " Aprovação imediata após o pagamento"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "link",
				className: "mx-auto mt-2 flex",
				onClick: onDone,
				children: "Voltar para a loja"
			})
		]
	});
}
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
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaidScreen, {
		code: done.code,
		amount: done.amount,
		email: done.email,
		transaction: done.transaction,
		onDone: () => window.location.href = "/"
	}) });
	if (threeDS) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThreeDSScreen, {
		data: threeDS,
		onResult: onThreeDSResult
	}) });
	if (cart && cart.pix && cart.items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PixScreen, {
		pix: cart.pix,
		onDone: () => {
			saveCart({
				...cart,
				pix: null
			});
			window.location.href = "/";
		}
	}) });
	if (cart && !cart.items.some((i) => i.id !== BUMP.id)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "co-card mx-auto max-w-md p-8 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
				className: "mx-auto size-10 text-primary",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-2xl font-extrabold text-primary",
				children: "Seu carrinho está vazio"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "Escolha seu sabor Crocá para continuar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "checkout",
				size: "xl",
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					children: "Ver produtos"
				})
			})
		]
	}) });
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
	const cardField = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		...extra,
		name: `card-${name}`,
		label,
		value: card[name],
		error: cardErrors[name],
		onChange: (e) => updateCard(name, e.target.value)
	});
	const brand = cardBrand(card.number);
	const field = (name, label, extra = {}) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		...extra,
		name,
		label,
		value: form[name],
		error: errors[name],
		onChange: (e) => update(name, e.target.value)
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3.5 flex items-center justify-between sm:mb-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: "/",
			className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary sm:text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
				className: "size-4",
				"aria-hidden": "true"
			}), " Continuar comprando"]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3.5 sm:space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepCard, {
					number: 1,
					title: "Identificação",
					hint: "Usaremos seu e-mail e celular para enviar a confirmação do pedido.",
					state: stateOf(1),
					onEdit: () => go(1),
					summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: form.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground",
						children: [
							form.email,
							" · ",
							form.phone
						]
					})] }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submitIdentity,
						noValidate: true,
						className: "grid gap-3.5 sm:grid-cols-2 sm:gap-4",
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "checkout",
								size: "xl",
								className: "sm:col-span-2",
								disabled: loading,
								children: "Continuar"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepCard, {
					number: 2,
					title: "Entrega",
					hint: "Informe o CEP para preencher o endereço automaticamente.",
					state: stateOf(2),
					onEdit: () => go(2),
					summary: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-semibold",
							children: [
								form.street,
								", ",
								form.number,
								form.complement ? ` – ${form.complement}` : ""
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
						})
					] }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submitAddress,
						noValidate: true,
						className: "grid grid-cols-6 gap-3 sm:gap-4",
						children: [
							field("zipcode", "CEP", {
								inputMode: "numeric",
								autoComplete: "postal-code",
								placeholder: "00000-000",
								className: "col-span-6 sm:col-span-3"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "col-span-6 -mt-1.5 flex items-center sm:col-span-3 sm:mt-0 sm:items-end sm:pb-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "https://buscacepinter.correios.com.br/app/endereco/index.php",
									target: "_blank",
									rel: "noreferrer",
									className: "text-xs font-semibold text-primary hover:underline sm:text-sm",
									children: "Não sei meu CEP"
								})
							}),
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
							isValidCep(form.zipcode) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "col-span-6 space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl border border-primary/25 bg-primary-soft/60 px-3 py-2.5 text-xs sm:px-3.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-x-1.5 gap-y-1 font-bold text-primary sm:gap-x-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {
												className: "size-4 shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Despacho direto de ", DISPATCH_ORIGIN] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "→"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-foreground",
												children: form.city && form.state ? `${form.city} - ${form.state.toUpperCase()}` : `CEP ${form.zipcode}`
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-muted-foreground",
										children: "Fretes calculados para o seu endereço com saída de São Paulo (SP) e código de rastreio oficial."
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-2 text-xs font-semibold sm:text-sm",
									children: "Escolha a forma de envio"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "radiogroup",
									"aria-label": "Forma de entrega",
									className: "space-y-2.5",
									children: SHIPPING_METHODS.map((opt) => {
										const selected = shippingMethod === opt.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											type: "button",
											role: "radio",
											"aria-checked": selected,
											onClick: () => setShippingMethod(opt.id),
											className: `flex h-auto w-full items-center gap-2.5 whitespace-normal rounded-xl border-2 px-3 py-2.5 text-left transition-colors sm:gap-3 sm:px-3.5 sm:py-3 ${selected ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/50"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-primary" : "border-muted-foreground/40"}`,
													"aria-hidden": "true",
													children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-primary" })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "flex h-8 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-white px-1.5 py-1 sm:h-10 sm:w-24 sm:px-2",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: opt.logo,
														alt: opt.carrier,
														width: "96",
														height: "28",
														className: "max-h-full max-w-full object-contain"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "min-w-0 flex-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex flex-wrap items-center gap-1.5 text-sm font-bold leading-tight text-foreground sm:text-base",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.name }), opt.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded bg-primary px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-primary-foreground",
															children: opt.badge
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "mt-0.5 block text-[11px] leading-snug text-muted-foreground sm:text-xs",
														children: [
															opt.eta,
															" · Saída de ",
															DISPATCH_ORIGIN
														]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "shrink-0 whitespace-nowrap text-right text-sm font-extrabold tabular-nums sm:text-base",
													children: opt.price === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-success",
														children: "Grátis"
													}) : formatBRL(opt.price)
												})
											]
										}, opt.id);
									})
								})] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "checkout",
								size: "xl",
								className: "col-span-6",
								disabled: loading,
								children: "Continuar"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StepCard, {
					number: 3,
					title: "Pagamento",
					hint: stateOf(3) === "open" ? "Escolha Pix (com desconto e aprovação imediata) ou cartão de crédito (preço cheio sem descontos)." : "Preencha os passos anteriores para escolher o pagamento.",
					state: stateOf(3),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "radiogroup",
								"aria-label": "Forma de pagamento",
								className: "space-y-4 pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MethodOption, {
									selected: method === "pix",
									onSelect: () => {
										setMethod("pix");
										setPayError("");
									},
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PixIcon, { className: "size-5 text-primary" }),
									title: "Pix",
									subtitle: pixSavings > 0 ? `QR Code e Copia e Cola · Economize ${formatBRL(pixSavings)} no Pix` : "QR Code e Copia e Cola",
									price: formatBRL(pixSummary.total),
									badge: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-success px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-success-foreground shadow-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
											className: "size-3",
											"aria-hidden": "true"
										}), " Aprovação imediata"]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MethodOption, {
									selected: method === "card",
									onSelect: () => {
										setMethod("card");
										setPayError("");
									},
									icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
										className: "size-5 text-primary",
										"aria-hidden": "true"
									}),
									title: "Cartão de crédito",
									subtitle: `Preço cheio sem desconto · Em até ${MAX_INSTALLMENTS}x de ${formatBRL(cardSummary.total / MAX_INSTALLMENTS)} sem juros`,
									price: formatBRL(cardSummary.total)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex cursor-pointer items-start gap-2.5 rounded-xl border-2 border-dashed p-3.5 transition-colors sm:gap-3 sm:p-4 ${hasBump ? "border-success bg-success-soft" : "border-primary/40 bg-primary-soft/50"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: hasBump,
										onChange: toggleBump,
										className: "mt-1 size-5 shrink-0 accent-[var(--color-success)]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: thumb(BUMP.image),
										alt: "",
										width: "64",
										height: "64",
										className: "size-14 shrink-0 rounded-lg bg-surface object-contain sm:size-16"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 flex-1 text-xs leading-snug sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] font-extrabold uppercase tracking-wide text-primary sm:text-xs",
												children: "Oferta única · só nesta compra"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block font-bold",
												children: "Sim! Quero +1 pacote Crocá Rubi (250 g)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block text-muted-foreground tabular-nums",
												children: method === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"No cartão: ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-foreground",
														children: formatBRL(BUMP.oldPrice)
													}),
													" (preço cheio sem desconto · ",
													formatBRL(BUMP.price),
													" no Pix)."
												] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													"De ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("s", { children: formatBRL(BUMP.oldPrice) }),
													" por ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-success",
														children: formatBRL(BUMP.price)
													}),
													". Experimente o sabor de cacau rubi."
												] })
											})
										]
									})
								]
							}),
							method === "pix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1 text-xs text-muted-foreground sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• O código Pix aparece na próxima tela, pronto para pagar no app do seu banco." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• Seu pedido é aprovado na hora, assim que o pagamento é feito." })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-6 gap-3 rounded-xl border border-border bg-surface p-3.5 sm:gap-4 sm:p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-6 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "text-foreground",
												children: "Cartão de crédito sem desconto:"
											}),
											" o valor cobrado é o preço cheio de tabela (",
											formatBRL(cardSummary.subtotal),
											" + frete), sem descontos promocionais ou cupons."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative col-span-6",
										children: [cardField("number", "Número do cartão", {
											inputMode: "numeric",
											autoComplete: "cc-number",
											placeholder: "0000 0000 0000 0000"
										}), brand && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "pointer-events-none absolute right-3 top-[38px] rounded bg-primary-soft px-1.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-primary",
											children: brand
										})]
									}),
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1.5 block text-sm font-semibold",
											htmlFor: "co-installments",
											children: "Parcelas"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											id: "co-installments",
											value: installments,
											onChange: (e) => setInstallments(Number(e.target.value)),
											className: "co-input w-full",
											children: Array.from({ length: MAX_INSTALLMENTS }, (_, i) => i + 1).map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
												value: n,
												children: [
													n,
													"x de ",
													formatBRL(cardSummary.total / n),
													" sem juros"
												]
											}, n))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "col-span-6 flex items-center gap-1.5 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "size-3.5 shrink-0",
											"aria-hidden": "true"
										}), " Seus dados são criptografados e não ficam salvos no site."]
									})
								]
							}),
							payError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive",
								children: payError
							}),
							method === "pix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "pay",
								size: "xl",
								onClick: pay,
								disabled: submitting,
								children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
									className: "animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PixIcon, {}), submitting ? "Gerando Pix…" : `Pagar ${formatBRL(pixSummary.total)} com Pix`]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "pay",
								size: "xl",
								onClick: pay,
								disabled: submitting,
								children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Loader2, {
									className: "animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { "aria-hidden": "true" }), submitting ? "Processando…" : `Pagar ${installments}x de ${formatBRL(cardSummary.total / installments)}`]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MobileSummary, { ...summaryProps })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:sticky lg:top-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderSummary, { ...summaryProps })
		})]
	})] });
}
function MethodOption(props) {
	const tone = props.selected ? "border-primary bg-primary-soft" : "border-border bg-card hover:border-primary/50";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		variant: "ghost",
		type: "button",
		role: "radio",
		"aria-checked": props.selected,
		onClick: props.onSelect,
		className: `relative flex h-auto w-full whitespace-normal items-center gap-2.5 rounded-xl border-2 px-3.5 py-3 text-left transition-colors sm:gap-3 sm:px-4 sm:py-3.5 ${tone}`,
		children: [
			props.badge && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute -top-3 right-3",
				children: props.badge
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${props.selected ? "border-primary" : "border-muted-foreground/40"}`,
				"aria-hidden": "true",
				children: props.selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-primary" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0",
				children: props.icon
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block whitespace-nowrap text-sm font-bold leading-tight sm:text-base",
						children: props.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-extrabold text-primary tabular-nums sm:hidden",
						children: props.price
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs leading-snug text-muted-foreground",
						children: props.subtitle
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden shrink-0 whitespace-nowrap font-extrabold tabular-nums sm:block",
				children: props.price
			})
		]
	});
}
function focusFirst(errs) {
	const first = Object.keys(errs)[0];
	if (first) setTimeout(() => document.getElementById(`co-${first}`)?.focus(), 0);
}
function Shell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "mx-auto w-full max-w-6xl flex-1 px-3.5 py-4 sm:px-4 sm:py-6 md:py-10",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckoutFooter, {})
		]
	});
}
//#endregion
export { CheckoutPage as component };
