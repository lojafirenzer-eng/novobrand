import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as findCatalogProductBySlug } from "./catalog-CpRE3zD5.mjs";
import { n as absUrl } from "./site-url-DzZwNYyG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._slug-DofCdj5C.js
var $$splitComponentImporter = () => import("./produto._slug-DAbEahg6.mjs");
var Route = createFileRoute("/produto/$slug")({
	head: ({ params }) => {
		const product = findCatalogProductBySlug(params.slug);
		if (!product) return { meta: [{ title: "Produto não encontrado | Crocá" }, {
			name: "description",
			content: "Explore todos os produtos disponíveis na loja oficial Crocá."
		}] };
		return { meta: [
			{ title: `${product.seoTitle} (Pré-lançamento)` },
			{
				name: "description",
				content: product.seoDescription
			},
			{
				property: "og:title",
				content: `${product.seoTitle} (Pré-lançamento)`
			},
			{
				property: "og:description",
				content: product.seoDescription
			},
			{
				property: "og:type",
				content: "product"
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
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: `${product.seoTitle} (Pré-lançamento)`
			},
			{
				name: "twitter:description",
				content: product.seoDescription
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
