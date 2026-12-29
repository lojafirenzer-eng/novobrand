// X (Twitter) conversion tracking base code, pixel rmwk8. Shared by the raw store pages
// (static-page.ts) and the React pages (__root.tsx), mirroring google-tag.ts.
export const X_PIXEL_ID = "rmwk8";
// Pixel antigo, mantido enquanto os eventos tw-rj2co-* ainda estão no site.
export const X_PIXEL_ID_OLD = "rj2co";
// Novo pixel adicionado junto aos pixels existentes.
export const X_PIXEL_ID_RON6X = "ron6x";

// The snippet exactly as X provides it (script body only).
export const X_PIXEL_SCRIPT = `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','${X_PIXEL_ID}');
twq('config','${X_PIXEL_ID_OLD}');
twq('config','${X_PIXEL_ID_RON6X}');
twq('event','tw-rmwk8-rna0i',{});`;
// The last line is the "Visitante do site" event (pixel rmwk8): one per page load, feeds the remarketing audience.

const HEAD_TAG = `<!-- X conversion tracking base code --><script>${X_PIXEL_SCRIPT}</script><!-- End X conversion tracking base code -->`;

const CONFIG_CALL = /twq\(\s*['"]config['"]\s*,\s*['"][^'"]*['"]\s*\)\s*;?/;
const RON6X_CONFIG_CALL = new RegExp(`twq\\(\\s*['"]config['"]\\s*,\\s*['"]${X_PIXEL_ID_RON6X}['"]\\s*\\)`);

// Adds the base code right before </head> once. If the page already has a twq('config', ...) call,
// existing pixel IDs are left in place and twq('config','ron6x') is appended if missing.
export function injectXPixel(html: string): string {
  if (CONFIG_CALL.test(html)) {
    if (RON6X_CONFIG_CALL.test(html)) return html;
    return html.replace(
      CONFIG_CALL,
      (match) => `${match.replace(/;?$/, ";")}\ntwq('config','${X_PIXEL_ID_RON6X}');`,
    );
  }
  const i = html.search(/<\/head>/i);
  return i === -1 ? html : html.slice(0, i) + HEAD_TAG + html.slice(i);
}
