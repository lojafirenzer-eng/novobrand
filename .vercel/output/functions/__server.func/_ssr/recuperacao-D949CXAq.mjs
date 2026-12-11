import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as Bar, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
import { a as RefreshCw, c as CircleCheck, i as ShieldCheck, l as ChartColumn, n as TrendingUp, o as LogOut, r as SlidersHorizontal, s as Lock, t as Zap, u as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/recuperacao-D949CXAq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function brl(value) {
	return "R$ " + Number(value || 0).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function pctText(value) {
	return `${Number(value || 0).toFixed(1).replace(".", ",")}%`;
}
var TRIGGER_LABELS = {
	exit_intent: "Saída da página (desktop/mobile)",
	indecision_40s: "Indecisão por tempo sem adicionar",
	product_abandon: "Visualizou produto e tentou sair",
	cart_abandon: "Carrinho com item + saída",
	cart_return: "Retorno ao carrinho abandonado",
	single_pack_cart: "Carrinho com 1 pacote (250 g)",
	last_chance_return: "Retorno sem concluir compra",
	returning_next_day: "Retorno em outro dia sem compra"
};
function RecoveryAdminPage() {
	const [authToken, setAuthToken] = (0, import_react.useState)(null);
	const [authMode, setAuthMode] = (0, import_react.useState)("loading");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [authError, setAuthError] = (0, import_react.useState)("");
	const [authSubmitting, setAuthSubmitting] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [data, setData] = (0, import_react.useState)(null);
	const [loadingData, setLoadingData] = (0, import_react.useState)(false);
	const [saveMessage, setSaveMessage] = (0, import_react.useState)("");
	const [saveError, setSaveError] = (0, import_react.useState)("");
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [draftCampaign, setDraftCampaign] = (0, import_react.useState)(null);
	const [draftSettings, setDraftSettings] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		fetch("/api/admin/recovery/auth").then((r) => r.json()).then((res) => {
			if (res?.mode) setAuthMode(res.mode);
			else setAuthMode("password_configured");
		}).catch(() => setAuthMode("password_configured"));
	}, []);
	const fetchDashboard = (0, import_react.useCallback)(async (token) => {
		setLoadingData(true);
		setSaveError("");
		try {
			const res = await fetch("/api/admin/recovery/dashboard", { headers: { authorization: `Bearer ${token}` } });
			if (res.status === 401) {
				setAuthToken(null);
				setData(null);
				return;
			}
			const payload = await res.json();
			setData(payload);
			setDraftSettings(payload.settings);
		} catch {
			setSaveError("Não foi possível carregar os dados do painel.");
		} finally {
			setLoadingData(false);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (authToken) fetchDashboard(authToken);
	}, [authToken, fetchDashboard]);
	async function handleAuthSubmit(e) {
		e.preventDefault();
		setAuthError("");
		if (authMode === "setup_required" && password !== confirmPassword) {
			setAuthError("As senhas não coincidem.");
			return;
		}
		setAuthSubmitting(true);
		try {
			const res = await fetch("/api/admin/recovery/auth", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					action: authMode === "setup_required" ? "setup" : "login",
					password
				})
			});
			const body = await res.json().catch(() => ({}));
			if (!res.ok || !body.token) {
				setAuthError(body.error || "Não foi possível autenticar.");
				return;
			}
			setAuthToken(String(body.token));
			setPassword("");
			setConfirmPassword("");
			if (body.mode) setAuthMode(body.mode);
		} catch {
			setAuthError("Erro de conexão ao validar acesso.");
		} finally {
			setAuthSubmitting(false);
		}
	}
	async function handleLogout() {
		if (authToken) await fetch("/api/admin/recovery/auth", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${authToken}`
			},
			body: JSON.stringify({ action: "logout" })
		}).catch(() => {});
		setAuthToken(null);
		setData(null);
		setEditingId(null);
		setDraftCampaign(null);
	}
	async function patchDashboard(body, okMsg) {
		if (!authToken) return;
		setSaveError("");
		setSaveMessage("");
		try {
			const res = await fetch("/api/admin/recovery/dashboard", {
				method: "PATCH",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${authToken}`
				},
				body: JSON.stringify(body)
			});
			if (res.status === 401) {
				setAuthToken(null);
				return;
			}
			const next = await res.json();
			if (!res.ok) {
				setSaveError(next.error || "Não foi possível salvar as alterações.");
				return;
			}
			setData(next);
			setDraftSettings(next.settings);
			setSaveMessage(okMsg);
			window.setTimeout(() => setSaveMessage(""), 3500);
		} catch {
			setSaveError("Falha de comunicação ao salvar.");
		}
	}
	async function toggleCampaign(c) {
		await patchDashboard({
			type: "campaign",
			id: c.id,
			patch: { enabled: !c.enabled }
		}, `Ciclo 0${c.cycleNumber} ${!c.enabled ? "ativado" : "desativado"}.`);
	}
	async function saveCampaignDraft(e) {
		e.preventDefault();
		if (!draftCampaign) return;
		await patchDashboard({
			type: "campaign",
			id: draftCampaign.id,
			patch: {
				enabled: draftCampaign.enabled,
				discountPct: Number(draftCampaign.discountPct),
				headline: draftCampaign.headline,
				subheadline: draftCampaign.subheadline,
				body: draftCampaign.body,
				ctaLabel: draftCampaign.ctaLabel,
				dismissLabel: draftCampaign.dismissLabel,
				badgeText: draftCampaign.badgeText,
				ttlMinutes: Number(draftCampaign.ttlMinutes),
				maxPerVisitorPerDay: Number(draftCampaign.maxPerVisitorPerDay),
				delaySeconds: Number(draftCampaign.delaySeconds)
			}
		}, `Ciclo 0${draftCampaign.cycleNumber} atualizado.`);
		setEditingId(null);
		setDraftCampaign(null);
	}
	async function saveSettingsDraft(e) {
		e.preventDefault();
		if (!draftSettings) return;
		await patchDashboard({
			type: "settings",
			patch: {
				unitCostBrl: Number(draftSettings.unitCostBrl),
				minMarginPct: Number(draftSettings.minMarginPct),
				maxDiscountPct: Number(draftSettings.maxDiscountPct),
				controlGroupPct: Number(draftSettings.controlGroupPct),
				sessionMaxOffers: Number(draftSettings.sessionMaxOffers),
				minCooldownSeconds: Number(draftSettings.minCooldownSeconds),
				enableMobileTriggers: Boolean(draftSettings.enableMobileTriggers)
			}
		}, "Regras de margem e proteções salvas.");
	}
	if (!authToken) {
		const isSetup = authMode === "setup_required";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen bg-[#faf8f6] px-4 py-12 text-[#3a1d18]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "/",
					className: "mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6b4c45] hover:text-[#3a1d18]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Voltar para a loja Crocá"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-[#e7dcd2] bg-white p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-10 items-center justify-center rounded-xl bg-[#fff1f3] text-[#d81f3a]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold tracking-tight",
							children: "Crocá · Recuperação de Vendas"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#6b4c45]",
							children: authMode === "loading" ? "Verificando acesso..." : isSetup ? "Primeiro acesso — defina a senha do painel" : "Área restrita ao administrador"
						})] })]
					}), authMode !== "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleAuthSubmit,
						className: "space-y-4",
						children: [
							isSetup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "rounded-lg border border-[#f2dfd4] bg-[#fff8f1] p-3 text-xs leading-relaxed text-[#5c3d36]",
								children: [
									"Crie a senha de administrador abaixo (armazenada com hash seguro no servidor) ou configure",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono font-semibold",
										children: "RECOVERY_ADMIN_PASSCODE"
									}),
									" em Settings → Secrets."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "adm-pass",
								className: "mb-1.5 block text-xs font-semibold text-[#5c3d36]",
								children: isSetup ? "Nova senha de administrador (mín. 8 caracteres)" : "Senha de administrador"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "adm-pass",
								type: "password",
								required: true,
								minLength: isSetup ? 8 : 1,
								autoComplete: isSetup ? "new-password" : "current-password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-11 w-full rounded-lg border border-[#dccfc4] bg-white px-3 text-sm focus:border-[#d81f3a] focus:outline-none",
								placeholder: "••••••••"
							})] }),
							isSetup && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "adm-pass-2",
								className: "mb-1.5 block text-xs font-semibold text-[#5c3d36]",
								children: "Confirmar senha"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "adm-pass-2",
								type: "password",
								required: true,
								minLength: 8,
								autoComplete: "new-password",
								value: confirmPassword,
								onChange: (e) => setConfirmPassword(e.target.value),
								className: "h-11 w-full rounded-lg border border-[#dccfc4] bg-white px-3 text-sm focus:border-[#d81f3a] focus:outline-none",
								placeholder: "Repita a senha"
							})] }),
							authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-lg bg-[#fdecec] px-3 py-2 text-xs font-semibold text-[#a6192e]",
								children: authError
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: authSubmitting,
								className: "h-11 w-full rounded-lg bg-[#d81f3a] text-sm font-bold text-white transition-colors hover:bg-[#b81830] disabled:opacity-60",
								children: authSubmitting ? "Validando..." : isSetup ? "Criar senha e abrir painel" : "Entrar no painel"
							})
						]
					})]
				})]
			})
		});
	}
	const summary = data?.summary;
	const chartData = (summary?.byCycle ?? []).map((c) => ({
		ciclo: `C0${c.cycleNumber}`,
		nome: c.name,
		impressoes: c.impressions,
		aceites: c.acceptances,
		receita: c.recoveredRevenueBrl
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#faf8f6] text-[#3a1d18]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-0 z-20 border-b border-[#e7dcd2] bg-white",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/croca/logo.svg",
						alt: "Crocá",
						className: "h-7 w-auto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-l border-[#e7dcd2] pl-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-sm font-bold leading-tight sm:text-base",
							children: "Smart Exit & Recovery"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-[#6b4c45]",
							children: "8 Ciclos · Desconto Servidor · Grupo de Controle"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "/",
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#5c3d36] hover:bg-[#faf8f6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " Loja"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void fetchDashboard(authToken),
							disabled: loadingData,
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#5c3d36] hover:bg-[#faf8f6] disabled:opacity-50",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `size-3.5 ${loadingData ? "animate-spin" : ""}` }), " Atualizar"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void handleLogout(),
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#a6192e] hover:bg-[#fff5f6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-3.5" }), " Sair"]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mx-auto flex max-w-7xl gap-1 px-4 sm:px-6",
				"aria-label": "Seções do painel",
				children: [
					{
						key: "overview",
						label: "Visão Geral & Métricas",
						icon: ChartColumn
					},
					{
						key: "campaigns",
						label: "8 Campanhas de Saída",
						icon: Zap
					},
					{
						key: "settings",
						label: "Margem & Proteções",
						icon: ShieldCheck
					}
				].map(({ key, label, icon: Icon }) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setTab(key),
						className: `inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${tab === key ? "border-[#d81f3a] text-[#d81f3a]" : "border-transparent text-[#6b4c45] hover:text-[#3a1d18]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }), label]
					}, key);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",
			children: [
				saveMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl border border-[#b9e4ce] bg-[#eefaf3] px-4 py-2.5 text-sm font-semibold text-[#16794c]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4" }),
						" ",
						saveMessage
					]
				}),
				saveError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-[#f5c2c7] bg-[#fdecec] px-4 py-2.5 text-sm font-semibold text-[#a6192e]",
					children: saveError
				}),
				!data && loadingData && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						1,
						2,
						3,
						4
					].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-xl border border-[#e7dcd2] bg-white p-5" }, n))
				}),
				data && summary && tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						"aria-label": "Indicadores principais",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
								label: "Taxa de Aceitação",
								value: pctText(summary.acceptanceRatePct),
								sub: `${summary.totalAcceptances} aceitas de ${summary.totalImpressions} exibidas`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
								label: "Conversão Recuperada",
								value: `${summary.paidOrders} pedidos`,
								sub: `${pctText(summary.recoveredConversionPct)} sobre impressões · ${brl(summary.recoveredRevenueBrl)}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
								label: "Ticket Médio Recuperado",
								value: brl(summary.recoveredAovBrl),
								sub: `Desconto médio: ${brl(summary.avgDiscountBrl)}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KpiCard, {
								label: "Lucro Incremental",
								value: brl(summary.incrementalProfitBrl),
								sub: `Descontos concedidos: ${brl(summary.totalDiscountBrl)}`,
								accent: summary.incrementalProfitBrl >= 0 ? "positive" : "negative"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						"aria-label": "Funil operacional",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
								label: "Saídas detectadas",
								value: String(summary.totalExitIntents)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
								label: "Checkouts iniciados (recuperação)",
								value: String(summary.checkoutsStarted)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
								label: "Abandono pós-checkout",
								value: pctText(summary.postCheckoutAbandonmentPct)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MiniStat, {
								label: "Tokens ativos válidos",
								value: String(data.activeTokensCount)
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid gap-6 lg:grid-cols-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5 lg:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 flex items-center justify-between",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-sm font-bold",
									children: "Desempenho por Ciclo (C01 – C08)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-[#6b4c45]",
									children: "Receita recuperada (R$) e ofertas aceitas por campanha"
								})] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-64 w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
										data: chartData,
										margin: {
											top: 8,
											right: 12,
											left: 0,
											bottom: 0
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
												strokeDasharray: "3 3",
												stroke: "#efe6de"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
												dataKey: "ciclo",
												tick: {
													fontSize: 12,
													fill: "#6b4c45"
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { tick: {
												fontSize: 12,
												fill: "#6b4c45"
											} }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
												borderRadius: 10,
												borderColor: "#e7dcd2",
												fontSize: 12
											} }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "receita",
												name: "Receita (R$)",
												fill: "#d81f3a",
												radius: [
													6,
													6,
													0,
													0
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
												dataKey: "aceites",
												name: "Ofertas aceitas",
												fill: "#3a1d18",
												radius: [
													6,
													6,
													0,
													0
												]
											})
										]
									})
								})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-3 flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4 text-[#d81f3a]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										className: "text-sm font-bold",
										children: [
											"Grupo de Controle (",
											data.settings.controlGroupPct,
											"%)"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-4 text-xs leading-relaxed text-[#6b4c45]",
									children: "Compara visitantes expostos às campanhas contra o grupo de controle (sem pop-up) para medir compras que aconteceriam mesmo sem desconto."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "space-y-2.5 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-[#6b4c45]",
												children: "Conversão (Expostos)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
												className: "font-bold tabular-nums",
												children: [
													pctText(summary.controlComparison.treatmentConversionPct),
													" (",
													summary.controlComparison.treatmentPaidOrders,
													"/",
													summary.controlComparison.treatmentVisitors,
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-[#6b4c45]",
												children: "Conversão (Controle)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
												className: "font-bold tabular-nums",
												children: [
													pctText(summary.controlComparison.controlConversionPct),
													" (",
													summary.controlComparison.controlPaidOrders,
													"/",
													summary.controlComparison.controlVisitors,
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-[#6b4c45]",
												children: "Ganho incremental (Lift)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
												className: "font-bold tabular-nums text-[#16794c]",
												children: [summary.controlComparison.incrementalLiftPct >= 0 ? "+" : "", pctText(summary.controlComparison.incrementalLiftPct)]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex justify-between",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
												className: "text-[#6b4c45]",
												children: "Comprariam sem desconto (est.)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
												className: "font-bold tabular-nums",
												children: pctText(summary.controlComparison.estimatedBaselineOrdersPct)
											})]
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "overflow-hidden rounded-xl border border-[#e7dcd2] bg-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-b border-[#e7dcd2] px-5 py-3.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold",
								children: "Comparativo Detalhado dos 8 Ciclos"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "border-b border-[#e7dcd2] bg-[#faf8f6] text-[11px] font-semibold uppercase tracking-wide text-[#6b4c45]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3",
											children: "Ciclo"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3",
											children: "Status"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Desc."
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Exibidas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Aceitas"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Taxa Aceite"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Checkouts"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Pagos"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-3 text-right",
											children: "Receita"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-4 py-3 text-right",
											children: "Lucro Incr."
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-[#f1e9e2] tabular-nums",
									children: summary.byCycle.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-[#fdfaf7]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-4 py-3 font-semibold",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "mr-1.5 text-[#a6192e]",
													children: ["0", row.cycleNumber]
												}), row.name]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${row.enabled ? "bg-[#eefaf3] text-[#16794c]" : "bg-[#f3eeea] text-[#7c6159]"}`,
													children: row.enabled ? "Ativo" : "Pausado"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "px-3 py-3 text-right font-semibold",
												children: [row.discountPct, "%"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right",
												children: row.impressions
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right",
												children: row.acceptances
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right",
												children: pctText(row.acceptanceRatePct)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right",
												children: row.checkoutsStarted
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right font-bold",
												children: row.paidOrders
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-3 py-3 text-right font-semibold",
												children: brl(row.recoveredRevenueBrl)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "px-4 py-3 text-right font-semibold text-[#16794c]",
												children: brl(row.incrementalProfitBrl)
											})
										]
									}, row.campaignId))
								})]
							})
						})]
					})
				] }),
				data && tab === "campaigns" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-6 lg:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3 lg:col-span-2",
						children: data.campaigns.map((c) => {
							const metrics = data.summary.byCycle.find((m) => m.campaignId === c.id);
							const isEditing = editingId === c.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl border bg-white p-4 transition-colors ${isEditing ? "border-[#d81f3a]" : "border-[#e7dcd2]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "rounded bg-[#fff1f3] px-2 py-0.5 text-[11px] font-bold text-[#a6192e]",
														children: ["CICLO 0", c.cycleNumber]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold",
														children: c.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-xs font-bold tabular-nums text-[#d81f3a]",
														children: [c.discountPct, "% OFF"]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs text-[#6b4c45]",
												children: [
													"Gatilho: ",
													TRIGGER_LABELS[c.trigger] || c.trigger,
													" · Validade: ",
													c.ttlMinutes,
													" min · Limite:",
													" ",
													c.maxPerVisitorPerDay,
													"x/dia"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1.5 text-xs italic text-[#4d2f29]",
												children: [
													"“",
													c.headline,
													"”"
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => void toggleCampaign(c),
											className: `h-8 rounded-lg px-3 text-xs font-semibold transition-colors ${c.enabled ? "bg-[#eefaf3] text-[#16794c] hover:bg-[#dff4e7]" : "bg-[#f3eeea] text-[#6b4c45] hover:bg-[#e8dfd7]"}`,
											children: c.enabled ? "Ativo" : "Pausado"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setEditingId(c.id);
												setDraftCampaign({ ...c });
											},
											className: "inline-flex h-8 items-center gap-1 rounded-lg border border-[#dccfc4] px-3 text-xs font-semibold hover:bg-[#faf8f6]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-3.5" }), " Editar"]
										})]
									})]
								}), metrics && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap gap-4 border-t border-[#f3ebe4] pt-2.5 text-[11px] tabular-nums text-[#6b4c45]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Exibidas: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: metrics.impressions })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Aceitas: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: metrics.acceptances }),
											" (",
											pctText(metrics.acceptanceRatePct),
											")"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pagos: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: metrics.paidOrders })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Receita: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: brl(metrics.recoveredRevenueBrl) })] })
									]
								})]
							}, c.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:sticky lg:top-28 lg:self-start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
							children: draftCampaign ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: saveCampaignDraft,
								className: "space-y-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-b border-[#f1e9e2] pb-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "text-sm font-bold",
											children: ["Editar Ciclo 0", draftCampaign.cycleNumber]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => {
												setEditingId(null);
												setDraftCampaign(null);
											},
											className: "text-xs font-semibold text-[#6b4c45] hover:text-[#3a1d18]",
											children: "Fechar"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold",
											children: ["Desconto (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												step: "0.5",
												min: 0,
												max: data.settings.maxDiscountPct,
												value: draftCampaign.discountPct,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													discountPct: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold",
											children: ["Validade (min)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 5,
												max: 1440,
												value: draftCampaign.ttlMinutes,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													ttlMinutes: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-2 gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold",
											children: ["Limite / visitante / dia", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 1,
												max: 5,
												value: draftCampaign.maxPerVisitorPerDay,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													maxPerVisitorPerDay: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "block text-xs font-semibold",
											children: ["Atraso gatilho (seg)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "number",
												min: 0,
												max: 300,
												value: draftCampaign.delaySeconds,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													delaySeconds: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-semibold",
										children: ["Título da oferta", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											maxLength: 200,
											value: draftCampaign.headline,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												headline: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-semibold",
										children: ["Subtítulo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											maxLength: 200,
											value: draftCampaign.subheadline,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												subheadline: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-semibold",
										children: ["Descrição", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 3,
											required: true,
											maxLength: 320,
											value: draftCampaign.body,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												body: e.target.value
											}),
											className: "mt-1 w-full rounded-lg border border-[#dccfc4] p-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block text-xs font-semibold",
										children: ["Texto do botão (CTA)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											maxLength: 60,
											value: draftCampaign.ctaLabel,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												ctaLabel: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-[#6b4c45]",
										children: [
											"Teto seguro calculado pela margem atual: ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [data.maxSafeDiscountPct, "% OFF"] }),
											"."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "h-10 w-full rounded-lg bg-[#d81f3a] text-sm font-bold text-white hover:bg-[#b81830]",
										children: "Salvar campanha"
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "py-6 text-center text-xs text-[#6b4c45]",
								children: [
									"Selecione ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Editar" }),
									" em qualquer um dos 8 ciclos para alterar mensagem, CTA, percentual de desconto, validade ou frequência."
								]
							})
						})
					})]
				}),
				data && draftSettings && tab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "max-w-2xl rounded-xl border border-[#e7dcd2] bg-white p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold",
							children: "Limites de Margem, Frequência e Grupo de Controle"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-[#6b4c45]",
							children: "Toda oferta emitida pelo servidor passa por estas proteções antes de gerar o token promocional."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 rounded-lg border border-[#f2dfd4] bg-[#fff8f1] p-3.5 text-xs",
							children: [
								"Desconto máximo permitido agora sem romper a margem mínima:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "tabular-nums text-[#a6192e]",
									children: [data.maxSafeDiscountPct, "% OFF"]
								}),
								" por pacote de 250 g (R$ 35,89)."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: saveSettingsDraft,
							className: "mt-5 grid gap-4 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Custo unitário por pacote 250 g (R$)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.1",
										min: 1,
										max: 200,
										value: draftSettings.unitCostBrl,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											unitCostBrl: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Margem bruta mínima (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "1",
										min: 5,
										max: 85,
										value: draftSettings.minMarginPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											minMarginPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Teto máximo de desconto (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "1",
										min: 1,
										max: 50,
										value: draftSettings.maxDiscountPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											maxDiscountPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Grupo de controle sem pop-up (%)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										step: "1",
										min: 0,
										max: 50,
										value: draftSettings.controlGroupPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											controlGroupPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Máx. ofertas por sessão", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 1,
										max: 5,
										value: draftSettings.sessionMaxOffers,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											sessionMaxOffers: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs font-semibold",
									children: ["Intervalo mínimo entre ofertas (seg)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: 10,
										max: 600,
										value: draftSettings.minCooldownSeconds,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											minCooldownSeconds: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2.5 text-xs font-semibold sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: draftSettings.enableMobileTriggers,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											enableMobileTriggers: e.target.checked
										}),
										className: "size-4 accent-[#d81f3a]"
									}), "Ativar gatilhos seguros no mobile (sem bloquear gestos ou botão voltar)"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "h-10 rounded-lg bg-[#d81f3a] px-6 text-sm font-bold text-white hover:bg-[#b81830]",
										children: "Salvar configurações"
									})
								})
							]
						})
					]
				})
			]
		})]
	});
}
function KpiCard(props) {
	const valueTone = props.accent === "positive" ? "text-[#16794c]" : props.accent === "negative" ? "text-[#a6192e]" : "text-[#3a1d18]";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold text-[#6b4c45]",
				children: props.label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1.5 text-2xl font-extrabold tabular-nums tracking-tight ${valueTone}`,
				children: props.value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-[#7c6159]",
				children: props.sub
			})
		]
	});
}
function MiniStat(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between rounded-xl border border-[#e7dcd2] bg-white px-4 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs font-medium text-[#6b4c45]",
			children: props.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-bold tabular-nums",
			children: props.value
		})]
	});
}
//#endregion
export { RecoveryAdminPage as component };
