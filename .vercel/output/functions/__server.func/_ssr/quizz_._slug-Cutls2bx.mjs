import { _ as createFileRoute, g as lazyRouteComponent, qt as notFound } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getRelatedProducts, i as findCatalogProductBySlug, n as NEW_PRODUCTS } from "./catalog-CpRE3zD5.mjs";
import { n as absUrl } from "./site-url-DzZwNYyG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quizz_._slug-Cutls2bx.js
var PARA_QUEM_OPTIONS = [
	{
		value: "so-eu",
		label: "Só pra mim",
		hint: "Meu momento, meu pacote."
	},
	{
		value: "dividir",
		label: "Dividir em casa",
		hint: "Vai pra mesa e todo mundo pega."
	},
	{
		value: "presentear",
		label: "Presentear",
		hint: "Quero surpreender alguém."
	}
];
var FREQUENCIA_OPTIONS = [
	{
		value: "de-vez-em-quando",
		label: "De vez em quando",
		hint: "Um agrado especial."
	},
	{
		value: "alguns-dias",
		label: "Alguns dias na semana",
		hint: "Sempre bom ter em casa."
	},
	{
		value: "todo-dia",
		label: "Quase todo dia",
		hint: "Não fico sem um docinho."
	}
];
function getQuizProduct(slug) {
	return findCatalogProductBySlug(slug);
}
NEW_PRODUCTS.map((p) => p.slug);
function recommendedQty(a) {
	let qty = 1;
	if (a.paraQuem === "dividir" || a.paraQuem === "presentear") qty += 1;
	if (a.frequencia === "todo-dia") qty += 1;
	if (a.frequencia === "alguns-dias" && a.paraQuem !== "so-eu") qty += 1;
	return Math.min(3, Math.max(1, qty));
}
/** Kit de 3 pacotes: 2x o produto + 1x o primeiro relacionado disponível. */
function defaultKitIds(product) {
	const companion = getRelatedProducts(product).filter((r) => r.publishStatus !== "rascunho" && r.stock > 0)[0]?.id ?? product.id;
	return [
		product.id,
		product.id,
		companion
	];
}
function lowerFirst(s) {
	return s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}
function computeProdutoRecommendation(product, answers) {
	const moment = answers.momento !== null ? product.consumptionMoments[answers.momento] : void 0;
	const qty = recommendedQty(answers);
	const shortName = product.name.replace(/^Crocá\s+/, "");
	const headline = moment ? `${shortName} para ${lowerFirst(moment.title)}` : `Seu ${shortName} está pronto`;
	const quem = answers.paraQuem === "dividir" ? "Como vai dividir em casa" : answers.paraQuem === "presentear" ? "Para presentear" : "Para o seu momento";
	return {
		qty,
		headline,
		reason: qty === 1 ? `${quem}, 1 pacote é o ponto de partida certo para conhecer o ${shortName} no lançamento.` : qty === 2 ? `${quem}, 2 pacotes garantem que ninguém fique sem — e você ainda tem um de reserva.` : `${quem} e no seu ritmo, 3 pacotes garantem reserva para a semana toda assim que as vendas abrirem.`,
		momentTip: moment?.description ?? product.subtitle,
		kitIds: defaultKitIds(product)
	};
}
/** Produtos que podem entrar no kit de 3 deste quiz: o próprio + relacionados disponíveis. */
function kitChoices(product) {
	return [product, ...getRelatedProducts(product).filter((r) => r.publishStatus !== "rascunho" && r.stock > 0)];
}
var $$splitComponentImporter = () => import("./quizz_._slug-nihNchdd.mjs");
var Route = createFileRoute("/quizz_/$slug")({
	loader: ({ params }) => {
		const product = getQuizProduct(params.slug);
		if (!product) throw notFound();
		return { slug: product.slug };
	},
	head: ({ loaderData }) => {
		const product = loaderData ? getQuizProduct(loaderData.slug) : null;
		if (!product) return { meta: [{ title: "Crocá" }] };
		const short = product.name.replace(/^Crocá\s+/, "");
		return { meta: [
			{ title: `Descubra seu ${short} (Pré-lançamento) | Quiz Crocá` },
			{
				name: "description",
				content: `${product.shortDescription} Prévia interativa de pré-lançamento — cadastre seu interesse para o lançamento oficial.`
			},
			{
				property: "og:title",
				content: `Descubra seu ${short} | Crocá`
			},
			{
				property: "og:image",
				content: absUrl(product.mainImage)
			},
			{
				name: "twitter:image",
				content: absUrl(product.mainImage)
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { getQuizProduct as a, computeProdutoRecommendation as i, PARA_QUEM_OPTIONS as n, kitChoices as o, Route as r, FREQUENCIA_OPTIONS as t };
