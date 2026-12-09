globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.ico": {
		"type": "image/vnd.microsoft.icon",
		"etag": "\"499-acoBVR5I3Jck5UgkuP66JJ6IxOM\"",
		"mtime": "2026-12-04T00:59:19.350Z",
		"size": 1177,
		"path": "../public/favicon.ico"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-04T00:59:19.348Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/account-form-TP0eHAIg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1485-828KNHXPVS0rkMaK5TA8RchNAU4\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 5253,
		"path": "../public/assets/account-form-TP0eHAIg.js"
	},
	"/assets/cart-C-MmZNv-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21eb-GfSAqydfnVQ9TKtqLV6YfukTkbg\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 8683,
		"path": "../public/assets/cart-C-MmZNv-.js"
	},
	"/assets/catalog-D95FtWs3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12ba5-wEoAWk/J+n79NoKW5re9I/XOnsc\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 76709,
		"path": "../public/assets/catalog-D95FtWs3.js"
	},
	"/assets/checkout-K4WOQ7p9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1164d-kA4cReJ9q+7CtxSnB2zVOw7W+Lw\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 71245,
		"path": "../public/assets/checkout-K4WOQ7p9.js"
	},
	"/assets/checkout-form-BG9t_tuG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5c5-rN1XFtUI/QVAz3U3jCcWEOZb8BU\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 50629,
		"path": "../public/assets/checkout-form-BG9t_tuG.js"
	},
	"/assets/criar-conta-CbrKps36.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d6a-dniUX24kD7NcJszf7c+PWxBA/ZY\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 3434,
		"path": "../public/assets/criar-conta-CbrKps36.js"
	},
	"/assets/entrar-CsAi_12l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8f2-8uLP7DFjWBDPvIJxnf4J4/zquXg\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 2290,
		"path": "../public/assets/entrar-CsAi_12l.js"
	},
	"/assets/jsx-dev-runtime-DWQnfwjN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"68f9-a8srcan9kSmrgQ8Eqd/b92uwqeo\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 26873,
		"path": "../public/assets/jsx-dev-runtime-DWQnfwjN.js"
	},
	"/assets/novidas-BJODPVaZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14219-g8GRIjpM3Y3OoQeaI05wysaAe9Q\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 82457,
		"path": "../public/assets/novidas-BJODPVaZ.js"
	},
	"/assets/produto._slug-vJWugmMh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bcb-PZVYSIDQypbE2lSJ8AxFpBlzOis\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 7115,
		"path": "../public/assets/produto._slug-vJWugmMh.js"
	},
	"/assets/produto._slug-BpX3N4f0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e3cb-+jK0rTp+QCDWw43bwHcy4EdSP2g\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 58315,
		"path": "../public/assets/produto._slug-BpX3N4f0.js"
	},
	"/assets/produtos-BK1Rn2Ai.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3914-LRqUjX6ayW0pdHTMrpPTQsYNPws\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 14612,
		"path": "../public/assets/produtos-BK1Rn2Ai.js"
	},
	"/assets/quizz-DHo5QLtX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f0d-VbLtR2NOjwl8jh31S+ZDnn/+yos\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 12045,
		"path": "../public/assets/quizz-DHo5QLtX.js"
	},
	"/assets/quizz-DjETJL0x.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16877-uTHpcc6L3UBGQgE/1ak9pLTf3Zk\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 92279,
		"path": "../public/assets/quizz-DjETJL0x.js"
	},
	"/assets/clsx-CjueKrWZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"170-hIN6XMVOMUzluNGmYPaM/SbauwQ\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 368,
		"path": "../public/assets/clsx-CjueKrWZ.js"
	},
	"/assets/StoreChrome-V9zXmZft.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5193-nEk+Xw9ov41YmUNMTS/1AYGIbJE\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 20883,
		"path": "../public/assets/StoreChrome-V9zXmZft.js"
	},
	"/assets/recuperacao-Cd8Lo5DK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6e237-BykQ3jMBboU6C1thyNZ6CzuY/fU\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 451127,
		"path": "../public/assets/recuperacao-Cd8Lo5DK.js"
	},
	"/cart/ps-cart.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"26c2-NMo38DiIPll7Y6/vosdE4so1piE\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 9922,
		"path": "../public/cart/ps-cart.css"
	},
	"/cart/cart-core.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2751-kNY0JdtqiVAsLWchcGFO8Bhfp1w\"",
		"mtime": "2026-12-04T00:59:19.310Z",
		"size": 10065,
		"path": "../public/cart/cart-core.js"
	},
	"/assets/useNavigate-BSBr-Owm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-9J5R3IuYsqJ5qdEdKnFcVayBpio\"",
		"mtime": "2026-12-04T00:59:16.590Z",
		"size": 230,
		"path": "../public/assets/useNavigate-BSBr-Owm.js"
	},
	"/assets/styles-BPI6NjvS.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d44b-W4d3SAxA4BEKbHlbsT2p/qGND8g\"",
		"mtime": "2026-12-04T00:59:16.591Z",
		"size": 119883,
		"path": "../public/assets/styles-BPI6NjvS.css"
	},
	"/assets/index-C-POumbP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a6c7-ggQJZBNs6myHTP/dGpvD7pUdOgo\"",
		"mtime": "2026-12-04T00:59:16.589Z",
		"size": 566983,
		"path": "../public/assets/index-C-POumbP.js"
	},
	"/subida-06b17009.png": {
		"type": "image/png",
		"etag": "\"100413-BrFwCd3zJN4uj6zMAoOG/wALUiY\"",
		"mtime": "2026-12-04T00:59:19.349Z",
		"size": 1049619,
		"path": "../public/subida-06b17009.png"
	},
	"/cart/ps-cart.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ef6-K94DfkFk4lvihq5v3pYUBLE2DXY\"",
		"mtime": "2026-12-04T00:59:19.315Z",
		"size": 20214,
		"path": "../public/cart/ps-cart.js"
	},
	"/consent/banner.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10d3-itnJPQZqyZay3gNhEnZ+MX4TWQQ\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 4307,
		"path": "../public/consent/banner.js"
	},
	"/croca/logo-white.svg": {
		"type": "image/svg+xml",
		"etag": "\"dca-6nIovwYpRQO0HB9qaEEohgRfcYk\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 3530,
		"path": "../public/croca/logo-white.svg"
	},
	"/croca/logo.svg": {
		"type": "image/svg+xml",
		"etag": "\"dca-Vrx2MHWG7wq50saWQnK7F9t8boc\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 3530,
		"path": "../public/croca/logo.svg"
	},
	"/croca/site.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3654-raS8+HpxSkPWOue/fpixujx38uE\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 13908,
		"path": "../public/croca/site.js"
	},
	"/croca/logo-mono.svg": {
		"type": "image/svg+xml",
		"etag": "\"dca-vhx+6alzDzPytjD7wo6CSrim/wM\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 3530,
		"path": "../public/croca/logo-mono.svg"
	},
	"/croca/symbol.svg": {
		"type": "image/svg+xml",
		"etag": "\"3c0-GTwWkrRWQeA2TK+ZXZtM2vWZBo0\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 960,
		"path": "../public/croca/symbol.svg"
	},
	"/css/dart-cart-drawer-2879c90832febf30da58e58896276a5f.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"48cc-zuJsoxY5yYLmVjfXBju0oBv1sYw\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 18636,
		"path": "../public/css/dart-cart-drawer-2879c90832febf30da58e58896276a5f.css"
	},
	"/css/dart-footer-907c60ff8d0e48e518e8ad42d2f6b16b.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"117e-7yy8KclnlxMI1saZAimRjc1mlrg\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 4478,
		"path": "../public/css/dart-footer-907c60ff8d0e48e518e8ad42d2f6b16b.css"
	},
	"/css/dart-style-async-d78045e039897f86d86ef62b8e885146.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"a99d-A5CDlKH62dV2skjfebl0G/KP6cs\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 43421,
		"path": "../public/css/dart-style-async-d78045e039897f86d86ef62b8e885146.css"
	},
	"/css/dart-style-colors-ea322f01e0e6645a640a32e612431204.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"9ddd-OL+qPfalyCiEMlErvqXZimIBmJs\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 40413,
		"path": "../public/css/dart-style-colors-ea322f01e0e6645a640a32e612431204.css"
	},
	"/fonts/AgencyRegular.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"88bc-F4JYI0faoN/QMQlwccHrofmLB4Y\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 35004,
		"path": "../public/fonts/AgencyRegular.eot"
	},
	"/fonts/AgencyRegular.ttf": {
		"type": "font/ttf",
		"etag": "\"87e0-ddk432bjLsvaHj+eOuqklD06y7k\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 34784,
		"path": "../public/fonts/AgencyRegular.ttf"
	},
	"/consent/banner.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"a37-YO4GzpJKFP9iuGxloxvrhzOFBow\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 2615,
		"path": "../public/consent/banner.css"
	},
	"/fonts/AgencyRegular.woff": {
		"type": "font/woff",
		"etag": "\"4ec0-xjWc1MW/Jnftek1uRMAC8wJJadU\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 20160,
		"path": "../public/fonts/AgencyRegular.woff"
	},
	"/fonts/AgencyRegular.woff2": {
		"type": "font/woff2",
		"etag": "\"3aa8-rk+uhbhCZCmVRafixpCKRlyD71M\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 15016,
		"path": "../public/fonts/AgencyRegular.woff2"
	},
	"/fonts/Gilroy-Black.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"204e6-/bUhOIg+dzWmB/m3HiWJk/D7VmQ\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 132326,
		"path": "../public/fonts/Gilroy-Black.eot"
	},
	"/croca/site.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"8d76-XOJdK7sv9JefQQNuT9/wqWksxL8\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 36214,
		"path": "../public/croca/site.css"
	},
	"/consent/consent.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12ab-xN7jo0iBLgJkBVEQLTqnGMY9AIk\"",
		"mtime": "2026-12-04T00:59:19.316Z",
		"size": 4779,
		"path": "../public/consent/consent.js"
	},
	"/css/dart-style-critical-2b17d1f0e1bab59a3369c1f571a6c01a.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"37d80-FXMzXKa4CY+0O0lRCvrDtdA8zFU\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 228736,
		"path": "../public/css/dart-style-critical-2b17d1f0e1bab59a3369c1f571a6c01a.css"
	},
	"/css/dart-product-40cdc2caa28113a981c93d203b787a3e.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"154e7-ir+hLUQMxxYzq/O/0Cu6OKjSolk\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 87271,
		"path": "../public/css/dart-product-40cdc2caa28113a981c93d203b787a3e.css"
	},
	"/fonts/Gilroy-Black.woff": {
		"type": "font/woff",
		"etag": "\"f200-tBqIvHFHTIU1YQSdmMpClM+Tbb4\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 61952,
		"path": "../public/fonts/Gilroy-Black.woff"
	},
	"/fonts/Gilroy-Black.woff2": {
		"type": "font/woff2",
		"etag": "\"a71c-BZpVPJCahDIZj9GHPeXFHRPsx14\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 42780,
		"path": "../public/fonts/Gilroy-Black.woff2"
	},
	"/fonts/Gilroy-Black.ttf": {
		"type": "font/ttf",
		"etag": "\"20354-gWS6+xsbExEMPLU/GQk4+fn+h+c\"",
		"mtime": "2026-12-04T00:59:19.317Z",
		"size": 131924,
		"path": "../public/fonts/Gilroy-Black.ttf"
	},
	"/fonts/Gilroy-BlackItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"221e4-ur/ORGrWOKq6PiYYdabPojMMGJ8\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 139748,
		"path": "../public/fonts/Gilroy-BlackItalic.eot"
	},
	"/fonts/Gilroy-BlackItalic.woff": {
		"type": "font/woff",
		"etag": "\"f9fc-UBiFZ+lb0Zg5vVYTU97e0f/dqjQ\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 63996,
		"path": "../public/fonts/Gilroy-BlackItalic.woff"
	},
	"/fonts/Gilroy-BlackItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"aa9c-5V+a08PQE9Y3FDGFCfzvsdCnJqg\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 43676,
		"path": "../public/fonts/Gilroy-BlackItalic.woff2"
	},
	"/fonts/Gilroy-Bold.woff2": {
		"type": "font/woff2",
		"etag": "\"ac7c-OnPvgkwRT3ylW/0ZFfrXAkRVBmg\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 44156,
		"path": "../public/fonts/Gilroy-Bold.woff2"
	},
	"/fonts/Gilroy-BoldItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"24d2e-5B47lq5eXADcLb+EtOKg//pmpiw\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 150830,
		"path": "../public/fonts/Gilroy-BoldItalic.eot"
	},
	"/fonts/Gilroy-BoldItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"24b7c-PghQl7jUQ3Y/SCYqrRUj1k/kB14\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 150396,
		"path": "../public/fonts/Gilroy-BoldItalic.ttf"
	},
	"/fonts/Gilroy-ExtraBold.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"20960-+6trI1qM+Ek3ZN8EHRpnI4bOCDs\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 133472,
		"path": "../public/fonts/Gilroy-ExtraBold.eot"
	},
	"/fonts/Gilroy-ExtraBold.ttf": {
		"type": "font/ttf",
		"etag": "\"207b4-pv7MQ8/PkakVciYR9gUpHyrSajI\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 133044,
		"path": "../public/fonts/Gilroy-ExtraBold.ttf"
	},
	"/fonts/Gilroy-ExtraBold.woff": {
		"type": "font/woff",
		"etag": "\"ee10-ofYzOZh42C1Sy4Zv7YiLDzp2xi4\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 60944,
		"path": "../public/fonts/Gilroy-ExtraBold.woff"
	},
	"/fonts/Gilroy-ExtraBold.woff2": {
		"type": "font/woff2",
		"etag": "\"a3b4-wz+05VFqE+j/kZMhN+LaqT2fd5c\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 41908,
		"path": "../public/fonts/Gilroy-ExtraBold.woff2"
	},
	"/fonts/Gilroy-Bold.ttf": {
		"type": "font/ttf",
		"etag": "\"21828-uxuYJpjcspClADBKPNZi6ED1gE4\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 137256,
		"path": "../public/fonts/Gilroy-Bold.ttf"
	},
	"/fonts/Gilroy-ExtraBoldItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"23a6a-n2eGF00B2A2QGX8/GAm3InmXJT4\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 146026,
		"path": "../public/fonts/Gilroy-ExtraBoldItalic.eot"
	},
	"/fonts/Gilroy-BoldItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"b4ec-fLl/9eyE0sAO8cllqX+lIwD4iWk\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 46316,
		"path": "../public/fonts/Gilroy-BoldItalic.woff2"
	},
	"/fonts/Gilroy-ExtraBoldItalic.woff": {
		"type": "font/woff",
		"etag": "\"101b0-nNoY7Xz5yhKZUEqggLUqyBmLJ5M\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 65968,
		"path": "../public/fonts/Gilroy-ExtraBoldItalic.woff"
	},
	"/fonts/Gilroy-ExtraBoldItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"ad7c-WV8uqlBTCUr+eZFzOyozFZUaawg\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 44412,
		"path": "../public/fonts/Gilroy-ExtraBoldItalic.woff2"
	},
	"/fonts/Gilroy-ExtraBoldItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"23898-lT9g7a6V20v0+Z6mXEUXRZ5vLI0\"",
		"mtime": "2026-12-04T00:59:19.320Z",
		"size": 145560,
		"path": "../public/fonts/Gilroy-ExtraBoldItalic.ttf"
	},
	"/fonts/Gilroy-BlackItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"2202c-PL/gYSmm+5lApUq5cnLmJriWFy8\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 139308,
		"path": "../public/fonts/Gilroy-BlackItalic.ttf"
	},
	"/fonts/Gilroy-Bold.woff": {
		"type": "font/woff",
		"etag": "\"fa60-NN9EsI/8NqnswK6CZ9V4ikv56BU\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 64096,
		"path": "../public/fonts/Gilroy-Bold.woff"
	},
	"/fonts/Gilroy-Bold.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"219b4-ialL0M+KS+eAz9G50vX2mEfsPfM\"",
		"mtime": "2026-12-04T00:59:19.318Z",
		"size": 137652,
		"path": "../public/fonts/Gilroy-Bold.eot"
	},
	"/fonts/Gilroy-Heavy.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"1f132-IQd87sEPnTMkn3+sGqRhcrtvi4Y\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 127282,
		"path": "../public/fonts/Gilroy-Heavy.eot"
	},
	"/fonts/Gilroy-Heavy.woff": {
		"type": "font/woff",
		"etag": "\"e48c-OG9D0VFuRbZ0GhfTmQ/mFv0x+m8\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 58508,
		"path": "../public/fonts/Gilroy-Heavy.woff"
	},
	"/fonts/Gilroy-BoldItalic.woff": {
		"type": "font/woff",
		"etag": "\"10c0c-9hc6sCXt3mBkf3WgfFeSaQP3+48\"",
		"mtime": "2026-12-04T00:59:19.319Z",
		"size": 68620,
		"path": "../public/fonts/Gilroy-BoldItalic.woff"
	},
	"/fonts/Gilroy-Heavy.woff2": {
		"type": "font/woff2",
		"etag": "\"9dd8-NjGo2oh9AmJrzj99O5qFmVGUzwo\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 40408,
		"path": "../public/fonts/Gilroy-Heavy.woff2"
	},
	"/fonts/Gilroy-Heavy.ttf": {
		"type": "font/ttf",
		"etag": "\"1efa0-EwYMJPYRVWvRS40U/LiDKQfY69w\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 126880,
		"path": "../public/fonts/Gilroy-Heavy.ttf"
	},
	"/fonts/Gilroy-HeavyItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"21254-UQdThoXN9Ci3uT6Ges4Da++4GBM\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 135764,
		"path": "../public/fonts/Gilroy-HeavyItalic.eot"
	},
	"/fonts/Gilroy-HeavyItalic.woff": {
		"type": "font/woff",
		"etag": "\"efac-HG7fqjKduqFpFLjaPF7JpNNK6cs\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 61356,
		"path": "../public/fonts/Gilroy-HeavyItalic.woff"
	},
	"/fonts/Gilroy-HeavyItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"a3d0-Te8dyt31p243nFh6EO30KEcLJm8\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 41936,
		"path": "../public/fonts/Gilroy-HeavyItalic.woff2"
	},
	"/fonts/Gilroy-Light.woff": {
		"type": "font/woff",
		"etag": "\"1014c-G7MoJUC5TnQ1d9BF6uqOYsmWznE\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 65868,
		"path": "../public/fonts/Gilroy-Light.woff"
	},
	"/fonts/Gilroy-Light.woff2": {
		"type": "font/woff2",
		"etag": "\"af44-w1RlM5rvqESpnw98bOY5vowUXCQ\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 44868,
		"path": "../public/fonts/Gilroy-Light.woff2"
	},
	"/fonts/Gilroy-LightItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"281b8-wBOYb5Fqr4fFxF3lYbzL+/DJzRw\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 164280,
		"path": "../public/fonts/Gilroy-LightItalic.eot"
	},
	"/fonts/Gilroy-HeavyItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"2109c-viJp3ynsrstE7Bi8j6MCOWoe2JU\"",
		"mtime": "2026-12-04T00:59:19.321Z",
		"size": 135324,
		"path": "../public/fonts/Gilroy-HeavyItalic.ttf"
	},
	"/fonts/Gilroy-Light.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"2404a-urQucULwIjJahLj7xpgmZ0DFC/Y\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 147530,
		"path": "../public/fonts/Gilroy-Light.eot"
	},
	"/fonts/Gilroy-LightItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"bbc4-Ex1VWFbnNlQvWLOMGNVbj8Nrtbo\"",
		"mtime": "2026-12-04T00:59:19.323Z",
		"size": 48068,
		"path": "../public/fonts/Gilroy-LightItalic.woff2"
	},
	"/fonts/Gilroy-Medium.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"23304-4hO2Kg5upmJnhJzXXXEQNzE2rR8\"",
		"mtime": "2026-12-04T00:59:19.324Z",
		"size": 144132,
		"path": "../public/fonts/Gilroy-Medium.eot"
	},
	"/fonts/Gilroy-LightItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"28000-x9lZEDtm4iQE2jIijoMhL4x00gw\"",
		"mtime": "2026-12-04T00:59:19.323Z",
		"size": 163840,
		"path": "../public/fonts/Gilroy-LightItalic.ttf"
	},
	"/fonts/Gilroy-Medium.woff": {
		"type": "font/woff",
		"etag": "\"10338-ZnD3E2xP35uIzN4DpQ4+Md1fnxA\"",
		"mtime": "2026-12-04T00:59:19.324Z",
		"size": 66360,
		"path": "../public/fonts/Gilroy-Medium.woff"
	},
	"/fonts/Gilroy-Light.ttf": {
		"type": "font/ttf",
		"etag": "\"23eb8-WId4jCzqeqRErXCTFXEA/iaGqkI\"",
		"mtime": "2026-12-04T00:59:19.322Z",
		"size": 147128,
		"path": "../public/fonts/Gilroy-Light.ttf"
	},
	"/fonts/Gilroy-Medium.woff2": {
		"type": "font/woff2",
		"etag": "\"b0c8-u07ls8qzXPiDXhrturNPb7Ic87Q\"",
		"mtime": "2026-12-04T00:59:19.324Z",
		"size": 45256,
		"path": "../public/fonts/Gilroy-Medium.woff2"
	},
	"/fonts/Gilroy-MediumItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"26e0e-AR6h0QQKdqqKQWfIoOQLzUgaKq4\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 159246,
		"path": "../public/fonts/Gilroy-MediumItalic.eot"
	},
	"/fonts/Gilroy-MediumItalic.woff": {
		"type": "font/woff",
		"etag": "\"117b0-L2W75Fw/zc7A5GF5qexavmWg/Bo\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 71600,
		"path": "../public/fonts/Gilroy-MediumItalic.woff"
	},
	"/fonts/Gilroy-MediumItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"26c50-RJOEH+2OVxT9ZjSHgl0FWCVkZaw\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 158800,
		"path": "../public/fonts/Gilroy-MediumItalic.ttf"
	},
	"/fonts/Gilroy-MediumItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"bcc4-a+dhxsWQfogVvwg8cNGdo1yPqoY\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 48324,
		"path": "../public/fonts/Gilroy-MediumItalic.woff2"
	},
	"/fonts/Gilroy-LightItalic.woff": {
		"type": "font/woff",
		"etag": "\"11810-WOR0l0fLYB5X5dvsGyODOgzQM18\"",
		"mtime": "2026-12-04T00:59:19.323Z",
		"size": 71696,
		"path": "../public/fonts/Gilroy-LightItalic.woff"
	},
	"/fonts/Gilroy-Regular.woff": {
		"type": "font/woff",
		"etag": "\"fc54-fx1Z1Fo76z9WNTjHT9p+0eZ7sDE\"",
		"mtime": "2026-12-04T00:59:19.326Z",
		"size": 64596,
		"path": "../public/fonts/Gilroy-Regular.woff"
	},
	"/fonts/Gilroy-Regular.ttf": {
		"type": "font/ttf",
		"etag": "\"236fc-8GZqFV3ocoruypipb2dpbvVyxJ0\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 145148,
		"path": "../public/fonts/Gilroy-Regular.ttf"
	},
	"/fonts/Gilroy-Regular.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"2389a-FSgKofELsVzQWRlPLFa6+g1+DJ4\"",
		"mtime": "2026-12-04T00:59:19.325Z",
		"size": 145562,
		"path": "../public/fonts/Gilroy-Regular.eot"
	},
	"/fonts/Gilroy-Medium.ttf": {
		"type": "font/ttf",
		"etag": "\"2316c-nufCpasJVxZnuXSBdJALuiN3ooc\"",
		"mtime": "2026-12-04T00:59:19.324Z",
		"size": 143724,
		"path": "../public/fonts/Gilroy-Medium.ttf"
	},
	"/fonts/Gilroy-Regular.woff2": {
		"type": "font/woff2",
		"etag": "\"abc0-6Pa/Z6h7JWoOA2ZfSSxx7fqNwjs\"",
		"mtime": "2026-12-04T00:59:19.326Z",
		"size": 43968,
		"path": "../public/fonts/Gilroy-Regular.woff2"
	},
	"/fonts/Gilroy-RegularItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"28128-4ZP0zpST3sDbN2XBj3eGVM1XMJU\"",
		"mtime": "2026-12-04T00:59:19.326Z",
		"size": 164136,
		"path": "../public/fonts/Gilroy-RegularItalic.eot"
	},
	"/fonts/Gilroy-RegularItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"27f64-N9ITcuLJHt1uj6YhokZdnyMEy30\"",
		"mtime": "2026-12-04T00:59:19.326Z",
		"size": 163684,
		"path": "../public/fonts/Gilroy-RegularItalic.ttf"
	},
	"/fonts/Gilroy-RegularItalic.woff": {
		"type": "font/woff",
		"etag": "\"11844-CgOqVdf2w21+JE7aLd42kmds1Es\"",
		"mtime": "2026-12-04T00:59:19.326Z",
		"size": 71748,
		"path": "../public/fonts/Gilroy-RegularItalic.woff"
	},
	"/fonts/Gilroy-RegularItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"bbb0-PrjCiBESWmayI1Lnc5sQAnrSiUM\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 48048,
		"path": "../public/fonts/Gilroy-RegularItalic.woff2"
	},
	"/fonts/Gilroy-SemiBold.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"223d2-sIpmgFmGe68YvRFyF4sslYYkhp0\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 140242,
		"path": "../public/fonts/Gilroy-SemiBold.eot"
	},
	"/fonts/Gilroy-SemiBold.woff": {
		"type": "font/woff",
		"etag": "\"fea8-yBUf6abRLFURP1G0unMMdUlk4kU\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 65192,
		"path": "../public/fonts/Gilroy-SemiBold.woff"
	},
	"/fonts/Gilroy-SemiBold.woff2": {
		"type": "font/woff2",
		"etag": "\"ae3c-yeFTE8awQ/ckun9jsgPp/Nh8OGQ\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 44604,
		"path": "../public/fonts/Gilroy-SemiBold.woff2"
	},
	"/fonts/Gilroy-SemiBold.ttf": {
		"type": "font/ttf",
		"etag": "\"2222c-oClPAfP9kkT6jEKTwgth8xf2Euo\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 139820,
		"path": "../public/fonts/Gilroy-SemiBold.ttf"
	},
	"/fonts/Gilroy-SemiBoldItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"25884-p63A23M213tpa+m+axcFieVY2UE\"",
		"mtime": "2026-12-04T00:59:19.327Z",
		"size": 153732,
		"path": "../public/fonts/Gilroy-SemiBoldItalic.eot"
	},
	"/fonts/Gilroy-SemiBoldItalic.woff": {
		"type": "font/woff",
		"etag": "\"10da8-uz5Jr/LTrDCN4sJO5R+g/OOEfBg\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 69032,
		"path": "../public/fonts/Gilroy-SemiBoldItalic.woff"
	},
	"/fonts/Gilroy-SemiBoldItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"256b8-jbopgvWwTWGM1/P1EcWa2qh/Efs\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 153272,
		"path": "../public/fonts/Gilroy-SemiBoldItalic.ttf"
	},
	"/fonts/Gilroy-Thin.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"24bd8-U3cTWlKNAsi7/2L/buhrlcdynzo\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 150488,
		"path": "../public/fonts/Gilroy-Thin.eot"
	},
	"/fonts/Gilroy-SemiBoldItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"b534-qskgBBuC/u0jVlsCW5itXsIrdFc\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 46388,
		"path": "../public/fonts/Gilroy-SemiBoldItalic.woff2"
	},
	"/fonts/Gilroy-Thin.woff2": {
		"type": "font/woff2",
		"etag": "\"aecc-jX1eeHQPhUNln1rYqTikprk+op0\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 44748,
		"path": "../public/fonts/Gilroy-Thin.woff2"
	},
	"/fonts/Gilroy-Thin.woff": {
		"type": "font/woff",
		"etag": "\"10014-Zg4BVzlH/SAm5Q4FQqAZoYmlh04\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 65556,
		"path": "../public/fonts/Gilroy-Thin.woff"
	},
	"/fonts/Gilroy-Thin.ttf": {
		"type": "font/ttf",
		"etag": "\"24a4c-g7fwfLmLTj44xpBqUDyOC6DxILs\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 150092,
		"path": "../public/fonts/Gilroy-Thin.ttf"
	},
	"/fonts/Gilroy-ThinItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"28a62-7bC6jCRdw0rtCrnKvyH+Cdiqs6I\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 166498,
		"path": "../public/fonts/Gilroy-ThinItalic.eot"
	},
	"/fonts/Gilroy-ThinItalic.woff": {
		"type": "font/woff",
		"etag": "\"11614-Wb7jzPfYXOJi/mhrMnTz/YlLqbQ\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 71188,
		"path": "../public/fonts/Gilroy-ThinItalic.woff"
	},
	"/fonts/Gilroy-ThinItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"ba40-SzcFo49u6EcvgIG/a1vuXYnSjW0\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 47680,
		"path": "../public/fonts/Gilroy-ThinItalic.woff2"
	},
	"/fonts/Gilroy-UltraLight.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"6f-Dd6P2REdgH4gKy+zf4vMQFL9hh4\"",
		"mtime": "2026-12-04T00:59:19.329Z",
		"size": 111,
		"path": "../public/fonts/Gilroy-UltraLight.eot"
	},
	"/fonts/Gilroy-ThinItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"288b0-AZtNl1ALtwy6BtPxZd8qm8NzidM\"",
		"mtime": "2026-12-04T00:59:19.328Z",
		"size": 166064,
		"path": "../public/fonts/Gilroy-ThinItalic.ttf"
	},
	"/fonts/Gilroy-UltraLight.woff": {
		"type": "font/woff",
		"etag": "\"104a4-v+6t3Ljkj55O1V+YaTDqTLevp/w\"",
		"mtime": "2026-12-04T00:59:19.329Z",
		"size": 66724,
		"path": "../public/fonts/Gilroy-UltraLight.woff"
	},
	"/fonts/Gilroy-UltraLight.ttf": {
		"type": "font/ttf",
		"etag": "\"248bc-IvIOS6pwcFgmY2W0BTe+SA4+MsI\"",
		"mtime": "2026-12-04T00:59:19.329Z",
		"size": 149692,
		"path": "../public/fonts/Gilroy-UltraLight.ttf"
	},
	"/fonts/Gilroy-UltraLightItalic.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"29090-HJfCG4Ovuhuy6frlHrGa6RLdnDM\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 168080,
		"path": "../public/fonts/Gilroy-UltraLightItalic.eot"
	},
	"/fonts/Gilroy-UltraLight.woff2": {
		"type": "font/woff2",
		"etag": "\"b160-RAdU84sedMcj6Sn3ieH+Qq5Cvsg\"",
		"mtime": "2026-12-04T00:59:19.329Z",
		"size": 45408,
		"path": "../public/fonts/Gilroy-UltraLight.woff2"
	},
	"/fonts/Gilroy-UltraLightItalic.ttf": {
		"type": "font/ttf",
		"etag": "\"28eb8-IIFJ4EnxwYv7EjB25B6MAPOTa/c\"",
		"mtime": "2026-12-04T00:59:19.329Z",
		"size": 167608,
		"path": "../public/fonts/Gilroy-UltraLightItalic.ttf"
	},
	"/fonts/Gilroy-UltraLightItalic.woff": {
		"type": "font/woff",
		"etag": "\"11c70-ergdUE1gv3J8YHTVkubhb5RH/CI\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 72816,
		"path": "../public/fonts/Gilroy-UltraLightItalic.woff"
	},
	"/fonts/Gilroy-UltraLightItalic.woff2": {
		"type": "font/woff2",
		"etag": "\"be48-WcthJxWzKKFmW7ryYNIQMke6KfU\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 48712,
		"path": "../public/fonts/Gilroy-UltraLightItalic.woff2"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-100-0.webp": {
		"type": "image/webp",
		"etag": "\"1366-K7wBI3uByYwJKslDbJP3ornezNc\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 4966,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-100-0.webp"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-240-0.webp": {
		"type": "image/webp",
		"etag": "\"52a8-47juei78PJUKnwM2NgfSk3vZ94Y\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 21160,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-240-0.webp"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-320-0.webp": {
		"type": "image/webp",
		"etag": "\"8584-FJGLc7Lj3Z2LfnEBG19Vr1e4Z5k\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 34180,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-320-0.webp"
	},
	"/fonts/Gilroy-UltraLight_1.eot": {
		"type": "application/vnd.ms-fontobject",
		"etag": "\"24a6e-8CsV9oZAsmO5tnnRpvHhLYVsC14\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 150126,
		"path": "../public/fonts/Gilroy-UltraLight_1.eot"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-1024-1024.webp": {
		"type": "image/webp",
		"etag": "\"38d06-Zaq6vTMocOLwP9wqJ47TcCnWuy4\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 232710,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-1024-1024.webp"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-480-0.webp": {
		"type": "image/webp",
		"etag": "\"10b2c-+7C8nsfoGjQ4gOE/BY3aYo0tDZ8\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 68396,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-480-0.webp"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-50-0.webp": {
		"type": "image/webp",
		"etag": "\"896-hDErYhnp3oRthHDPVDb1nbftjpk\"",
		"mtime": "2026-12-04T00:59:19.330Z",
		"size": 2198,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-50-0.webp"
	},
	"/images/adesivo-patch-sleep-beneficios.webp": {
		"type": "image/webp",
		"etag": "\"2b488-ZqANlmxNq4jE6P8uYZLwbtxhSFQ\"",
		"mtime": "2026-12-04T00:59:19.331Z",
		"size": 177288,
		"path": "../public/images/adesivo-patch-sleep-beneficios.webp"
	},
	"/images/adesivo-patch-sleep-destaque.webp": {
		"type": "image/webp",
		"etag": "\"377ca-P1O7TiSL6GKT8mUvEbvZtFAEDe0\"",
		"mtime": "2026-12-04T00:59:19.331Z",
		"size": 227274,
		"path": "../public/images/adesivo-patch-sleep-destaque.webp"
	},
	"/images/adesivo-patch-sleep-principal.webp": {
		"type": "image/webp",
		"etag": "\"283a4-csz1wEnqo47gJ/U7u476Fgu8K8Q\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 164772,
		"path": "../public/images/adesivo-patch-sleep-principal.webp"
	},
	"/images/adesivo-patch-sleep-ritual.webp": {
		"type": "image/webp",
		"etag": "\"232b0-LCUYmYkOGGLtHFGRSO0PbFwDIS4\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 144048,
		"path": "../public/images/adesivo-patch-sleep-ritual.webp"
	},
	"/images/adesivo-patch-sleep-testemunhos.webp": {
		"type": "image/webp",
		"etag": "\"10972-XR4CheQyB6CZyPRSq9/Cy+8PGVE\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 67954,
		"path": "../public/images/adesivo-patch-sleep-testemunhos.webp"
	},
	"/images/adesivo-patch-sleep-transparencia.webp": {
		"type": "image/webp",
		"etag": "\"12b4a-4hzRhL3A8sx5vGy2bxj+eR5w9TY\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 76618,
		"path": "../public/images/adesivo-patch-sleep-transparencia.webp"
	},
	"/images/night-compare-icon-1.svg": {
		"type": "image/svg+xml",
		"etag": "\"daf-NlC/rVCvtLI8vVZGEN7nMRIsMfE\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 3503,
		"path": "../public/images/night-compare-icon-1.svg"
	},
	"/images/adesivo-patch-sleep-kit2.webp": {
		"type": "image/webp",
		"etag": "\"21bc2-Hi5HIRz2o98mBI60sLyq19riWs0\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 138178,
		"path": "../public/images/adesivo-patch-sleep-kit2.webp"
	},
	"/images/adesivo-patch-sleep-kit3.webp": {
		"type": "image/webp",
		"etag": "\"24420-lsOsdQj1yNZA9Ji7u1tiRMtcBoo\"",
		"mtime": "2026-12-04T00:59:19.331Z",
		"size": 148512,
		"path": "../public/images/adesivo-patch-sleep-kit3.webp"
	},
	"/images/night-compare-icon-2.svg": {
		"type": "image/svg+xml",
		"etag": "\"c90-xoqbItNX7AozPsRcK3yVqLrPe0s\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 3216,
		"path": "../public/images/night-compare-icon-2.svg"
	},
	"/images/04-nigth-8e3f62b1511762d2b617863748192676-640-0.webp": {
		"type": "image/webp",
		"etag": "\"1a9f6-sLghzS8cTm1ivK+zfE3ECOJNLJE\"",
		"mtime": "2026-12-04T00:59:19.331Z",
		"size": 109046,
		"path": "../public/images/04-nigth-8e3f62b1511762d2b617863748192676-640-0.webp"
	},
	"/images/night-transparency-icon-1.png": {
		"type": "image/png",
		"etag": "\"812-AYV3XxigiMjweRhi4KNbrVpDVNs\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 2066,
		"path": "../public/images/night-transparency-icon-1.png"
	},
	"/images/logo.svg": {
		"type": "image/svg+xml",
		"etag": "\"1947-twFNIyFva+wcr2L8Bnz6sQtvwOU\"",
		"mtime": "2026-12-04T00:59:19.332Z",
		"size": 6471,
		"path": "../public/images/logo.svg"
	},
	"/images/night-transparency-icon-2.png": {
		"type": "image/png",
		"etag": "\"175f-TQKl6hWDdm/It1qabA6dYOKvdLk\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 5983,
		"path": "../public/images/night-transparency-icon-2.png"
	},
	"/images/night-transparency-icon-3.png": {
		"type": "image/png",
		"etag": "\"1aac-YtZjBRZaDCMGq0O9b2v8h6Z+LHU\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 6828,
		"path": "../public/images/night-transparency-icon-3.png"
	},
	"/images/night-transparency-icon-4.png": {
		"type": "image/png",
		"etag": "\"187d-jj9pTbqZtsYaMhiImsubZqA232Q\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 6269,
		"path": "../public/images/night-transparency-icon-4.png"
	},
	"/media/night-coracao.mp4": {
		"type": "video/mp4",
		"etag": "\"576de-TkqLsu6Zsa2pTNOqjUitPbOXVkQ\"",
		"mtime": "2026-12-04T00:59:19.312Z",
		"size": 358110,
		"path": "../public/media/night-coracao.mp4"
	},
	"/x/x-core.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"562-XEIYJzI/uH6TT1fbS3Oq8VRzOQY\"",
		"mtime": "2026-12-04T00:59:19.312Z",
		"size": 1378,
		"path": "../public/x/x-core.js"
	},
	"/x/x-pixel.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"64a-M4NBAcrxDAgT/r7Xv4jfu8bgm0Y\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 1610,
		"path": "../public/x/x-pixel.js"
	},
	"/media/noite-coracao.mp4": {
		"type": "video/mp4",
		"etag": "\"576de-TkqLsu6Zsa2pTNOqjUitPbOXVkQ\"",
		"mtime": "2026-12-04T00:59:19.335Z",
		"size": 358110,
		"path": "../public/media/noite-coracao.mp4"
	},
	"/images/night-coracao-poster.jpg": {
		"type": "image/jpeg",
		"etag": "\"1f641-9Eq0VIzRFPbHJ5mvDULL4YVfAnw\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 128577,
		"path": "../public/images/night-coracao-poster.jpg"
	},
	"/images/adesivo-patch-sleep-principal.png": {
		"type": "image/png",
		"etag": "\"195ba1-hYB1SeDkWMIF9qpO882aE4ZWfvw\"",
		"mtime": "2026-12-04T00:59:19.333Z",
		"size": 1661857,
		"path": "../public/images/adesivo-patch-sleep-principal.png"
	},
	"/js/jquery.min.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1762a-1sH0GXLeB7Cb+mPS5Q+atB7Dcr0\"",
		"mtime": "2026-12-04T00:59:19.334Z",
		"size": 95786,
		"path": "../public/js/jquery.min.js"
	},
	"/js/oaiq.min.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c046-tPqFFeWQdTTb4fodSfK6IVRb/os\"",
		"mtime": "2026-12-04T00:59:19.334Z",
		"size": 114758,
		"path": "../public/js/oaiq.min.js"
	},
	"/js/linkedstore-v2-0b7241119ac781c2c8c2890dca3b317530.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6c828-mvFywdnUX4xHX8LHsnLE9/FJqhk\"",
		"mtime": "2026-12-04T00:59:19.334Z",
		"size": 444456,
		"path": "../public/js/linkedstore-v2-0b7241119ac781c2c8c2890dca3b317530.js"
	},
	"/js/email-decode.min.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d7-qK+Q10guHpnQPea/iP7SMVxd1yg\"",
		"mtime": "2026-12-04T00:59:19.311Z",
		"size": 1239,
		"path": "../public/js/email-decode.min.js"
	},
	"/assets/aistudio/images_6af69b93.jpg": {
		"type": "image/jpeg",
		"etag": "\"458f-rLFmYfi9fsHi70PjoMoQn6VilUk\"",
		"mtime": "2026-12-04T00:59:19.336Z",
		"size": 17807,
		"path": "../public/assets/aistudio/images_6af69b93.jpg"
	},
	"/croca/commercial/cart-bridge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1652-/RO4pd30nyMhR57d6MgjoDg4Zao\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 5714,
		"path": "../public/croca/commercial/cart-bridge.js"
	},
	"/croca/commercial/offers-core.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4baf-Qw/lQ8RJg+sevA77qd3HpS47vuk\"",
		"mtime": "2026-12-04T00:59:19.336Z",
		"size": 19375,
		"path": "../public/croca/commercial/offers-core.js"
	},
	"/croca/commercial/commercial.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"7528-kVtyw5cz+S6LFrSDC3JMJerP1/g\"",
		"mtime": "2026-12-04T00:59:19.336Z",
		"size": 29992,
		"path": "../public/croca/commercial/commercial.css"
	},
	"/assets/aistudio/O_adesivo__1__6dd20aa7.png": {
		"type": "image/png",
		"etag": "\"e3eb4-MaKav3BP991TbhtonVd60HksGMU\"",
		"mtime": "2026-12-04T00:59:19.335Z",
		"size": 933556,
		"path": "../public/assets/aistudio/O_adesivo__1__6dd20aa7.png"
	},
	"/croca/commercial/index.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"59f-GmCKgtIn/Pr0cUPS0kRxthM5cYk\"",
		"mtime": "2026-12-04T00:59:19.336Z",
		"size": 1439,
		"path": "../public/croca/commercial/index.js"
	},
	"/croca/embalagens/70-cacau.webp": {
		"type": "image/webp",
		"etag": "\"c47a-UVKJmcecnGkt7I+or81eTh3CSNw\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 50298,
		"path": "../public/croca/embalagens/70-cacau.webp"
	},
	"/croca/embalagens/branco.webp": {
		"type": "image/webp",
		"etag": "\"ac2c-Wcg2ECPR6xbk+NgRPS8YRh8HNaM\"",
		"mtime": "2026-12-04T00:59:19.336Z",
		"size": 44076,
		"path": "../public/croca/embalagens/branco.webp"
	},
	"/croca/embalagens/detalhe.webp": {
		"type": "image/webp",
		"etag": "\"ef2a-JbJgOsDMWP1uyx5t/FO2H454kow\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 61226,
		"path": "../public/croca/embalagens/detalhe.webp"
	},
	"/images/night-aprovado.png": {
		"type": "image/png",
		"etag": "\"2c47a3-V/9Jdm8YGAjK8OHCAZ2aCf65Fwc\"",
		"mtime": "2026-12-04T00:59:19.335Z",
		"size": 2901923,
		"path": "../public/images/night-aprovado.png"
	},
	"/croca/embalagens/leite.webp": {
		"type": "image/webp",
		"etag": "\"b75a-40oo29s/QNbJI25PLtgJwOTRcU8\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 46938,
		"path": "../public/croca/embalagens/leite.webp"
	},
	"/assets/aistudio/Caracter_sticas_do_Adesivo_Natural_do_Sono_b227b792.png": {
		"type": "image/png",
		"etag": "\"15e543-Q99NRBNZPMxuZX01UnyJcSEarho\"",
		"mtime": "2026-12-04T00:59:19.313Z",
		"size": 1434947,
		"path": "../public/assets/aistudio/Caracter_sticas_do_Adesivo_Natural_do_Sono_b227b792.png"
	},
	"/croca/embalagens/limao.webp": {
		"type": "image/webp",
		"etag": "\"b354-CV99pXL4LC3ae9eE0/XtKH9LL68\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 45908,
		"path": "../public/croca/embalagens/limao.webp"
	},
	"/croca/embalagens/pov-sabores.webp": {
		"type": "image/webp",
		"etag": "\"17d16-jG7/ufcMfLxmbmmZkn0uv4vrCj8\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 97558,
		"path": "../public/croca/embalagens/pov-sabores.webp"
	},
	"/croca/embalagens/linha-completa.webp": {
		"type": "image/webp",
		"etag": "\"19458-zov76x2wCL3NWFcxjrrA1rKqOTY\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 103512,
		"path": "../public/croca/embalagens/linha-completa.webp"
	},
	"/croca/embalagens/pov-corte.webp": {
		"type": "image/webp",
		"etag": "\"18ae6-rU1t9RxSkC7Od87LB7LLnwRHm3A\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 101094,
		"path": "../public/croca/embalagens/pov-corte.webp"
	},
	"/croca/embalagens/rubi.webp": {
		"type": "image/webp",
		"etag": "\"c280-uKyhiJnyvU5r16zxrbi4Q72nK+E\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 49792,
		"path": "../public/croca/embalagens/rubi.webp"
	},
	"/croca/embalagens/mix-3-sabores.webp": {
		"type": "image/webp",
		"etag": "\"103d0-DWJIwuIAaiUf5i5JcSxzQdbDE7g\"",
		"mtime": "2026-12-04T00:59:19.337Z",
		"size": 66512,
		"path": "../public/croca/embalagens/mix-3-sabores.webp"
	},
	"/croca/embalagens/zero-branco.webp": {
		"type": "image/webp",
		"etag": "\"a154-/UzR+StKXVPRVXi3hhdLMgNEe4E\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 41300,
		"path": "../public/croca/embalagens/zero-branco.webp"
	},
	"/croca/embalagens/zero-preto.webp": {
		"type": "image/webp",
		"etag": "\"bd84-zrx9uD5E9F6H+CCQE69dDIySWVs\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 48516,
		"path": "../public/croca/embalagens/zero-preto.webp"
	},
	"/croca/frete/correios-real.webp": {
		"type": "image/webp",
		"etag": "\"33e2-nqPdXvG9v9buoMLgH2PaAXYcF7M\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 13282,
		"path": "../public/croca/frete/correios-real.webp"
	},
	"/croca/frete/correios.svg": {
		"type": "image/svg+xml",
		"etag": "\"3bb-i+c+P4BNmzmGRkLOLE+F5G6vPic\"",
		"mtime": "2026-12-04T00:59:19.352Z",
		"size": 955,
		"path": "../public/croca/frete/correios.svg"
	},
	"/croca/frete/correios-expresso.svg": {
		"type": "image/svg+xml",
		"etag": "\"3ad-irFbKOf4VcAj6oOqtuo1g9zNVRU\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 941,
		"path": "../public/croca/frete/correios-expresso.svg"
	},
	"/croca/frete/sedex-real.webp": {
		"type": "image/webp",
		"etag": "\"30d2-0OCmCcYCZEX1uARiip6/ppjCKCw\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 12498,
		"path": "../public/croca/frete/sedex-real.webp"
	},
	"/croca/frete/sedex.svg": {
		"type": "image/svg+xml",
		"etag": "\"362-hafSt27+1pCTkeO7WbCjCwW5g3Y\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 866,
		"path": "../public/croca/frete/sedex.svg"
	},
	"/croca/produtos/almond-crunch-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"8cca-jczUkglbJrQR2gWeKv/6us+6+xU\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 36042,
		"path": "../public/croca/produtos/almond-crunch-detalhe.webp"
	},
	"/croca/produtos/almond-crunch-mesa.webp": {
		"type": "image/webp",
		"etag": "\"1286e-O5v7wzj5gpn4Y59+wo0b5xI77Zk\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 75886,
		"path": "../public/croca/produtos/almond-crunch-mesa.webp"
	},
	"/croca/produtos/almond-crunch.webp": {
		"type": "image/webp",
		"etag": "\"99c8-7CFJDY4O4sce+l8F+MrKo1nhRhE\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 39368,
		"path": "../public/croca/produtos/almond-crunch.webp"
	},
	"/croca/produtos/banana-bites-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"8718-QboElru43zky3jiaM2uB1/hcjZ8\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 34584,
		"path": "../public/croca/produtos/banana-bites-detalhe.webp"
	},
	"/croca/produtos/almond-crunch-mao.webp": {
		"type": "image/webp",
		"etag": "\"859c-GhkngkyRsNSDNagWLCAswmWojpE\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 34204,
		"path": "../public/croca/produtos/almond-crunch-mao.webp"
	},
	"/croca/produtos/banana-bites-mao.webp": {
		"type": "image/webp",
		"etag": "\"93de-mvgEfpvcIYscMVbyLy06g7eJbgU\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 37854,
		"path": "../public/croca/produtos/banana-bites-mao.webp"
	},
	"/croca/produtos/banana-bites.webp": {
		"type": "image/webp",
		"etag": "\"9076-GaYZN6eu0VQk15PKq/kMlyzMgrY\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 36982,
		"path": "../public/croca/produtos/banana-bites.webp"
	},
	"/croca/produtos/banana-bites-mesa.webp": {
		"type": "image/webp",
		"etag": "\"be24-SiN28qsgyJiCQOBAi/PsnxOIqN8\"",
		"mtime": "2026-12-04T00:59:19.350Z",
		"size": 48676,
		"path": "../public/croca/produtos/banana-bites-mesa.webp"
	},
	"/croca/produtos/colecao-gastronomia.webp": {
		"type": "image/webp",
		"etag": "\"2c466-Mg8w5EAIs3Gg+1MG9+iq2BGxXnk\"",
		"mtime": "2026-12-04T00:59:19.351Z",
		"size": 181350,
		"path": "../public/croca/produtos/colecao-gastronomia.webp"
	},
	"/croca/produtos/date-pistachio-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"ba28-ThUZ6fu4jkNjm3KmA+ulw9/73Ak\"",
		"mtime": "2026-12-04T00:59:19.351Z",
		"size": 47656,
		"path": "../public/croca/produtos/date-pistachio-detalhe.webp"
	},
	"/croca/produtos/date-pistachio-mao.webp": {
		"type": "image/webp",
		"etag": "\"c328-z97UtEsqY6dYppsN+O9mEPN0vWc\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 49960,
		"path": "../public/croca/produtos/date-pistachio-mao.webp"
	},
	"/croca/produtos/date-pistachio-mesa.webp": {
		"type": "image/webp",
		"etag": "\"114ec-ziTia5b0C2i78Z2OqNM+5I48gOY\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 70892,
		"path": "../public/croca/produtos/date-pistachio-mesa.webp"
	},
	"/croca/produtos/date-pistachio.webp": {
		"type": "image/webp",
		"etag": "\"a468-gpIga7HWohBoep2fOJlCASunq2A\"",
		"mtime": "2026-12-04T00:59:19.338Z",
		"size": 42088,
		"path": "../public/croca/produtos/date-pistachio.webp"
	},
	"/croca/produtos/fruit-mix-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"c29e-+d3m77iGDShoHnQT+/sUIQolpuA\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 49822,
		"path": "../public/croca/produtos/fruit-mix-detalhe.webp"
	},
	"/croca/produtos/fruit-mix-mao.webp": {
		"type": "image/webp",
		"etag": "\"e43c-9Ly657wjC/ECbz5GXtH0qCpZ54Q\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 58428,
		"path": "../public/croca/produtos/fruit-mix-mao.webp"
	},
	"/croca/produtos/fruit-mix-mesa.webp": {
		"type": "image/webp",
		"etag": "\"155fc-tQlSzS2VgtnWlSqdkCLwwVGlLJA\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 87548,
		"path": "../public/croca/produtos/fruit-mix-mesa.webp"
	},
	"/croca/produtos/fruit-mix.webp": {
		"type": "image/webp",
		"etag": "\"a378-Rr26MMgZQ1qiOmkxdufU1E5E7Lo\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 41848,
		"path": "../public/croca/produtos/fruit-mix.webp"
	},
	"/croca/produtos/fruit-selection-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"d390-zNdP70QUfulm30mM1A/j7dyBtAU\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 54160,
		"path": "../public/croca/produtos/fruit-selection-detalhe.webp"
	},
	"/croca/produtos/fruit-selection-mao.webp": {
		"type": "image/webp",
		"etag": "\"fc38-wfrsxAf85AmQdXJGZiYtRK0reLk\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 64568,
		"path": "../public/croca/produtos/fruit-selection-mao.webp"
	},
	"/croca/produtos/fruit-selection.webp": {
		"type": "image/webp",
		"etag": "\"c6a8-7vfnXLzhzlln5CW2yXuqtdTZxdc\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 50856,
		"path": "../public/croca/produtos/fruit-selection.webp"
	},
	"/croca/produtos/fruit-selection-mesa.webp": {
		"type": "image/webp",
		"etag": "\"16452-FI16x6lH+NEuVfTOHCUW0IAphAI\"",
		"mtime": "2026-12-04T00:59:19.339Z",
		"size": 91218,
		"path": "../public/croca/produtos/fruit-selection-mesa.webp"
	},
	"/croca/produtos/grape-noir-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"95d6-cCLG2LZubwToIIPvgQbykbYXsK4\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 38358,
		"path": "../public/croca/produtos/grape-noir-detalhe.webp"
	},
	"/croca/produtos/grape-noir-mao.webp": {
		"type": "image/webp",
		"etag": "\"8be8-4qWUsdbf6gtURIF+Yx5No6dtUN4\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 35816,
		"path": "../public/croca/produtos/grape-noir-mao.webp"
	},
	"/croca/produtos/grape-noir-mesa.webp": {
		"type": "image/webp",
		"etag": "\"10ab2-VUovsrTiGtJnKwukPudAdWeNl8w\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 68274,
		"path": "../public/croca/produtos/grape-noir-mesa.webp"
	},
	"/croca/produtos/grape-noir.webp": {
		"type": "image/webp",
		"etag": "\"97de-U05GC9z6Ys+QoYE0Vao2kOuSXe8\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 38878,
		"path": "../public/croca/produtos/grape-noir.webp"
	},
	"/croca/produtos/mango-crisps-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"9a5e-2PhhtEw7aB4wlZ+bQeFtjoCc8CU\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 39518,
		"path": "../public/croca/produtos/mango-crisps-detalhe.webp"
	},
	"/croca/produtos/mango-crisps-mao.webp": {
		"type": "image/webp",
		"etag": "\"c4a6-bJh6KWvPJx1Xg1QV9TXAAPMAphQ\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 50342,
		"path": "../public/croca/produtos/mango-crisps-mao.webp"
	},
	"/croca/produtos/mango-crisps-mesa.webp": {
		"type": "image/webp",
		"etag": "\"143ce-inlUbGPlSQvT5QA4h1L8FJnjSiA\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 82894,
		"path": "../public/croca/produtos/mango-crisps-mesa.webp"
	},
	"/croca/produtos/mango-crisps.webp": {
		"type": "image/webp",
		"etag": "\"9382-dqakPQvV2JQ4Zekl67eTwVJ87Ko\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 37762,
		"path": "../public/croca/produtos/mango-crisps.webp"
	},
	"/croca/produtos/pistachio-dark-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"83fa-lDYLY/24ZU5JyjS/8S7T4Fvll0E\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 33786,
		"path": "../public/croca/produtos/pistachio-dark-detalhe.webp"
	},
	"/croca/produtos/pistachio-dark-mao.webp": {
		"type": "image/webp",
		"etag": "\"844a-x+dNn5K5eI54KiztSD25o5iryKw\"",
		"mtime": "2026-12-04T00:59:19.340Z",
		"size": 33866,
		"path": "../public/croca/produtos/pistachio-dark-mao.webp"
	},
	"/croca/produtos/pistachio-dark-mesa.webp": {
		"type": "image/webp",
		"etag": "\"dc30-LPNXoxliftq7lOT+4DmqIhXZWMc\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 56368,
		"path": "../public/croca/produtos/pistachio-dark-mesa.webp"
	},
	"/croca/produtos/pistachio-dark.webp": {
		"type": "image/webp",
		"etag": "\"94a8-9nGNgtRsIO0ptpxJCcEYO4jk4OU\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 38056,
		"path": "../public/croca/produtos/pistachio-dark.webp"
	},
	"/croca/produtos/processo-drageado.webp": {
		"type": "image/webp",
		"etag": "\"11336-V0gMjFeXsBM47fB1gPfzGdEO6Ns\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 70454,
		"path": "../public/croca/produtos/processo-drageado.webp"
	},
	"/croca/produtos/processo-envio.webp": {
		"type": "image/webp",
		"etag": "\"a54c-gwTt1Y+IfHIiRed23ka7dwDLOLQ\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 42316,
		"path": "../public/croca/produtos/processo-envio.webp"
	},
	"/croca/produtos/processo-selecao.webp": {
		"type": "image/webp",
		"etag": "\"138ec-NWT+YCUFGb6CEuUx0iZjw//v1Zg\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 80108,
		"path": "../public/croca/produtos/processo-selecao.webp"
	},
	"/croca/produtos/raspberry-white-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"90b8-fzmi8huqDFggD4bqgyDwKtkZ/6A\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 37048,
		"path": "../public/croca/produtos/raspberry-white-detalhe.webp"
	},
	"/croca/produtos/raspberry-white-mao.webp": {
		"type": "image/webp",
		"etag": "\"9d0a-jT/OSRLSOikETyrrgVFa6o7xG8w\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 40202,
		"path": "../public/croca/produtos/raspberry-white-mao.webp"
	},
	"/croca/produtos/raspberry-white-mesa.webp": {
		"type": "image/webp",
		"etag": "\"11f26-0E4Ty/O0SJulserjEAZ27fW1u78\"",
		"mtime": "2026-12-04T00:59:19.341Z",
		"size": 73510,
		"path": "../public/croca/produtos/raspberry-white-mesa.webp"
	},
	"/croca/produtos/raspberry-white.webp": {
		"type": "image/webp",
		"etag": "\"997e-6S11OHEOCWtgyPeUb5W4oFwqpEc\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 39294,
		"path": "../public/croca/produtos/raspberry-white.webp"
	},
	"/croca/produtos/yogurt-cubes-detalhe.webp": {
		"type": "image/webp",
		"etag": "\"9c0e-p79JrnZ6G6/jiVajhgMPU4oqVUs\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 39950,
		"path": "../public/croca/produtos/yogurt-cubes-detalhe.webp"
	},
	"/croca/produtos/yogurt-cubes-mao.webp": {
		"type": "image/webp",
		"etag": "\"d290-oQNj862u6d5/cg3OBhkcdcLGoNQ\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 53904,
		"path": "../public/croca/produtos/yogurt-cubes-mao.webp"
	},
	"/croca/produtos/yogurt-cubes-mesa.webp": {
		"type": "image/webp",
		"etag": "\"10630-YtEzM/YKG/MkfHOkE4qOlcJn9wQ\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 67120,
		"path": "../public/croca/produtos/yogurt-cubes-mesa.webp"
	},
	"/croca/produtos/yogurt-cubes.webp": {
		"type": "image/webp",
		"etag": "\"94f0-mtwm/klEIwJX3JsTBqrpA3fkyf8\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 38128,
		"path": "../public/croca/produtos/yogurt-cubes.webp"
	},
	"/croca/recovery/recovery-core.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d2d-QhIGLzjfytFL94YS/c6SUmKrzzs\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 7469,
		"path": "../public/croca/recovery/recovery-core.js"
	},
	"/croca/produtos/processo-liofilizacao.webp": {
		"type": "image/webp",
		"etag": "\"fa36-SnRbz0EC01+OsiAgvAFM1rVD3Eo\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 64054,
		"path": "../public/croca/produtos/processo-liofilizacao.webp"
	},
	"/croca/recovery/recovery-engine.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4e7c-8Uqhpkkj4ugTc5aTgTxgGFw1FkU\"",
		"mtime": "2026-12-04T00:59:19.351Z",
		"size": 20092,
		"path": "../public/croca/recovery/recovery-engine.js"
	},
	"/croca/recovery/recovery.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"165b-Ihx/iOIxlVOBR60zSd/+Ba9qZLU\"",
		"mtime": "2026-12-04T00:59:19.342Z",
		"size": 5723,
		"path": "../public/croca/recovery/recovery.css"
	},
	"/croca/sabores/70-cacau.svg": {
		"type": "image/svg+xml",
		"etag": "\"7db-wUD8wnaC3ePU5nzo0BM8eLU20p4\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 2011,
		"path": "../public/croca/sabores/70-cacau.svg"
	},
	"/croca/sabores/leite.svg": {
		"type": "image/svg+xml",
		"etag": "\"7d9-MP0W4HfTtofGWeAGM56alilwrNw\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 2009,
		"path": "../public/croca/sabores/leite.svg"
	},
	"/croca/sabores/branco.svg": {
		"type": "image/svg+xml",
		"etag": "\"7d5-Gq39E10oAuGPPmzxZfVBBS2Bv4Y\"",
		"mtime": "2026-12-04T00:59:19.350Z",
		"size": 2005,
		"path": "../public/croca/sabores/branco.svg"
	},
	"/croca/sabores/limao.svg": {
		"type": "image/svg+xml",
		"etag": "\"7e9-2+Wi7ldmdC7xB3cSPIlVYE2GjPU\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 2025,
		"path": "../public/croca/sabores/limao.svg"
	},
	"/croca/sabores/rubi.svg": {
		"type": "image/svg+xml",
		"etag": "\"7d1-dlk8J8IHvsWhonBPHcx8Bg59WY8\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 2001,
		"path": "../public/croca/sabores/rubi.svg"
	},
	"/croca/sabores/zero-branco.svg": {
		"type": "image/svg+xml",
		"etag": "\"80b-UxhSdjEJ/HRW63ASGKOnWfhou6Y\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 2059,
		"path": "../public/croca/sabores/zero-branco.svg"
	},
	"/croca/sabores/zero-preto.svg": {
		"type": "image/svg+xml",
		"etag": "\"809-hqEAuFyMPOpf+BGDzJJCpfW4dp0\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 2057,
		"path": "../public/croca/sabores/zero-preto.svg"
	},
	"/croca/video/estalo-poster.webp": {
		"type": "image/webp",
		"etag": "\"54a2-eK2lF6I6EUXYuty+kt+d2UlpPf0\"",
		"mtime": "2026-12-04T00:59:19.314Z",
		"size": 21666,
		"path": "../public/croca/video/estalo-poster.webp"
	},
	"/croca/video/hero-drageado-poster.webp": {
		"type": "image/webp",
		"etag": "\"5230-PrVSIFEaqvGFKs2lXBWMhQ43K0o\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 21040,
		"path": "../public/croca/video/hero-drageado-poster.webp"
	},
	"/croca/video/estalo.mp4": {
		"type": "video/mp4",
		"etag": "\"50b3d-8MaR0dVFM5xhFUprF1bDYZeH/Ps\"",
		"mtime": "2026-12-04T00:59:19.343Z",
		"size": 330557,
		"path": "../public/croca/video/estalo.mp4"
	},
	"/croca/video/processo-drageado-poster.webp": {
		"type": "image/webp",
		"etag": "\"a948-6OC/E0KAHAmXRB6+dU8MfpXXjJg\"",
		"mtime": "2026-12-04T00:59:19.345Z",
		"size": 43336,
		"path": "../public/croca/video/processo-drageado-poster.webp"
	},
	"/croca/video/processo-liofilizacao-poster.webp": {
		"type": "image/webp",
		"etag": "\"d948-EJ2qEDYTMZsHjdzCjGbatxS9tRY\"",
		"mtime": "2026-12-04T00:59:19.344Z",
		"size": 55624,
		"path": "../public/croca/video/processo-liofilizacao-poster.webp"
	},
	"/croca/video/processo-pacote-poster.webp": {
		"type": "image/webp",
		"etag": "\"34c8-OxuaA2tuBgXw3uyxWgyaDDPOD68\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 13512,
		"path": "../public/croca/video/processo-pacote-poster.webp"
	},
	"/images/thumbs/adesivo-patch-sleep-kit2.webp": {
		"type": "image/webp",
		"etag": "\"174c-U33qxd7ydrWx7QCeJgvCvU8yNl0\"",
		"mtime": "2026-12-04T00:59:19.315Z",
		"size": 5964,
		"path": "../public/images/thumbs/adesivo-patch-sleep-kit2.webp"
	},
	"/images/thumbs/adesivo-patch-sleep-kit3.webp": {
		"type": "image/webp",
		"etag": "\"198a-9v+cHz/MlH/dp2RvBN4Gzw+yOfo\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 6538,
		"path": "../public/images/thumbs/adesivo-patch-sleep-kit3.webp"
	},
	"/images/thumbs/adesivo-patch-sleep-principal.webp": {
		"type": "image/webp",
		"etag": "\"179c-d4lctcZ5X9n8ncNGUGiIXy86pOc\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 6044,
		"path": "../public/images/thumbs/adesivo-patch-sleep-principal.webp"
	},
	"/croca/commercial/components/cart-offers.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"143-n8qGHjmJ91NI7LdQY9pF81fzV0g\"",
		"mtime": "2026-12-04T00:59:19.315Z",
		"size": 323,
		"path": "../public/croca/commercial/components/cart-offers.js"
	},
	"/croca/commercial/components/combos-section.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a19-FsWFblQa9b7MqTIYgFg0E6jZ29M\"",
		"mtime": "2026-12-04T00:59:19.349Z",
		"size": 6681,
		"path": "../public/croca/commercial/components/combos-section.js"
	},
	"/croca/commercial/components/custom-kit-builder.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f48-5/RvRn9cEfdvvFVNdck5bMyPur4\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 8008,
		"path": "../public/croca/commercial/components/custom-kit-builder.js"
	},
	"/croca/video/processo-pacote.mp4": {
		"type": "video/mp4",
		"etag": "\"b860f-TzC/alYJbH559xP6i9/5r2ocNgg\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 755215,
		"path": "../public/croca/video/processo-pacote.mp4"
	},
	"/croca/commercial/components/recommendations.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ad7-Wa0qmGw6/NolO4S0gDHflltFK+E\"",
		"mtime": "2026-12-04T00:59:19.348Z",
		"size": 2775,
		"path": "../public/croca/commercial/components/recommendations.js"
	},
	"/croca/commercial/components/quantity-offers.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e5-q755GKlTfoilVcgQWCnv5C9hokc\"",
		"mtime": "2026-12-04T00:59:19.348Z",
		"size": 5349,
		"path": "../public/croca/commercial/components/quantity-offers.js"
	},
	"/croca/commercial/components/gift-kits.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17fb-uMNiz6NYyU03GencDIqUlKkV38I\"",
		"mtime": "2026-12-04T00:59:19.347Z",
		"size": 6139,
		"path": "../public/croca/commercial/components/gift-kits.js"
	},
	"/croca/video/processo-liofilizacao.mp4": {
		"type": "video/mp4",
		"etag": "\"149499-7EJgPY32q5oDrVDIpahi4JH9PSQ\"",
		"mtime": "2026-12-04T00:59:19.346Z",
		"size": 1348761,
		"path": "../public/croca/video/processo-liofilizacao.mp4"
	},
	"/croca/commercial/components/hero-video.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1287-JOal7fEsdhrksXyqArBCa6khSd8\"",
		"mtime": "2026-12-04T00:59:19.348Z",
		"size": 4743,
		"path": "../public/croca/commercial/components/hero-video.js"
	},
	"/croca/video/processo-drageado.mp4": {
		"type": "video/mp4",
		"etag": "\"2f4f4e-IbVkBduH9HU0ducfRoaVB7o92FE\"",
		"mtime": "2026-12-04T00:59:19.349Z",
		"size": 3100494,
		"path": "../public/croca/video/processo-drageado.mp4"
	},
	"/assets/aistudio/Video_Project_1__5__b4216189.mp4": {
		"type": "video/mp4",
		"etag": "\"8f726d-6s4UmJpY5iGVugIl8w4FrjlgWcg\"",
		"mtime": "2026-12-04T00:59:19.344Z",
		"size": 9400941,
		"path": "../public/assets/aistudio/Video_Project_1__5__b4216189.mp4"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
