import { i as __toESM } from "../_runtime.mjs";
import { d as findKit } from "./cart-5r5xYibk.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as StoreChrome, t as ProductImage } from "./StoreChrome-CFv25nSB.mjs";
import { a as getRelatedProducts } from "./catalog-CjlGqwke.mjs";
import { a as getQuizProduct, i as computeProdutoRecommendation, n as PARA_QUEM_OPTIONS, o as kitChoices, r as Route, t as FREQUENCIA_OPTIONS } from "./quizz_._slug-B8SXcMBJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quizz_._slug-e1lLjd8c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var P = "/croca/produtos";
var PROC = {
	selecao: `${P}/processo-selecao.webp`,
	liof: `${P}/processo-liofilizacao.webp`,
	drageado: `${P}/processo-drageado.webp`,
	envio: `${P}/processo-envio.webp`
};
function slides(slug, name) {
	return [
		{
			id: "mao",
			type: "image",
			src: `${P}/${slug}-mao.webp`,
			thumb: `${P}/${slug}-mao.webp`,
			caption: `${name} na mão, pronto para a primeira mordida.`,
			label: "Na mão"
		},
		{
			id: "detalhe",
			type: "image",
			src: `${P}/${slug}-detalhe.webp`,
			thumb: `${P}/${slug}-detalhe.webp`,
			caption: `Close do ${name}.`,
			label: "Detalhe"
		},
		{
			id: "mesa",
			type: "image",
			src: `${P}/${slug}-mesa.webp`,
			thumb: `${P}/${slug}-mesa.webp`,
			caption: `${name} servido na mesa.`,
			label: "Na mesa"
		},
		{
			id: "pacote",
			type: "image",
			src: `${P}/${slug}.webp`,
			thumb: `${P}/${slug}.webp`,
			caption: `Pacote ${name} · 250 g.`,
			label: "Pacote"
		},
		{
			id: "envio",
			type: "image",
			src: PROC.envio,
			thumb: PROC.envio,
			caption: "Pacotes selados, prontos para envio.",
			label: "Envio"
		}
	];
}
var CHOC_ROWS = (other) => [
	{
		label: "Preparo",
		croca: "Pronto: é só abrir o pacote",
		other: "Derreter, banhar e esperar firmar"
	},
	{
		label: "Cozinha",
		croca: "Nenhuma bagunça",
		other: "Panela, tigela e chocolate no balcão"
	},
	{
		label: "Embalagem",
		croca: "Pacote selado de 250 g",
		other
	},
	{
		label: "Levar na bolsa",
		croca: "Sim, no pacote selado",
		other: "Difícil: derrete e amassa"
	},
	{
		label: "Para presentear",
		croca: "Pronto, já embalado",
		other: "Precisa de caixa e cuidado"
	}
];
var FRUIT_ROWS = (fresh) => [
	{
		label: "Preparo",
		croca: "Pronto: é só abrir o pacote",
		other: `${fresh}: lavar, descascar, cortar`
	},
	{
		label: "Textura",
		croca: "Leve e crocante",
		other: "Macia e suculenta"
	},
	{
		label: "Embalagem",
		croca: "Pacote selado de 250 g",
		other: "Pote ou saco da feira"
	},
	{
		label: "Levar na bolsa",
		croca: "Sim, sem melar",
		other: "Mela e amassa"
	}
];
var MEDIA = {
	"raspberry-white": {
		heroTitle: {
			before: "Você ainda não experimentou uma ",
			italic: "framboesa assim",
			after: "."
		},
		heroLead: "Framboesa crocante envolvida em chocolate branco cremoso: o azedinho da fruta e a doçura do chocolate na mesma mordida.",
		heroSlides: slides("raspberry-white", "Raspberry White"),
		sensationTitle: {
			before: "Uma mordida, ",
			italic: "dois mundos",
			after: "."
		},
		sensationLead: "O chocolate branco derrete primeiro. Depois vem a framboesa, com seu sabor marcante.",
		sensationMedia: slides("raspberry-white", "Raspberry White")[1],
		sensationCaption: "O branco cremoso por fora e a framboesa por dentro.",
		processTitle: {
			before: "Da framboesa ao ",
			italic: "chocolate branco",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Framboesa com chocolate branco, ",
			italic: "sem trabalho",
			after: "."
		},
		compareLead: "Fazer em casa dá trabalho e não dura na bolsa. O Raspberry White já vem pronto, no pacote.",
		competitor: "Feito em casa",
		compareRows: CHOC_ROWS("Pote ou travessa"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Raspberry White",
			after: "?"
		}
	},
	"grape-noir": {
		heroTitle: {
			before: "Você ainda não experimentou uma ",
			italic: "uva assim",
			after: "."
		},
		heroLead: "Uva envolvida em chocolate amargo: o frutado da uva com a intensidade do cacau, para quem gosta de sabores marcantes.",
		heroSlides: slides("grape-noir", "Grape Noir"),
		sensationTitle: {
			before: "Cacau intenso, ",
			italic: "fruta no centro",
			after: "."
		},
		sensationLead: "A casquinha de chocolate amargo abre a mordida. A uva vem logo depois e equilibra o amargor.",
		sensationMedia: slides("grape-noir", "Grape Noir")[1],
		sensationCaption: "Chocolate amargo por fora, uva por dentro.",
		processTitle: {
			before: "Da uva ao ",
			italic: "cacau intenso",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Uva com chocolate, ",
			italic: "sem sujar a cozinha",
			after: "."
		},
		compareLead: "O bombom de uva feito em casa dá trabalho e precisa de geladeira. O Grape Noir vem pronto no pacote.",
		competitor: "Bombom de uva caseiro",
		compareRows: CHOC_ROWS("Travessa na geladeira"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Grape Noir",
			after: "?"
		}
	},
	"banana-bites": {
		heroTitle: {
			before: "O clássico ",
			italic: "banana com chocolate",
			after: ", em bites."
		},
		heroLead: "Pedaços de banana cobertos de chocolate, num formato pequeno para beliscar e dividir.",
		heroSlides: slides("banana-bites", "Banana Bites"),
		sensationTitle: {
			before: "Pequenos bites, ",
			italic: "grandes momentos",
			after: "."
		},
		sensationLead: "Banana e chocolate: a combinação que todo mundo conhece, pronta para abrir e dividir.",
		sensationMedia: slides("banana-bites", "Banana Bites")[1],
		sensationCaption: "Banana coberta de chocolate em pedaços pequenos.",
		processTitle: {
			before: "Da banana ao ",
			italic: "chocolate",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Banana com chocolate, ",
			italic: "sem congelar nada",
			after: "."
		},
		compareLead: "A receita caseira precisa de freezer e não sai de casa. O Banana Bites vem pronto no pacote.",
		competitor: "Receita caseira",
		compareRows: CHOC_ROWS("Pote no freezer"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Banana Bites",
			after: "?"
		}
	},
	"almond-crunch": {
		heroTitle: {
			before: "Crocância ",
			italic: "em dobro",
			after: "."
		},
		heroLead: "Amêndoas cobertas de chocolate: a textura da castanha com uma cobertura que derrete devagar.",
		heroSlides: slides("almond-crunch", "Almond Crunch"),
		sensationTitle: {
			before: "Amêndoa e chocolate, ",
			italic: "do jeito certo",
			after: "."
		},
		sensationLead: "Primeiro o chocolate, depois o estalo da amêndoa. Combina muito com café.",
		sensationMedia: slides("almond-crunch", "Almond Crunch")[1],
		sensationCaption: "Amêndoa inteira dentro da cobertura de chocolate.",
		processTitle: {
			before: "Da amêndoa ao ",
			italic: "drageado",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Amêndoa com chocolate, ",
			italic: "pronta para o café",
			after: "."
		},
		compareLead: "Dragear em casa é trabalhoso. O Almond Crunch já vem drageado e embalado.",
		competitor: "Feito em casa",
		compareRows: CHOC_ROWS("Pote"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Almond Crunch",
			after: "?"
		}
	},
	"pistachio-dark": {
		heroTitle: {
			before: "Pistache com ",
			italic: "chocolate amargo",
			after: "."
		},
		heroLead: "Pistaches envolvidos em chocolate amargo, numa combinação intensa para quem prefere menos doce.",
		heroSlides: slides("pistachio-dark", "Pistachio Dark"),
		sensationTitle: {
			before: "O verde do pistache, ",
			italic: "o escuro do cacau",
			after: "."
		},
		sensationLead: "Uma combinação gourmet para degustar devagar ou presentear.",
		sensationMedia: slides("pistachio-dark", "Pistachio Dark")[1],
		sensationCaption: "Pistache dentro da casquinha de chocolate amargo.",
		processTitle: {
			before: "Do pistache ao ",
			italic: "cacau intenso",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Pistache com chocolate, ",
			italic: "sem fila",
			after: "."
		},
		compareLead: "Sem derreter chocolate nem caçar pistache: o Pistachio Dark vem pronto no pacote.",
		competitor: "Feito em casa",
		compareRows: CHOC_ROWS("Pote"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Pistachio Dark",
			after: "?"
		}
	},
	"fruit-mix": {
		heroTitle: {
			before: "Várias frutas, ",
			italic: "um só crocante",
			after: "."
		},
		heroLead: "Uma seleção de frutas liofilizadas no mesmo pacote: cores, formatos e sabores diferentes, todos leves e crocantes.",
		heroSlides: slides("fruit-mix", "Fruit Mix"),
		sensationTitle: {
			before: "Cada fruta, ",
			italic: "uma surpresa",
			after: "."
		},
		sensationLead: "A liofilização tira a água sem cozinhar a fruta: fica leve e estala na mordida.",
		sensationMedia: slides("fruit-mix", "Fruit Mix")[1],
		sensationCaption: "Frutas liofilizadas variadas, leves e crocantes.",
		processTitle: {
			before: "Da fruta fresca ao ",
			italic: "crocante",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Fruta de verdade, ",
			italic: "sem melar",
			after: "."
		},
		compareLead: "A fruta fresca mela e estraga rápido. O Fruit Mix vai na bolsa e fica crocante.",
		competitor: "Fruta fresca",
		compareRows: FRUIT_ROWS("Fruta fresca"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Fruit Mix",
			after: "?"
		}
	},
	"mango-crisps": {
		heroTitle: {
			before: "Você ainda não experimentou uma ",
			italic: "manga assim",
			after: "."
		},
		heroLead: "Fatias de manga liofilizada: o sabor tropical da fruta numa textura leve e crocante.",
		heroSlides: slides("mango-crisps", "Mango Crisps"),
		sensationTitle: {
			before: "Parece bala, ",
			italic: "é só manga",
			after: "."
		},
		sensationLead: "A fatia estala na mordida e libera o aroma tropical da manga.",
		sensationMedia: slides("mango-crisps", "Mango Crisps")[1],
		sensationCaption: "Fatias de manga leves e crocantes.",
		processTitle: {
			before: "Da manga madura às ",
			italic: "fatias crocantes",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Manga de verdade, ",
			italic: "sem descascar",
			after: "."
		},
		compareLead: "A manga fresca dá trabalho e mela. O Mango Crisps vem pronto e vai na bolsa.",
		competitor: "Manga fresca",
		compareRows: FRUIT_ROWS("Manga fresca"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Mango Crisps",
			after: "?"
		}
	},
	"date-pistachio": {
		heroTitle: {
			before: "Tâmara recheada com ",
			italic: "pistache",
			after: "."
		},
		heroLead: "A maciez e a doçura da tâmara com o sabor marcante do pistache, pronta para servir.",
		heroSlides: slides("date-pistachio", "Date Pistachio"),
		sensationTitle: {
			before: "Macia por fora, ",
			italic: "verde por dentro",
			after: "."
		},
		sensationLead: "Uma sobremesa gourmet que não precisa de cozinha: abra e sirva.",
		sensationMedia: slides("date-pistachio", "Date Pistachio")[1],
		sensationCaption: "Tâmara recheada com pistache.",
		processTitle: {
			before: "Da tâmara ao ",
			italic: "recheio de pistache",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "A entradinha que impressiona, ",
			italic: "sem cozinhar",
			after: "."
		},
		compareLead: "Rechear tâmara em casa leva tempo. O Date Pistachio já vem recheado e embalado.",
		competitor: "Feito em casa",
		compareRows: CHOC_ROWS("Prato ou pote").filter((r) => r.label !== "Levar na bolsa"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Date Pistachio",
			after: "?"
		}
	},
	"fruit-selection": {
		heroTitle: {
			before: "Frutas e chocolate, ",
			italic: "em seleção",
			after: "."
		},
		heroLead: "Uma seleção de frutas secas com chocolate para degustar, dividir e presentear.",
		heroSlides: slides("fruit-selection", "Fruit Selection"),
		sensationTitle: {
			before: "Qual você ",
			italic: "come primeiro",
			after: "?"
		},
		sensationLead: "Frutas, coberturas e combinações diferentes no mesmo pacote.",
		sensationMedia: slides("fruit-selection", "Fruit Selection")[1],
		sensationCaption: "Frutas secas com chocolate, em combinações variadas.",
		processTitle: {
			before: "Da fruta à ",
			italic: "seleção",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Uma seleção pronta, ",
			italic: "para presentear",
			after: "."
		},
		compareLead: "Montar uma seleção em casa dá trabalho. O Fruit Selection já vem pronto no pacote.",
		competitor: "Montar em casa",
		compareRows: CHOC_ROWS("Caixa ou pote"),
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Fruit Selection",
			after: "?"
		}
	},
	"yogurt-cubes": {
		heroTitle: {
			before: "Iogurte… ",
			italic: "crocante",
			after: "?"
		},
		heroLead: "Cubos de iogurte liofilizados: crocantes na mordida, que se dissolvem delicadamente na boca.",
		heroSlides: slides("yogurt-cubes", "Yogurt Cubes"),
		sensationTitle: {
			before: "Estala, ",
			italic: "depois derrete",
			after: "."
		},
		sensationLead: "Uma textura diferente de tudo: o cubo é crocante e se desfaz na boca.",
		sensationMedia: slides("yogurt-cubes", "Yogurt Cubes")[1],
		sensationCaption: "Cubos de iogurte liofilizados.",
		processTitle: {
			before: "Do iogurte ao ",
			italic: "cubo crocante",
			after: "."
		},
		processMedia: [],
		compareTitle: {
			before: "Iogurte que ",
			italic: "vai na bolsa",
			after: "."
		},
		compareLead: "O iogurte de pote precisa de geladeira e colher. O Yogurt Cubes vai no pacote.",
		competitor: "Iogurte de pote",
		compareRows: [
			{
				label: "Preparo",
				croca: "Pronto: é só abrir o pacote",
				other: "Precisa de colher"
			},
			{
				label: "Textura",
				croca: "Crocante que derrete",
				other: "Cremosa"
			},
			{
				label: "Embalagem",
				croca: "Pacote selado de 250 g",
				other: "Pote na geladeira"
			},
			{
				label: "Levar na bolsa",
				croca: "Sim, sem geladeira",
				other: "Precisa de refrigeração"
			}
		],
		finalTitle: {
			before: "Pronto para provar o seu ",
			italic: "Yogurt Cubes",
			after: "?"
		}
	}
};
function getProdutoQuizMedia(slug) {
	return MEDIA[slug] ?? null;
}
Object.keys(MEDIA);
/** Etapas de "Como é feito": textos do catálogo + mídia do manifesto (ou a imagem do catálogo). */
function processSteps(product, media) {
	return product.howItIsMade.steps.map((s) => {
		const m = media.processMedia.find((x) => x.step === s.step);
		return {
			step: s.step,
			title: s.title,
			description: s.description,
			badge: s.badgeLabel,
			type: m?.type ?? "image",
			src: m?.src ?? s.image,
			poster: m?.poster,
			alt: s.imageAlt
		};
	});
}
var WAITLIST_KEY = "croca-waitlist-v1";
function saveQuizWaitlist(slug, email, items) {
	if (typeof window === "undefined") return;
	try {
		const raw = window.localStorage.getItem(WAITLIST_KEY);
		const list = raw ? JSON.parse(raw) : [];
		list.push({
			slug,
			email: email.trim().toLowerCase(),
			items,
			savedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		window.localStorage.setItem(WAITLIST_KEY, JSON.stringify(list));
	} catch {}
}
function addSelection(items, id, qty = 1) {
	const idx = items.findIndex((i) => i.id === id);
	if (idx >= 0) return items.map((item, i) => i === idx ? {
		...item,
		qty: Math.min(20, item.qty + qty)
	} : item);
	return [...items, {
		id,
		qty: Math.max(1, qty)
	}];
}
function setSelectionQty(items, id, qty) {
	if (qty <= 0) return items.filter((i) => i.id !== id);
	return items.map((i) => i.id === id ? {
		...i,
		qty: Math.min(20, qty)
	} : i);
}
var ARROW = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
	width: "18",
	height: "18",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "2.3",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": "true",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M5 12h14M13 5l7 7-7 7" })
});
function ProdutoQuizPage() {
	const { slug } = Route.useLoaderData();
	const product = getQuizProduct(slug);
	const media = getProdutoQuizMedia(slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProdutoQuizFunnel, {
		product,
		media
	}, product.slug);
}
function ProdutoQuizFunnel({ product, media }) {
	const funnelTopRef = (0, import_react.useRef)(null);
	const short = product.name.replace(/^Crocá\s+/, "");
	const choices = (0, import_react.useMemo)(() => kitChoices(product), [product]);
	const related = (0, import_react.useMemo)(() => getRelatedProducts(product), [product]);
	const [stage, setStage] = (0, import_react.useState)("entrada");
	const [heroIdx, setHeroIdx] = (0, import_react.useState)(0);
	const [heroMuted, setHeroMuted] = (0, import_react.useState)(true);
	const [sensationMuted, setSensationMuted] = (0, import_react.useState)(true);
	const [processIdx, setProcessIdx] = (0, import_react.useState)(0);
	const [processMuted, setProcessMuted] = (0, import_react.useState)(true);
	const heroVideoRef = (0, import_react.useRef)(null);
	const sensationVideoRef = (0, import_react.useRef)(null);
	const [answers, setAnswers] = (0, import_react.useState)({
		momento: null,
		paraQuem: null,
		frequencia: null
	});
	const recommendation = (0, import_react.useMemo)(() => computeProdutoRecommendation(product, answers), [product, answers]);
	const [kitIds, setKitIds] = (0, import_react.useState)(recommendation.kitIds);
	const [editingSlot, setEditingSlot] = (0, import_react.useState)(null);
	const [selectedItems, setSelectedItems] = (0, import_react.useState)([{
		id: product.id,
		qty: 1
	}]);
	const [waitlistEmail, setWaitlistEmail] = (0, import_react.useState)("");
	const [waitlistSaved, setWaitlistSaved] = (0, import_react.useState)(false);
	const goStage = (next) => {
		setStage(next);
		requestAnimationFrame(() => funnelTopRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		}));
	};
	const reveal = () => {
		const rec = computeProdutoRecommendation(product, answers);
		setKitIds(rec.kitIds);
		setSelectedItems([{
			id: product.id,
			qty: rec.qty
		}]);
		goStage("recomendacao");
	};
	const chooseSingle = (qty) => {
		setSelectedItems([{
			id: product.id,
			qty
		}]);
		setWaitlistSaved(false);
		goStage("finalizacao");
	};
	const chooseKit = () => {
		let next = [];
		for (const id of kitIds) next = addSelection(next, id, 1);
		setSelectedItems(next);
		setWaitlistSaved(false);
		goStage("finalizacao");
	};
	const handleWaitlistSubmit = (e) => {
		e.preventDefault();
		const trimmed = waitlistEmail.trim();
		if (!trimmed || !trimmed.includes("@")) return;
		saveQuizWaitlist(product.slug, trimmed, selectedItems);
		setWaitlistSaved(true);
		setWaitlistEmail("");
	};
	const totalCount = selectedItems.reduce((sum, item) => sum + item.qty, 0);
	const heroSlide = media.heroSlides[heroIdx] ?? media.heroSlides[0];
	const steps = processSteps(product, media);
	const activeStep = steps[processIdx] ?? steps[0];
	const toggleVideo = (ref, muted, set) => {
		const vid = ref.current;
		if (!vid) return;
		vid.muted = !muted;
		if (muted) {
			vid.currentTime = 0;
			vid.play().catch(() => {});
		}
		set(!muted);
	};
	const stageNum = stage === "entrada" ? 1 : stage === "diagnostico" ? 2 : stage === "recomendacao" ? 3 : 4;
	const kitTitle = (id) => (findKit(id)?.title ?? id).replace(/^Crocá\s+/, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(StoreChrome, {
		activeNav: "quizz",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: funnelTopRef,
				className: "scroll-mt-20",
				children: [
					stage !== "entrada" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-b border-[#EFDFD6] bg-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3 text-xs font-semibold text-[#6E5650] sm:text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => goStage(stage === "diagnostico" ? "entrada" : stage === "recomendacao" ? "diagnostico" : "recomendacao"),
										className: "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-[#3A1D18] transition-colors hover:text-[#C21A35]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
											width: "16",
											height: "16",
											viewBox: "0 0 24 24",
											fill: "none",
											stroke: "currentColor",
											strokeWidth: "2",
											strokeLinecap: "round",
											strokeLinejoin: "round",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M15 18l-6-6 6-6" })
										}), "Voltar"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "text-[#D8C1B6]",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums text-[#3A1D18]",
										children: [
											"Etapa ",
											stageNum,
											" de 4"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "hidden text-[#D8C1B6] sm:inline",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden text-[#7D6660] sm:inline",
										children: stage === "diagnostico" ? "Diagnóstico" : stage === "recomendacao" ? "Seu perfil ideal" : "Lista de aviso do lançamento"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 w-28 overflow-hidden rounded-full bg-[#F3E6DE] sm:w-40",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full rounded-full bg-[#C21A35] transition-all duration-300",
									style: { width: `${stageNum / 4 * 100}%` }
								})
							})]
						})
					}),
					stage === "entrada" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-16",
						"aria-labelledby": "pq-hero-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#C21A35]",
												children: "Pré-lançamento Crocá"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: product.category }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Vendas suspensas até aprovação do rótulo" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										id: "pq-hero-title",
										className: "mt-3 text-[clamp(2.1rem,4.2vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#3A1D18]",
										style: { textWrap: "balance" },
										children: [
											media.heroTitle.before,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
												className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
												children: media.heroTitle.italic
											}),
											media.heroTitle.after
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 max-w-xl text-base leading-relaxed text-[#523E39] sm:text-lg",
										children: media.heroLead
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 text-sm font-semibold text-[#3A1D18] sm:text-[15px]",
										children: [
											"Em 20 segundos, descubra a combinação ideal de ",
											short,
											" e entre na lista de aviso para quando a ficha técnica oficial for liberada."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-7 flex flex-col gap-3 sm:flex-row sm:items-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => goStage("diagnostico"),
											className: "inline-flex h-13 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_10px_24px_rgb(194_26_53_/_0.28)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]",
											children: [
												"Descobrir meu ",
												short,
												ARROW
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "/#comprar",
											className: "inline-flex h-13 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
											children: "Comprar Morango disponível hoje"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#EFDFD6] pt-5 text-xs text-[#6E5650] sm:text-[13px]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Rotulagem oficial em validação" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Correios Grátis para todo o Brasil" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Sem cobrança nesta prévia" })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_14px_36px_rgb(58_29_24_/_0.12)] lg:h-full",
									children: heroSlide.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
											ref: heroVideoRef,
											src: heroSlide.src,
											poster: heroSlide.poster,
											autoPlay: true,
											muted: heroMuted,
											playsInline: true,
											loop: true,
											preload: "auto",
											"aria-label": heroSlide.caption,
											className: "size-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "max-w-[75%] text-xs font-medium leading-snug text-[#FFF8F1] sm:text-sm",
												children: heroSlide.caption
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => toggleVideo(heroVideoRef, heroMuted, setHeroMuted),
												"aria-pressed": !heroMuted,
												className: "inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 px-3.5 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white",
												children: heroMuted ? "Ouvir" : "Som ligado"
											})]
										})
									] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
											src: heroSlide.src,
											alt: heroSlide.caption,
											fallbackTitle: product.name,
											width: 1e3,
											height: 1e3,
											loading: "eager",
											className: "size-full object-cover"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "absolute inset-x-5 bottom-4 text-xs font-medium text-[#FFF8F1] sm:text-sm",
											children: heroSlide.caption
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid grid-cols-5 gap-2",
									role: "group",
									"aria-label": `Galeria ${product.name}`,
									children: media.heroSlides.map((slide, idx) => {
										const active = idx === heroIdx;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setHeroIdx(idx),
											"aria-label": `Visualizar: ${slide.label}`,
											"aria-current": active ? "true" : void 0,
											className: `relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: slide.thumb,
												alt: "",
												fallbackTitle: slide.label,
												width: 160,
												height: 160,
												className: "size-full object-cover"
											}), slide.type === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "absolute inset-0 flex items-center justify-center bg-black/25 text-white",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
													width: "20",
													height: "20",
													viewBox: "0 0 24 24",
													fill: "currentColor",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5v14l11-7z" })
												})
											})]
										}, slide.id);
									})
								})]
							})]
						})
					}),
					stage === "diagnostico" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "mx-auto max-w-[960px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "pq-diag-title",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border border-[#EFDFD6] bg-white shadow-[0_12px_32px_rgb(58_29_24_/_0.06)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 rounded-t-3xl border-b border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4 sm:px-7",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/croca/symbol.svg",
											alt: "",
											width: "28",
											height: "28",
											className: "size-full object-contain"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										id: "pq-diag-title",
										className: "text-base font-extrabold text-[#3A1D18]",
										children: "Consultor Crocá"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-[#6E5650]",
										children: [product.name, " · Prévia de pré-lançamento"]
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-[#7D6660]",
									children: "3 perguntas rápidas · Sem cobrança"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8 p-5 sm:p-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "font-bold",
												children: [
													"Vamos montar seu perfil de pré-lançamento para o ",
													short,
													"?"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-[#523E39]",
												children: ["Primeiro: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold text-[#3A1D18]",
													children: "em que momento você pretende aproveitar?"
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											role: "radiogroup",
											"aria-label": "Em que momento você pretende aproveitar?",
											children: product.consumptionMoments.map((m, idx) => {
												const active = answers.momento === idx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													role: "radio",
													"aria-checked": active,
													onClick: () => setAnswers((p) => ({
														...p,
														momento: idx
													})),
													className: `group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "size-14 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
															src: media.heroSlides[idx % 3].thumb,
															alt: "",
															fallbackTitle: m.title,
															width: 96,
															height: 96,
															className: "size-full object-cover"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0 flex-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-sm font-extrabold text-[#3A1D18] sm:text-[15px]",
															children: m.title
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-0.5 block text-xs leading-snug text-[#6E5650]",
															children: m.description
														})]
													})]
												}, m.title);
											})
										})]
									}),
									answers.momento !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													children: product.consumptionMoments[answers.momento]?.title
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Ótima escolha! E ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold",
													children: "para quem é?"
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Para quem é?",
												children: PARA_QUEM_OPTIONS.map((opt) => {
													const active = answers.paraQuem === opt.value;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => setAnswers((p) => ({
															...p,
															paraQuem: opt.value
														})),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															children: opt.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															children: opt.hint
														})]
													}, opt.value);
												})
											})
										]
									}),
									answers.momento !== null && answers.paraQuem && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-4 border-t border-[#F3E6DE] pt-7",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm",
													children: PARA_QUEM_OPTIONS.find((o) => o.value === answers.paraQuem)?.label
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Último detalhe: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "font-bold",
													children: "com que frequência você belisca um doce?"
												})] })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "grid gap-3 sm:grid-cols-3",
												role: "radiogroup",
												"aria-label": "Com que frequência você belisca um doce?",
												children: FREQUENCIA_OPTIONS.map((opt) => {
													const active = answers.frequencia === opt.value;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "radio",
														"aria-checked": active,
														onClick: () => setAnswers((p) => ({
															...p,
															frequencia: opt.value
														})),
														className: `flex flex-col rounded-2xl border p-4 text-left transition-all ${active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-sm font-extrabold text-[#3A1D18]",
															children: opt.label
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
															children: opt.hint
														})]
													}, opt.value);
												})
											}),
											answers.frequencia && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col items-stretch justify-between gap-3 pt-4 sm:flex-row sm:items-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs text-[#6E5650]",
													children: "Sem cobrança: apenas para salvar sua preferência no lançamento."
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: reveal,
													className: "inline-flex h-13 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold text-white shadow-[0_8px_22px_rgb(194_26_53_/_0.26)] transition-all hover:bg-[#A1152B]",
													children: ["Ver meu perfil ideal", ARROW]
												})]
											})
										]
									})
								]
							})]
						})
					}),
					stage === "recomendacao" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "pq-rec-title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mx-auto max-w-2xl text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
										children: "Perfil sugerido · Pré-lançamento"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										id: "pq-rec-title",
										className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
										style: { textWrap: "balance" },
										children: recommendation.headline
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
										children: recommendation.momentTip
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-9 grid items-stretch gap-6 lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "flex flex-col justify-between rounded-3xl border border-[#EFDFD6] bg-white p-6 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D6660]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-[#C21A35]",
											children: [
												"Sugestão para você · ",
												recommendation.qty,
												" ",
												recommendation.qty === 1 ? "pacote" : "pacotes"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Pré-lançamento" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 grid items-center gap-5 sm:grid-cols-[0.95fr_1.15fr]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "aspect-square w-full overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
												src: product.mainImage,
												alt: product.name,
												fallbackTitle: product.name,
												width: 460,
												height: 460,
												className: "size-full object-cover"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
												children: product.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs font-semibold text-[#C21A35]",
												children: product.shortDescription
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 text-sm leading-relaxed text-[#523E39]",
												children: recommendation.reason
											})
										] })]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 border-t border-[#F3E6DE] pt-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#3A1D18]",
												children: "Vendas suspensas até conclusão da ficha técnica oficial"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-[#6E5650]",
												children: "Preço, peso líquido definitivo, ingredientes e alergênicos serão divulgados na abertura das vendas."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => chooseSingle(recommendation.qty),
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#3A1D18] bg-white px-6 text-sm font-extrabold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white",
												children: [
													"Salvar interesse · ",
													recommendation.qty,
													" ",
													recommendation.qty === 1 ? "pacote" : "pacotes",
													" de ",
													short
												]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "flex flex-col justify-between rounded-3xl border-2 border-[#C21A35] bg-[#FFF8F1] p-6 shadow-[0_12px_30px_rgb(194_26_53_/_0.1)] sm:p-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-extrabold text-[#C21A35]",
												children: "Combinação de 3 pacotes"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#7D6660]",
												children: "Pré-lançamento · Personalizável"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "mt-2.5 text-xl font-extrabold text-[#3A1D18] sm:text-2xl",
											children: [short, " + uma combinação para conhecer"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#523E39]",
											children: [
												"Dois pacotes de ",
												short,
												" e um item relacionado. Toque em qualquer pacote para personalizar sua lista de aviso."
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 grid grid-cols-3 gap-2.5",
											children: kitIds.map((id, slotIdx) => {
												const isEditing = editingSlot === slotIdx;
												const kit = findKit(id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setEditingSlot(isEditing ? null : slotIdx),
													"aria-expanded": isEditing,
													className: `flex flex-col items-center rounded-2xl border bg-white p-2.5 text-center transition-all ${isEditing ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "aspect-square w-full max-w-[92px] overflow-hidden rounded-lg",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
																src: kit?.image ?? product.mainImage,
																alt: kitTitle(id),
																fallbackTitle: kitTitle(id),
																width: 140,
																height: 140,
																className: "size-full object-cover"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-2 text-xs font-extrabold leading-tight text-[#3A1D18]",
															children: kitTitle(id)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-0.5 text-[11px] font-semibold text-[#C21A35]",
															children: isEditing ? "Fechar" : "Trocar"
														})
													]
												}, `${slotIdx}-${id}`);
											})
										}),
										editingSlot !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 rounded-2xl border border-[#EFDFD6] bg-white p-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs font-bold text-[#3A1D18]",
												children: [
													"Escolha o produto para o pacote ",
													editingSlot + 1,
													":"
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex flex-wrap gap-1.5",
												children: choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setKitIds((prev) => {
															const copy = [...prev];
															copy[editingSlot] = c.id;
															return copy;
														});
														setEditingSlot(null);
													},
													className: `rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${kitIds[editingSlot] === c.id ? "border-[#C21A35] bg-[#C21A35] text-white" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#3A1D18] hover:border-[#C21A35]"}`,
													children: c.name.replace(/^Crocá\s+/, "")
												}, c.id))
											})]
										})
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 border-t border-[#E8D4C9] pt-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#3A1D18]",
												children: "Receba o aviso com ficha técnica completa no lançamento"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-[#523E39]",
												children: "Correios Grátis para todo o Brasil em qualquer pedido quando as vendas forem liberadas."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: chooseKit,
												className: "mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-colors hover:bg-[#A1152B]",
												children: "Salvar interesse nesta combinação"
											})
										]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => goStage("diagnostico"),
									className: "text-xs font-bold text-[#6E5650] underline-offset-4 hover:text-[#C21A35] hover:underline",
									children: "Refazer diagnóstico"
								})
							})
						]
					}),
					stage === "finalizacao" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14",
						"aria-labelledby": "pq-close-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Última etapa · Lista de aviso"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								id: "pq-close-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl",
								style: { textWrap: "balance" },
								children: [
									"Avise-me quando o ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										children: short
									}),
									" abrir vendas"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-9 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 border-b border-[#F3E6DE] pb-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "text-lg font-extrabold text-[#3A1D18]",
												children: "Sua seleção de interesse"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-bold tabular-nums text-[#7D6660]",
												children: [
													totalCount,
													" ",
													totalCount === 1 ? "pacote" : "pacotes",
													" · Pré-lançamento"
												]
											})]
										}),
										selectedItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "py-8 text-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-sm text-[#6E5650]",
												children: "Nenhum item selecionado ainda."
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => chooseSingle(1),
												className: "mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white",
												children: ["Selecionar ", short]
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "divide-y divide-[#F3E6DE]",
											children: selectedItems.map((line) => {
												const kit = findKit(line.id);
												const title = kit?.title ?? short;
												const image = kit?.image ?? product.mainImage;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-center gap-4 py-4",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "size-16 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-[#FFF8F1]",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
																src: image,
																alt: title,
																fallbackTitle: title,
																width: 120,
																height: 120,
																className: "size-full object-cover"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0 flex-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "truncate text-sm font-extrabold text-[#3A1D18]",
																children: ["Crocá ", title]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "text-xs text-[#7D6660]",
																children: "Pré-lançamento · Preço e rótulo a confirmar"
															})]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setSelectedItems((p) => setSelectionQty(p, line.id, line.qty - 1)),
																	"aria-label": `Diminuir quantidade de ${title}`,
																	className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																	children: "−"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "min-w-7 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]",
																	children: line.qty
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => setSelectedItems((p) => setSelectionQty(p, line.id, Math.min(20, line.qty + 1))),
																	"aria-label": `Aumentar quantidade de ${title}`,
																	className: "inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white",
																	children: "+"
																})
															]
														})
													]
												}, line.id);
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 border-t border-[#F3E6DE] pt-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#6E5650]",
												children: "Adicionar outro pré-lançamento à lista:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2.5 flex flex-wrap gap-1.5",
												children: choices.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setSelectedItems((p) => addSelection(p, c.id, 1)),
													className: "rounded-lg border border-[#EFDFD6] bg-[#FFF8F1] px-2.5 py-1.5 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
													children: ["+ ", c.name.replace(/^Crocá\s+/, "")]
												}, c.id))
											})]
										})
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_10px_28px_rgb(58_29_24_/_0.06)] sm:p-7",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-extrabold uppercase tracking-[0.06em] text-[#C21A35]",
										children: "Vendas suspensas até confirmação do rótulo oficial"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm leading-relaxed text-[#523E39]",
										children: [
											"Não abrimos cobrança para alimentos sem ingredientes, tabela nutricional, alergênicos e validade definitivos. Deixe seu e-mail para ser avisado em primeira mão quando o ",
											product.name,
											" for lançado."
										]
									}),
									waitlistSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-5 rounded-2xl border border-[#CBE4D6] bg-[#F2FAF5] p-5 text-sm text-[#1E7A4C]",
										role: "status",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "block font-extrabold",
											children: "Preferência salva na lista de aviso!"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1.5 text-xs leading-relaxed text-[#2A5A3E]",
											children: [
												"Assim que a ficha técnica oficial do ",
												product.name,
												" for aprovada e as vendas abrirem, enviaremos um aviso para você."
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleWaitlistSubmit,
										className: "mt-5 space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "pq-waitlist-email",
												className: "block text-sm font-extrabold text-[#3A1D18]",
												children: "Seu melhor e-mail"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "pq-waitlist-email",
												type: "email",
												required: true,
												placeholder: "seu@email.com.br",
												value: waitlistEmail,
												onChange: (e) => setWaitlistEmail(e.target.value),
												className: "h-12 w-full rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-4 text-sm font-medium text-[#3A1D18] outline-none transition-colors focus:border-[#C21A35] focus:bg-white"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: selectedItems.length === 0,
												className: "inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgb(194_26_53_/_0.28)] transition-all hover:bg-[#A1152B] disabled:opacity-45",
												children: ["Salvar interesse e avisar no lançamento", ARROW]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-6 border-t border-[#F3E6DE] pt-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#3A1D18]",
												children: "Quer pedir Crocá hoje mesmo?"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs leading-relaxed text-[#6E5650]",
												children: "Nossa linha oficial de Morango Crocante com Chocolate (7 sabores · 250 g) já está disponível com Correios Grátis para todo o Brasil."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 flex flex-col gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
													to: "/quizz",
													className: "inline-flex h-11 w-full items-center justify-center rounded-full bg-[#3A1D18] px-6 text-xs font-extrabold text-white transition-colors hover:bg-[#C21A35]",
													children: "Fazer quizz da linha de Morango (disponível hoje)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
													href: "/#comprar",
													className: "inline-flex h-10 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-6 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]",
													children: "Ver os 7 sabores de Morango na página inicial"
												})]
											})
										]
									})
								]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FDEEF0] py-14 md:py-20",
				"aria-labelledby": "pq-sensacao-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									children: "A experiência"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "pq-sensacao-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
									style: { textWrap: "balance" },
									children: [
										media.sensationTitle.before,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: media.sensationTitle.italic
										}),
										media.sensationTitle.after
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base",
									children: media.sensationLead
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto mt-8 max-w-lg",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_12px_30px_rgb(58_29_24_/_0.12)]",
								children: media.sensationMedia.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									ref: sensationVideoRef,
									src: media.sensationMedia.src,
									poster: media.sensationMedia.poster,
									autoPlay: true,
									muted: sensationMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": media.sensationMedia.caption,
									className: "size-full object-cover"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleVideo(sensationVideoRef, sensationMuted, setSensationMuted),
									"aria-pressed": !sensationMuted,
									className: "absolute bottom-4 right-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white",
									children: sensationMuted ? "Ouvir" : "Som ligado"
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
									src: media.sensationMedia.src,
									alt: media.sensationMedia.caption,
									fallbackTitle: product.name,
									width: 1e3,
									height: 1e3,
									className: "size-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-center text-sm text-[#523E39]",
								children: media.sensationCaption
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-5 md:grid-cols-3",
							children: product.experienceCards.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "aspect-[4/3] w-full overflow-hidden bg-[#FFF8F1]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
										src: card.image,
										alt: card.alt,
										fallbackTitle: card.title,
										width: 800,
										height: 600,
										className: "size-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums",
											children: card.num
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1.5 text-lg font-extrabold text-[#3A1D18]",
											children: card.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1.5 text-sm leading-relaxed text-[#6E5650]",
											children: card.description
										})
									]
								})]
							}, card.num))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20",
				"aria-labelledby": "pq-como-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-video w-full overflow-hidden lg:aspect-[4/3]",
								children: activeStep.type === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
									src: activeStep.src,
									poster: activeStep.poster,
									autoPlay: true,
									muted: processMuted,
									playsInline: true,
									loop: true,
									preload: "metadata",
									"aria-label": `Vídeo da etapa ${activeStep.title}`,
									className: "size-full object-cover"
								}, activeStep.src) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
									src: activeStep.src,
									alt: activeStep.alt,
									fallbackTitle: activeStep.title,
									width: 960,
									height: 720,
									className: "size-full object-cover"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3 border-t border-white/10 bg-[#24100D]/95 px-5 py-3.5 text-xs sm:text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold text-[#FDEEF0]",
									children: activeStep.badge
								}), activeStep.type === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setProcessMuted((m) => !m),
									"aria-pressed": !processMuted,
									className: "inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
									children: processMuted ? "Ouvir vídeo" : "Som ligado"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#F4A6B1]",
								children: "Como é feito"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "pq-como-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl",
								style: { textWrap: "balance" },
								children: [
									media.processTitle.before,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]",
										children: media.processTitle.italic
									}),
									media.processTitle.after
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
								children: product.howItIsMade.lead
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-6 space-y-2.5",
								role: "list",
								children: steps.map((item, idx) => {
									const isActive = idx === processIdx;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setProcessIdx(idx),
										"aria-pressed": isActive,
										className: `flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1]" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`,
											children: item.step
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]",
												children: item.description
											})]
										})]
									}) }, item.step);
								})
							})
						] })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-white py-14 md:py-16",
				"aria-labelledby": "pq-lancamento-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1160px] px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-2xl text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Pré-lançamento transparente"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								id: "pq-lancamento-title",
								className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl",
								children: [
									"Seja um dos ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
										children: "primeiros"
									}),
									" a saber."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm leading-relaxed text-[#6E5650] sm:text-base",
								children: [
									"O ",
									short,
									" está em validação de ficha técnica. As avaliações reais deste produto serão publicadas aqui somente após a entrega dos primeiros pedidos."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-9 grid gap-5 md:grid-cols-3",
						children: product.highlights.slice(0, 3).map((h, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
								children: ["0", idx + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-[15px] font-bold leading-relaxed text-[#3A1D18]",
								children: h
							})]
						}, h))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16",
				"aria-labelledby": "pq-compare-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[1000px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mx-auto max-w-2xl text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
									children: "Diferenças de proposta"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									id: "pq-compare-title",
									className: "mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
									children: [
										media.compareTitle.before,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]",
											children: media.compareTitle.italic
										}),
										media.compareTitle.after
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2.5 text-sm text-[#6E5650] sm:text-base",
									children: media.compareLead
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 overflow-x-auto rounded-2xl border border-[#EFDFD6] bg-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[520px] border-collapse text-left text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-[#EFDFD6] bg-[#FFF8F1]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "px-5 py-3.5 font-bold text-[#7D6660]",
											children: "Característica"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "bg-[#FDEEF0]/60 px-5 py-3.5 font-extrabold text-[#C21A35]",
											children: product.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "col",
											className: "px-5 py-3.5 font-bold text-[#6E5650]",
											children: media.competitor
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-[#F3E6DE]",
									children: media.compareRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											scope: "row",
											className: "px-5 py-3.5 font-bold text-[#3A1D18]",
											children: row.label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "bg-[#FDEEF0]/30 px-5 py-3.5 font-semibold text-[#3A1D18]",
											children: row.croca
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-5 py-3.5 text-[#6E5650]",
											children: row.other
										})
									] }, row.label))
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: product.consumptionMoments.map((m, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-[#EFDFD6] bg-white p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-extrabold tabular-nums text-[#C21A35]",
										children: ["0", idx + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 text-base font-extrabold text-[#3A1D18]",
										children: m.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm leading-relaxed text-[#6E5650]",
										children: m.description
									})
								]
							}, m.title))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-[#EFDFD6] bg-white py-14 md:py-16",
				"aria-labelledby": "pq-faq-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-[820px] px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Dúvidas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "pq-faq-title",
								className: "mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl",
								children: "Perguntas frequentes"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 space-y-3",
							children: product.faqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
									className: "flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.question }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C21A35] transition-transform group-open:rotate-45",
										"aria-hidden": "true",
										children: "+"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 border-t border-[#EFDFD6] pt-3 text-sm leading-relaxed text-[#523E39]",
									children: item.answer
								})]
							}, item.question))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12 rounded-3xl bg-[#3A1D18] p-8 text-center text-[#FFF8F1] sm:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "text-2xl font-extrabold leading-tight sm:text-3xl",
									style: { textWrap: "balance" },
									children: [
										media.finalTitle.before,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
											className: "font-['Lora',Georgia,serif] italic text-[#FDEEF0]",
											children: media.finalTitle.italic
										}),
										media.finalTitle.after
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base",
									children: "Responda ao diagnóstico de pré-lançamento ou conheça os 7 sabores de Morango disponíveis para compra hoje."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-6 flex flex-wrap justify-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => goStage("diagnostico"),
										className: "inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-7 text-sm font-extrabold text-white transition-colors hover:bg-[#D92341]",
										children: "Começar diagnóstico"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/produtos",
										className: "inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-[#FFF8F1] transition-colors hover:bg-white/10",
										children: "Ver catálogo completo"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-12",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-center text-xs font-bold tracking-[0.08em] text-[#C21A35]",
								children: "Descubra também"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4",
								children: related.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/quizz/$slug",
									params: { slug: r.slug },
									className: "group overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] transition-shadow hover:shadow-[0_10px_24px_rgb(58_29_24_/_0.08)]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductImage, {
										src: r.mainImage,
										alt: r.name,
										fallbackTitle: r.name,
										width: 300,
										height: 300,
										className: "aspect-square w-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "p-3 text-xs font-extrabold text-[#3A1D18] group-hover:text-[#C21A35]",
										children: r.name
									})]
								}, r.slug))
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { ProdutoQuizPage as component };
