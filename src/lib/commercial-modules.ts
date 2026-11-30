// Injects the isolated commercial modules (kits, combos, progressive offers,
// recommendations, and cart add-on offers) without modifying any original HTML page.

const COMMERCIAL_TAGS =
  '<link rel="stylesheet" href="/croca/commercial/commercial.css"><script type="module" src="/croca/commercial/index.js"></script><link rel="stylesheet" href="/croca/recovery/recovery.css"><script type="module" src="/croca/recovery/recovery-engine.js"></script>';

export function injectCommercialModules(html: string): string {
  if (html.includes("/croca/commercial/index.js")) return html;
  const i = html.lastIndexOf("</body>");
  return i === -1 ? html + COMMERCIAL_TAGS : html.slice(0, i) + COMMERCIAL_TAGS + html.slice(i);
}
