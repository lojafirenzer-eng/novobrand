//#region node_modules/.nitro/vite/services/ssr/assets/site-url-DzZwNYyG.js
var SITE_URL = "https://www.croca.shop";
function absUrl(path) {
	if (/^https?:\/\//.test(path)) return path;
	return SITE_URL + (path.startsWith("/") ? path : `/${path}`);
}
//#endregion
export { absUrl as n, SITE_URL as t };
