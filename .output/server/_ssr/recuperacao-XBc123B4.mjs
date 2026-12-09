import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as Bar, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
import { a as RefreshCw, c as CircleCheck, i as ShieldCheck, l as ChartColumn, n as TrendingUp, o as LogOut, r as SlidersHorizontal, s as Lock, t as Zap, u as ArrowLeft } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/recuperacao-XBc123B4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/admin/recuperacao.tsx?tsr-split=component";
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
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "min-h-screen bg-[#faf8f6] px-4 py-12 text-[#3a1d18]",
			"data-tsd-source": "/src/routes/admin/recuperacao.tsx:263:7",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-md",
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:264:9",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: "/",
					className: "mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#6b4c45] hover:text-[#3a1d18]",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:265:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, {
						className: "size-4",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:269:13"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 218,
						columnNumber: 13
					}, this), " Voltar para a loja Crocá"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 217,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "rounded-2xl border border-[#e7dcd2] bg-white p-7",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:272:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mb-4 flex items-center gap-3",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:273:13",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex size-10 items-center justify-center rounded-xl bg-[#fff1f3] text-[#d81f3a]",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:274:15",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lock, {
								className: "size-5",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:275:17"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 224,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 223,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:277:15",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-lg font-bold tracking-tight",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:278:17",
								children: "Crocá · Recuperação de Vendas"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 227,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs text-[#6b4c45]",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:279:17",
								children: authMode === "loading" ? "Verificando acesso..." : isSetup ? "Primeiro acesso — defina a senha do painel" : "Área restrita ao administrador"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 228,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 226,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 222,
						columnNumber: 13
					}, this), authMode !== "loading" && /* @__PURE__ */ (void 0)("form", {
						onSubmit: handleAuthSubmit,
						className: "space-y-4",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:290:15",
						children: [
							isSetup && /* @__PURE__ */ (void 0)("p", {
								className: "rounded-lg border border-[#f2dfd4] bg-[#fff8f1] p-3 text-xs leading-relaxed text-[#5c3d36]",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:292:19",
								children: [
									"Crie a senha de administrador abaixo (armazenada com hash seguro no servidor) ou configure",
									" ",
									/* @__PURE__ */ (void 0)("code", {
										className: "font-mono font-semibold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:294:21",
										children: "RECOVERY_ADMIN_PASSCODE"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 237,
										columnNumber: 21
									}, this),
									" em Settings → Secrets."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 235,
								columnNumber: 29
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:298:17",
								children: [/* @__PURE__ */ (void 0)("label", {
									htmlFor: "adm-pass",
									className: "mb-1.5 block text-xs font-semibold text-[#5c3d36]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:299:19",
									children: isSetup ? "Nova senha de administrador (mín. 8 caracteres)" : "Senha de administrador"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 241,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("input", {
									id: "adm-pass",
									type: "password",
									required: true,
									minLength: isSetup ? 8 : 1,
									autoComplete: isSetup ? "new-password" : "current-password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									className: "h-11 w-full rounded-lg border border-[#dccfc4] bg-white px-3 text-sm focus:border-[#d81f3a] focus:outline-none",
									placeholder: "••••••••",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:302:19"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 244,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 240,
								columnNumber: 17
							}, this),
							isSetup && /* @__PURE__ */ (void 0)("div", {
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:316:19",
								children: [/* @__PURE__ */ (void 0)("label", {
									htmlFor: "adm-pass-2",
									className: "mb-1.5 block text-xs font-semibold text-[#5c3d36]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:317:21",
									children: "Confirmar senha"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 248,
									columnNumber: 21
								}, this), /* @__PURE__ */ (void 0)("input", {
									id: "adm-pass-2",
									type: "password",
									required: true,
									minLength: 8,
									autoComplete: "new-password",
									value: confirmPassword,
									onChange: (e) => setConfirmPassword(e.target.value),
									className: "h-11 w-full rounded-lg border border-[#dccfc4] bg-white px-3 text-sm focus:border-[#d81f3a] focus:outline-none",
									placeholder: "Repita a senha",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:320:21"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 251,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 247,
								columnNumber: 29
							}, this),
							authError && /* @__PURE__ */ (void 0)("p", {
								role: "alert",
								className: "rounded-lg bg-[#fdecec] px-3 py-2 text-xs font-semibold text-[#a6192e]",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:335:19",
								children: authError
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 254,
								columnNumber: 31
							}, this),
							/* @__PURE__ */ (void 0)("button", {
								type: "submit",
								disabled: authSubmitting,
								className: "h-11 w-full rounded-lg bg-[#d81f3a] text-sm font-bold text-white transition-colors hover:bg-[#b81830] disabled:opacity-60",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:340:17",
								children: authSubmitting ? "Validando..." : isSetup ? "Criar senha e abrir painel" : "Entrar no painel"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 258,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 234,
						columnNumber: 40
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 221,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 216,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 215,
			columnNumber: 12
		}, this);
	}
	const summary = data?.summary;
	const chartData = (summary?.byCycle ?? []).map((c) => ({
		ciclo: `C0${c.cycleNumber}`,
		nome: c.name,
		impressoes: c.impressions,
		aceites: c.acceptances,
		receita: c.recoveredRevenueBrl
	}));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-[#faf8f6] text-[#3a1d18]",
		"data-tsd-source": "/src/routes/admin/recuperacao.tsx:369:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
			className: "sticky top-0 z-20 border-b border-[#e7dcd2] bg-white",
			"data-tsd-source": "/src/routes/admin/recuperacao.tsx:370:7",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6",
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:371:9",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center gap-3",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:372:11",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: "/croca/logo.svg",
						alt: "Crocá",
						className: "h-7 w-auto",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:373:13"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 278,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "border-l border-[#e7dcd2] pl-3",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:374:13",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
							className: "text-sm font-bold leading-tight sm:text-base",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:375:15",
							children: "Smart Exit & Recovery"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 280,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs text-[#6b4c45]",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:376:15",
							children: "8 Ciclos · Desconto Servidor · Grupo de Controle"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 281,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 279,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 277,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center gap-2",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:380:11",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#5c3d36] hover:bg-[#faf8f6]",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:381:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, {
								className: "size-3.5",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:385:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 287,
								columnNumber: 15
							}, this), " Loja"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 286,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							onClick: () => void fetchDashboard(authToken),
							disabled: loadingData,
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#5c3d36] hover:bg-[#faf8f6] disabled:opacity-50",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:387:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RefreshCw, {
								className: `size-3.5 ${loadingData ? "animate-spin" : ""}`,
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:393:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 290,
								columnNumber: 15
							}, this), " Atualizar"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 289,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							onClick: () => void handleLogout(),
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#e7dcd2] bg-white px-3 text-xs font-semibold text-[#a6192e] hover:bg-[#fff5f6]",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:395:13",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LogOut, {
								className: "size-3.5",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:400:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 293,
								columnNumber: 15
							}, this), " Sair"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 292,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 285,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 276,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
				className: "mx-auto flex max-w-7xl gap-1 px-4 sm:px-6",
				"aria-label": "Seções do painel",
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:405:9",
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
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						onClick: () => setTab(key),
						className: `inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${tab === key ? "border-[#d81f3a] text-[#d81f3a]" : "border-transparent text-[#6b4c45] hover:text-[#3a1d18]"}`,
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:413:15",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
							className: "size-4",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:423:17"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 318,
							columnNumber: 17
						}, this), label]
					}, key, true, {
						fileName: _jsxFileName,
						lineNumber: 317,
						columnNumber: 18
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 298,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 275,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
			className: "mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6",
			"data-tsd-source": "/src/routes/admin/recuperacao.tsx:431:7",
			children: [
				saveMessage && /* @__PURE__ */ (void 0)("div", {
					className: "flex items-center gap-2 rounded-xl border border-[#b9e4ce] bg-[#eefaf3] px-4 py-2.5 text-sm font-semibold text-[#16794c]",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:433:11",
					children: [
						/* @__PURE__ */ (void 0)(CircleCheck, {
							className: "size-4",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:434:13"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 327,
							columnNumber: 13
						}, this),
						" ",
						saveMessage
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 326,
					columnNumber: 25
				}, this),
				saveError && /* @__PURE__ */ (void 0)("div", {
					className: "rounded-xl border border-[#f5c2c7] bg-[#fdecec] px-4 py-2.5 text-sm font-semibold text-[#a6192e]",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:438:11",
					children: saveError
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 329,
					columnNumber: 23
				}, this),
				!data && loadingData && /* @__PURE__ */ (void 0)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:444:11",
					children: [
						1,
						2,
						3,
						4
					].map((n) => /* @__PURE__ */ (void 0)("div", {
						className: "h-28 animate-pulse rounded-xl border border-[#e7dcd2] bg-white p-5",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:446:15"
					}, n, false, {
						fileName: _jsxFileName,
						lineNumber: 334,
						columnNumber: 36
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 333,
					columnNumber: 34
				}, this),
				data && summary && tab === "overview" && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
					/* @__PURE__ */ (void 0)("section", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						"aria-label": "Indicadores principais",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:453:13",
						children: [
							/* @__PURE__ */ (void 0)(KpiCard, {
								label: "Taxa de Aceitação",
								value: pctText(summary.acceptanceRatePct),
								sub: `${summary.totalAcceptances} aceitas de ${summary.totalImpressions} exibidas`,
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:454:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 339,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(KpiCard, {
								label: "Conversão Recuperada",
								value: `${summary.paidOrders} pedidos`,
								sub: `${pctText(summary.recoveredConversionPct)} sobre impressões · ${brl(summary.recoveredRevenueBrl)}`,
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:459:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 340,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(KpiCard, {
								label: "Ticket Médio Recuperado",
								value: brl(summary.recoveredAovBrl),
								sub: `Desconto médio: ${brl(summary.avgDiscountBrl)}`,
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:464:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 341,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(KpiCard, {
								label: "Lucro Incremental",
								value: brl(summary.incrementalProfitBrl),
								sub: `Descontos concedidos: ${brl(summary.totalDiscountBrl)}`,
								accent: summary.incrementalProfitBrl >= 0 ? "positive" : "negative",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:469:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 342,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 338,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (void 0)("section", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
						"aria-label": "Funil operacional",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:477:13",
						children: [
							/* @__PURE__ */ (void 0)(MiniStat, {
								label: "Saídas detectadas",
								value: String(summary.totalExitIntents),
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:478:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 346,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(MiniStat, {
								label: "Checkouts iniciados (recuperação)",
								value: String(summary.checkoutsStarted),
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:479:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 347,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(MiniStat, {
								label: "Abandono pós-checkout",
								value: pctText(summary.postCheckoutAbandonmentPct),
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:480:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 348,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)(MiniStat, {
								label: "Tokens ativos válidos",
								value: String(data.activeTokensCount),
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:481:15"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 349,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 345,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (void 0)("section", {
						className: "grid gap-6 lg:grid-cols-3",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:484:13",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5 lg:col-span-2",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:485:15",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "mb-4 flex items-center justify-between",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:486:17",
								children: /* @__PURE__ */ (void 0)("div", {
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:487:19",
									children: [/* @__PURE__ */ (void 0)("h2", {
										className: "text-sm font-bold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:488:21",
										children: "Desempenho por Ciclo (C01 – C08)"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 356,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "text-xs text-[#6b4c45]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:489:21",
										children: "Receita recuperada (R$) e ofertas aceitas por campanha"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 357,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 355,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 354,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "h-64 w-full",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:492:17",
								children: /* @__PURE__ */ (void 0)(ResponsiveContainer, {
									width: "100%",
									height: "100%",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:493:19",
									children: /* @__PURE__ */ (void 0)(BarChart, {
										data: chartData,
										margin: {
											top: 8,
											right: 12,
											left: 0,
											bottom: 0
										},
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:494:21",
										children: [
											/* @__PURE__ */ (void 0)(CartesianGrid, {
												strokeDasharray: "3 3",
												stroke: "#efe6de",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:495:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 368,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)(XAxis, {
												dataKey: "ciclo",
												tick: {
													fontSize: 12,
													fill: "#6b4c45"
												},
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:496:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 369,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)(YAxis, {
												tick: {
													fontSize: 12,
													fill: "#6b4c45"
												},
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:497:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 373,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)(Tooltip, {
												contentStyle: {
													borderRadius: 10,
													borderColor: "#e7dcd2",
													fontSize: 12
												},
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:498:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 377,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)(Bar, {
												dataKey: "receita",
												name: "Receita (R$)",
												fill: "#d81f3a",
												radius: [
													6,
													6,
													0,
													0
												],
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:505:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 382,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)(Bar, {
												dataKey: "aceites",
												name: "Ofertas aceitas",
												fill: "#3a1d18",
												radius: [
													6,
													6,
													0,
													0
												],
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:506:23"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 383,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 362,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 361,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 360,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 353,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:512:15",
							children: [
								/* @__PURE__ */ (void 0)("div", {
									className: "mb-3 flex items-center gap-2",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:513:17",
									children: [/* @__PURE__ */ (void 0)(TrendingUp, {
										className: "size-4 text-[#d81f3a]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:514:19"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 391,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("h2", {
										className: "text-sm font-bold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:515:19",
										children: [
											"Grupo de Controle (",
											data.settings.controlGroupPct,
											"%)"
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 392,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 390,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (void 0)("p", {
									className: "mb-4 text-xs leading-relaxed text-[#6b4c45]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:517:17",
									children: "Compara visitantes expostos às campanhas contra o grupo de controle (sem pop-up) para medir compras que aconteceriam mesmo sem desconto."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 394,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (void 0)("dl", {
									className: "space-y-2.5 text-xs",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:521:17",
									children: [
										/* @__PURE__ */ (void 0)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:522:19",
											children: [/* @__PURE__ */ (void 0)("dt", {
												className: "text-[#6b4c45]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:523:21",
												children: "Conversão (Expostos)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 400,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("dd", {
												className: "font-bold tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:524:21",
												children: [
													pctText(summary.controlComparison.treatmentConversionPct),
													" (",
													summary.controlComparison.treatmentPaidOrders,
													"/",
													summary.controlComparison.treatmentVisitors,
													")"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 401,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 399,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:529:19",
											children: [/* @__PURE__ */ (void 0)("dt", {
												className: "text-[#6b4c45]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:530:21",
												children: "Conversão (Controle)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 407,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("dd", {
												className: "font-bold tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:531:21",
												children: [
													pctText(summary.controlComparison.controlConversionPct),
													" (",
													summary.controlComparison.controlPaidOrders,
													"/",
													summary.controlComparison.controlVisitors,
													")"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 408,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 406,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "flex justify-between border-b border-[#f3ebe4] pb-2",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:536:19",
											children: [/* @__PURE__ */ (void 0)("dt", {
												className: "text-[#6b4c45]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:537:21",
												children: "Ganho incremental (Lift)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 414,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("dd", {
												className: "font-bold tabular-nums text-[#16794c]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:538:21",
												children: [summary.controlComparison.incrementalLiftPct >= 0 ? "+" : "", pctText(summary.controlComparison.incrementalLiftPct)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 415,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 413,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (void 0)("div", {
											className: "flex justify-between",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:543:19",
											children: [/* @__PURE__ */ (void 0)("dt", {
												className: "text-[#6b4c45]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:544:21",
												children: "Comprariam sem desconto (est.)"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 421,
												columnNumber: 21
											}, this), /* @__PURE__ */ (void 0)("dd", {
												className: "font-bold tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:545:21",
												children: pctText(summary.controlComparison.estimatedBaselineOrdersPct)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 422,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 420,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 398,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 389,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 352,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (void 0)("section", {
						className: "overflow-hidden rounded-xl border border-[#e7dcd2] bg-white",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:553:13",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "border-b border-[#e7dcd2] px-5 py-3.5",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:554:15",
							children: /* @__PURE__ */ (void 0)("h2", {
								className: "text-sm font-bold",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:555:17",
								children: "Comparativo Detalhado dos 8 Ciclos"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 432,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 431,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "overflow-x-auto",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:557:15",
							children: /* @__PURE__ */ (void 0)("table", {
								className: "w-full text-left text-xs",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:558:17",
								children: [/* @__PURE__ */ (void 0)("thead", {
									className: "border-b border-[#e7dcd2] bg-[#faf8f6] text-[11px] font-semibold uppercase tracking-wide text-[#6b4c45]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:559:19",
									children: /* @__PURE__ */ (void 0)("tr", {
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:560:21",
										children: [
											/* @__PURE__ */ (void 0)("th", {
												className: "px-4 py-3",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:561:23",
												children: "Ciclo"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 438,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:562:23",
												children: "Status"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 439,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:563:23",
												children: "Desc."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 440,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:564:23",
												children: "Exibidas"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 441,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:565:23",
												children: "Aceitas"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 442,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:566:23",
												children: "Taxa Aceite"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 443,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:567:23",
												children: "Checkouts"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 444,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:568:23",
												children: "Pagos"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 445,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:569:23",
												children: "Receita"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 446,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (void 0)("th", {
												className: "px-4 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:570:23",
												children: "Lucro Incr."
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 447,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 437,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 436,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("tbody", {
									className: "divide-y divide-[#f1e9e2] tabular-nums",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:573:19",
									children: summary.byCycle.map((row) => /* @__PURE__ */ (void 0)("tr", {
										className: "hover:bg-[#fdfaf7]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:575:23",
										children: [
											/* @__PURE__ */ (void 0)("td", {
												className: "px-4 py-3 font-semibold",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:576:25",
												children: [/* @__PURE__ */ (void 0)("span", {
													className: "mr-1.5 text-[#a6192e]",
													"data-tsd-source": "/src/routes/admin/recuperacao.tsx:577:27",
													children: ["0", row.cycleNumber]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 453,
													columnNumber: 27
												}, this), row.name]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 452,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:580:25",
												children: /* @__PURE__ */ (void 0)("span", {
													className: `inline-block rounded px-2 py-0.5 text-[11px] font-semibold ${row.enabled ? "bg-[#eefaf3] text-[#16794c]" : "bg-[#f3eeea] text-[#7c6159]"}`,
													"data-tsd-source": "/src/routes/admin/recuperacao.tsx:581:27",
													children: row.enabled ? "Ativo" : "Pausado"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 457,
													columnNumber: 27
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 456,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right font-semibold",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:591:25",
												children: [row.discountPct, "%"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 461,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:592:25",
												children: row.impressions
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 462,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:593:25",
												children: row.acceptances
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 463,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:594:25",
												children: pctText(row.acceptanceRatePct)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 464,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:595:25",
												children: row.checkoutsStarted
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 465,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right font-bold",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:596:25",
												children: row.paidOrders
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 466,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-3 py-3 text-right font-semibold",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:597:25",
												children: brl(row.recoveredRevenueBrl)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 467,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("td", {
												className: "px-4 py-3 text-right font-semibold text-[#16794c]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:598:25",
												children: brl(row.incrementalProfitBrl)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 468,
												columnNumber: 25
											}, this)
										]
									}, row.campaignId, true, {
										fileName: _jsxFileName,
										lineNumber: 451,
										columnNumber: 49
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 450,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 435,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 434,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 430,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 337,
					columnNumber: 51
				}, this),
				data && tab === "campaigns" && /* @__PURE__ */ (void 0)("section", {
					className: "grid gap-6 lg:grid-cols-3",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:611:11",
					children: [/* @__PURE__ */ (void 0)("div", {
						className: "space-y-3 lg:col-span-2",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:612:13",
						children: data.campaigns.map((c) => {
							const metrics = data.summary.byCycle.find((m) => m.campaignId === c.id);
							return /* @__PURE__ */ (void 0)("div", {
								className: `rounded-xl border bg-white p-4 transition-colors ${editingId === c.id ? "border-[#d81f3a]" : "border-[#e7dcd2]"}`,
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:617:19",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:623:21",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "min-w-0 flex-1",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:624:23",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "flex flex-wrap items-center gap-2",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:625:25",
												children: [
													/* @__PURE__ */ (void 0)("span", {
														className: "rounded bg-[#fff1f3] px-2 py-0.5 text-[11px] font-bold text-[#a6192e]",
														"data-tsd-source": "/src/routes/admin/recuperacao.tsx:626:27",
														children: ["CICLO 0", c.cycleNumber]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 487,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("h3", {
														className: "text-sm font-bold",
														"data-tsd-source": "/src/routes/admin/recuperacao.tsx:629:27",
														children: c.name
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 490,
														columnNumber: 27
													}, this),
													/* @__PURE__ */ (void 0)("span", {
														className: "text-xs font-bold tabular-nums text-[#d81f3a]",
														"data-tsd-source": "/src/routes/admin/recuperacao.tsx:630:27",
														children: [c.discountPct, "% OFF"]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 491,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 486,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1 text-xs text-[#6b4c45]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:634:25",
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
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 495,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-1.5 text-xs italic text-[#4d2f29]",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:638:25",
												children: [
													"“",
													c.headline,
													"”"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 499,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 485,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "flex items-center gap-2",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:641:23",
										children: [/* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => void toggleCampaign(c),
											className: `h-8 rounded-lg px-3 text-xs font-semibold transition-colors ${c.enabled ? "bg-[#eefaf3] text-[#16794c] hover:bg-[#dff4e7]" : "bg-[#f3eeea] text-[#6b4c45] hover:bg-[#e8dfd7]"}`,
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:642:25",
											children: c.enabled ? "Ativo" : "Pausado"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 503,
											columnNumber: 25
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => {
												setEditingId(c.id);
												setDraftCampaign({ ...c });
											},
											className: "inline-flex h-8 items-center gap-1 rounded-lg border border-[#dccfc4] px-3 text-xs font-semibold hover:bg-[#faf8f6]",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:653:25",
											children: [/* @__PURE__ */ (void 0)(SlidersHorizontal, {
												className: "size-3.5",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:661:27"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 512,
												columnNumber: 27
											}, this), " Editar"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 506,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 502,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 484,
									columnNumber: 21
								}, this), metrics && /* @__PURE__ */ (void 0)("div", {
									className: "mt-3 flex flex-wrap gap-4 border-t border-[#f3ebe4] pt-2.5 text-[11px] tabular-nums text-[#6b4c45]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:667:23",
									children: [
										/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:668:25",
											children: ["Exibidas: ", /* @__PURE__ */ (void 0)("strong", {
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:668:41",
												children: metrics.impressions
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 518,
												columnNumber: 100
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 518,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:669:25",
											children: [
												"Aceitas: ",
												/* @__PURE__ */ (void 0)("strong", {
													"data-tsd-source": "/src/routes/admin/recuperacao.tsx:669:40",
													children: metrics.acceptances
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 519,
													columnNumber: 99
												}, this),
												" (",
												pctText(metrics.acceptanceRatePct),
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 519,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:670:25",
											children: ["Pagos: ", /* @__PURE__ */ (void 0)("strong", {
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:670:38",
												children: metrics.paidOrders
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 520,
												columnNumber: 97
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 520,
											columnNumber: 25
										}, this),
										/* @__PURE__ */ (void 0)("span", {
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:671:25",
											children: ["Receita: ", /* @__PURE__ */ (void 0)("strong", {
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:671:40",
												children: brl(metrics.recoveredRevenueBrl)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 521,
												columnNumber: 99
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 521,
											columnNumber: 25
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 517,
									columnNumber: 33
								}, this)]
							}, c.id, true, {
								fileName: _jsxFileName,
								lineNumber: 483,
								columnNumber: 20
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 479,
						columnNumber: 13
					}, this), /* @__PURE__ */ (void 0)("div", {
						className: "lg:sticky lg:top-28 lg:self-start",
						"data-tsd-source": "/src/routes/admin/recuperacao.tsx:679:13",
						children: /* @__PURE__ */ (void 0)("div", {
							className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:680:15",
							children: draftCampaign ? /* @__PURE__ */ (void 0)("form", {
								onSubmit: saveCampaignDraft,
								className: "space-y-3.5",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:682:19",
								children: [
									/* @__PURE__ */ (void 0)("div", {
										className: "flex items-center justify-between border-b border-[#f1e9e2] pb-2.5",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:683:21",
										children: [/* @__PURE__ */ (void 0)("h2", {
											className: "text-sm font-bold",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:684:23",
											children: ["Editar Ciclo 0", draftCampaign.cycleNumber]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 531,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => {
												setEditingId(null);
												setDraftCampaign(null);
											},
											className: "text-xs font-semibold text-[#6b4c45] hover:text-[#3a1d18]",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:685:23",
											children: "Fechar"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 532,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 530,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "grid grid-cols-2 gap-3",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:697:21",
										children: [/* @__PURE__ */ (void 0)("label", {
											className: "block text-xs font-semibold",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:698:23",
											children: ["Desconto (%)", /* @__PURE__ */ (void 0)("input", {
												type: "number",
												step: "0.5",
												min: 0,
												max: data.settings.maxDiscountPct,
												value: draftCampaign.discountPct,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													discountPct: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:700:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 543,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 541,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("label", {
											className: "block text-xs font-semibold",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:712:23",
											children: ["Validade (min)", /* @__PURE__ */ (void 0)("input", {
												type: "number",
												min: 5,
												max: 1440,
												value: draftCampaign.ttlMinutes,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													ttlMinutes: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:714:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 550,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 548,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 540,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("div", {
										className: "grid grid-cols-2 gap-3",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:727:21",
										children: [/* @__PURE__ */ (void 0)("label", {
											className: "block text-xs font-semibold",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:728:23",
											children: ["Limite / visitante / dia", /* @__PURE__ */ (void 0)("input", {
												type: "number",
												min: 1,
												max: 5,
												value: draftCampaign.maxPerVisitorPerDay,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													maxPerVisitorPerDay: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:730:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 560,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 558,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("label", {
											className: "block text-xs font-semibold",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:741:23",
											children: ["Atraso gatilho (seg)", /* @__PURE__ */ (void 0)("input", {
												type: "number",
												min: 0,
												max: 300,
												value: draftCampaign.delaySeconds,
												onChange: (e) => setDraftCampaign({
													...draftCampaign,
													delaySeconds: Number(e.target.value)
												}),
												className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm tabular-nums",
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:743:25"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 567,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 565,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 557,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("label", {
										className: "block text-xs font-semibold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:756:21",
										children: ["Título da oferta", /* @__PURE__ */ (void 0)("input", {
											type: "text",
											required: true,
											maxLength: 200,
											value: draftCampaign.headline,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												headline: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:758:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 576,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 574,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("label", {
										className: "block text-xs font-semibold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:768:21",
										children: ["Subtítulo", /* @__PURE__ */ (void 0)("input", {
											type: "text",
											required: true,
											maxLength: 200,
											value: draftCampaign.subheadline,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												subheadline: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:770:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 584,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 582,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("label", {
										className: "block text-xs font-semibold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:780:21",
										children: ["Descrição", /* @__PURE__ */ (void 0)("textarea", {
											rows: 3,
											required: true,
											maxLength: 320,
											value: draftCampaign.body,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												body: e.target.value
											}),
											className: "mt-1 w-full rounded-lg border border-[#dccfc4] p-2.5 text-sm",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:782:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 592,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 590,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("label", {
										className: "block text-xs font-semibold",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:792:21",
										children: ["Texto do botão (CTA)", /* @__PURE__ */ (void 0)("input", {
											type: "text",
											required: true,
											maxLength: 60,
											value: draftCampaign.ctaLabel,
											onChange: (e) => setDraftCampaign({
												...draftCampaign,
												ctaLabel: e.target.value
											}),
											className: "mt-1 h-9 w-full rounded-lg border border-[#dccfc4] px-2.5 text-sm",
											"data-tsd-source": "/src/routes/admin/recuperacao.tsx:794:23"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 600,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 598,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "text-[11px] text-[#6b4c45]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:804:21",
										children: [
											"Teto seguro calculado pela margem atual: ",
											/* @__PURE__ */ (void 0)("strong", {
												"data-tsd-source": "/src/routes/admin/recuperacao.tsx:805:64",
												children: [data.maxSafeDiscountPct, "% OFF"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 607,
												columnNumber: 64
											}, this),
											"."
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 606,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (void 0)("button", {
										type: "submit",
										className: "h-10 w-full rounded-lg bg-[#d81f3a] text-sm font-bold text-white hover:bg-[#b81830]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:808:21",
										children: "Salvar campanha"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 610,
										columnNumber: 21
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 529,
								columnNumber: 34
							}, this) : /* @__PURE__ */ (void 0)("div", {
								className: "py-6 text-center text-xs text-[#6b4c45]",
								"data-tsd-source": "/src/routes/admin/recuperacao.tsx:816:19",
								children: [
									"Selecione ",
									/* @__PURE__ */ (void 0)("strong", {
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:817:31",
										children: "Editar"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 614,
										columnNumber: 31
									}, this),
									" em qualquer um dos 8 ciclos para alterar mensagem, CTA, percentual de desconto, validade ou frequência."
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 613,
								columnNumber: 29
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 528,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 527,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 478,
					columnNumber: 41
				}, this),
				data && draftSettings && tab === "settings" && /* @__PURE__ */ (void 0)("section", {
					className: "max-w-2xl rounded-xl border border-[#e7dcd2] bg-white p-6",
					"data-tsd-source": "/src/routes/admin/recuperacao.tsx:827:11",
					children: [
						/* @__PURE__ */ (void 0)("h2", {
							className: "text-base font-bold",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:828:13",
							children: "Limites de Margem, Frequência e Grupo de Controle"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 622,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("p", {
							className: "mt-1 text-xs text-[#6b4c45]",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:829:13",
							children: "Toda oferta emitida pelo servidor passa por estas proteções antes de gerar o token promocional."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 623,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "mt-4 rounded-lg border border-[#f2dfd4] bg-[#fff8f1] p-3.5 text-xs",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:833:13",
							children: [
								"Desconto máximo permitido agora sem romper a margem mínima:",
								" ",
								/* @__PURE__ */ (void 0)("strong", {
									className: "tabular-nums text-[#a6192e]",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:835:15",
									children: [data.maxSafeDiscountPct, "% OFF"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 629,
									columnNumber: 15
								}, this),
								" por pacote de 250 g (R$ 35,89)."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 627,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (void 0)("form", {
							onSubmit: saveSettingsDraft,
							className: "mt-5 grid gap-4 sm:grid-cols-2",
							"data-tsd-source": "/src/routes/admin/recuperacao.tsx:839:13",
							children: [
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:840:15",
									children: ["Custo unitário por pacote 250 g (R$)", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										step: "0.1",
										min: 1,
										max: 200,
										value: draftSettings.unitCostBrl,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											unitCostBrl: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:842:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 636,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 634,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:853:15",
									children: ["Margem bruta mínima (%)", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										step: "1",
										min: 5,
										max: 85,
										value: draftSettings.minMarginPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											minMarginPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:855:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 644,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 642,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:866:15",
									children: ["Teto máximo de desconto (%)", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										step: "1",
										min: 1,
										max: 50,
										value: draftSettings.maxDiscountPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											maxDiscountPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:868:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 652,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 650,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:879:15",
									children: ["Grupo de controle sem pop-up (%)", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										step: "1",
										min: 0,
										max: 50,
										value: draftSettings.controlGroupPct,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											controlGroupPct: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:881:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 660,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 658,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:892:15",
									children: ["Máx. ofertas por sessão", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										min: 1,
										max: 5,
										value: draftSettings.sessionMaxOffers,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											sessionMaxOffers: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:894:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 668,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 666,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "block text-xs font-semibold",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:904:15",
									children: ["Intervalo mínimo entre ofertas (seg)", /* @__PURE__ */ (void 0)("input", {
										type: "number",
										min: 10,
										max: 600,
										value: draftSettings.minCooldownSeconds,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											minCooldownSeconds: Number(e.target.value)
										}),
										className: "mt-1 h-10 w-full rounded-lg border border-[#dccfc4] px-3 text-sm tabular-nums",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:906:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 676,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 674,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("label", {
									className: "flex items-center gap-2.5 text-xs font-semibold sm:col-span-2",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:916:15",
									children: [/* @__PURE__ */ (void 0)("input", {
										type: "checkbox",
										checked: draftSettings.enableMobileTriggers,
										onChange: (e) => setDraftSettings({
											...draftSettings,
											enableMobileTriggers: e.target.checked
										}),
										className: "size-4 accent-[#d81f3a]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:917:17"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 683,
										columnNumber: 17
									}, this), "Ativar gatilhos seguros no mobile (sem bloquear gestos ou botão voltar)"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 682,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "sm:col-span-2",
									"data-tsd-source": "/src/routes/admin/recuperacao.tsx:928:15",
									children: /* @__PURE__ */ (void 0)("button", {
										type: "submit",
										className: "h-10 rounded-lg bg-[#d81f3a] px-6 text-sm font-bold text-white hover:bg-[#b81830]",
										"data-tsd-source": "/src/routes/admin/recuperacao.tsx:929:17",
										children: "Salvar configurações"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 691,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 690,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 633,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 621,
					columnNumber: 57
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 325,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 274,
		columnNumber: 10
	}, this);
}
function KpiCard(props) {
	const valueTone = props.accent === "positive" ? "text-[#16794c]" : props.accent === "negative" ? "text-[#a6192e]" : "text-[#3a1d18]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "rounded-xl border border-[#e7dcd2] bg-white p-5",
		"data-tsd-source": "/src/routes/admin/recuperacao.tsx:952:5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-xs font-semibold text-[#6b4c45]",
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:953:7",
				children: props.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 708,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: `mt-1.5 text-2xl font-extrabold tabular-nums tracking-tight ${valueTone}`,
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:954:7",
				children: props.value
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 709,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1 text-xs text-[#7c6159]",
				"data-tsd-source": "/src/routes/admin/recuperacao.tsx:955:7",
				children: props.sub
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 710,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 707,
		columnNumber: 10
	}, this);
}
function MiniStat(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex items-center justify-between rounded-xl border border-[#e7dcd2] bg-white px-4 py-3",
		"data-tsd-source": "/src/routes/admin/recuperacao.tsx:962:5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "text-xs font-medium text-[#6b4c45]",
			"data-tsd-source": "/src/routes/admin/recuperacao.tsx:963:7",
			children: props.label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 718,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "text-sm font-bold tabular-nums",
			"data-tsd-source": "/src/routes/admin/recuperacao.tsx:964:7",
			children: props.value
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 719,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 717,
		columnNumber: 10
	}, this);
}
//#endregion
export { RecoveryAdminPage as component };
