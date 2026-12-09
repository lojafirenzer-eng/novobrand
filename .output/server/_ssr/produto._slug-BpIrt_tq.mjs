import { s as findCatalogProductBySlug } from "./catalog-Dk2xhBSZ.mjs";
import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._slug-BpIrt_tq.js
var $$splitComponentImporter = () => import("./produto._slug-Ct_acpsZ.mjs");
var Route = createFileRoute("/produto/$slug")({
	head: ({ params }) => {
		const product = findCatalogProductBySlug(params.slug);
		if (!product) return { meta: [{ title: "Produto não encontrado | Crocá" }, {
			name: "description",
			content: "Explore todos os produtos disponíveis na loja oficial Crocá."
		}] };
		return { meta: [
			{ title: product.seoTitle },
			{
				name: "description",
				content: product.seoDescription
			},
			{
				property: "og:title",
				content: product.seoTitle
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
				content: product.mainImage
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: product.seoTitle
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
