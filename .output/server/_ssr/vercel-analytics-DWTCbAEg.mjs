//#region node_modules/.nitro/vite/services/ssr/assets/vercel-analytics-DWTCbAEg.js
var VERCEL_ANALYTICS_INLINE = `window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
window.crocaFunil=function(etapa,dados){try{var p='/funil/'+etapa;window.va('pageview',{route:p,path:p});window.va('event',{name:etapa,data:dados||{}})}catch(e){}};`;
var VERCEL_ANALYTICS_SRC = "/_vercel/insights/script.js";
var HEAD_TAG = `<script>${VERCEL_ANALYTICS_INLINE}<\/script><script defer src="${VERCEL_ANALYTICS_SRC}"><\/script>`;
function injectVercelAnalytics(html) {
	if (html.includes("/_vercel/insights/script.js")) return html;
	const i = html.search(/<\/head>/i);
	return i === -1 ? html : html.slice(0, i) + HEAD_TAG + html.slice(i);
}
function trackFunil(etapa, dados) {
	if (typeof window === "undefined") return;
	const fn = window.crocaFunil;
	try {
		fn?.(etapa, dados);
	} catch {}
}
//#endregion
export { trackFunil as i, VERCEL_ANALYTICS_SRC as n, injectVercelAnalytics as r, VERCEL_ANALYTICS_INLINE as t };
