import { describe, expect, it } from "vitest";
import { X_PIXEL_SCRIPT, injectXPixel } from "../lib/x-pixel";

describe("X pixel base code", () => {
  it("loads uwt.js once and configures rmwk8, rj2co, and ron6x", () => {
    expect(X_PIXEL_SCRIPT.match(/static\.ads-twitter\.com\/uwt\.js/g)).toHaveLength(1);
    expect(X_PIXEL_SCRIPT.match(/twq\('config','rmwk8'\)/g)).toHaveLength(1);
    expect(X_PIXEL_SCRIPT.match(/twq\('config','rj2co'\)/g)).toHaveLength(1);
    expect(X_PIXEL_SCRIPT.match(/twq\('config','ron6x'\)/g)).toHaveLength(1);
    expect(X_PIXEL_SCRIPT).toContain("twq('event','tw-rmwk8-rna0i',{})");
  });

  it("injects the base code before </head> once when missing", () => {
    const html = "<html><head><title>Test</title></head><body></body></html>";
    const out = injectXPixel(html);
    expect(out.match(/static\.ads-twitter\.com\/uwt\.js/g)).toHaveLength(1);
    expect(out.indexOf("twq('config','ron6x')")).toBeLessThan(out.indexOf("</head>"));
    expect(injectXPixel(out)).toBe(out);
  });

  it("preserves existing twq('config', ...) calls and appends ron6x without duplicating uwt.js", () => {
    const existing =
      "<html><head><script src='https://static.ads-twitter.com/uwt.js'></script><script>twq('config','rmwk8');</script></head></html>";
    const out = injectXPixel(existing);
    expect(out.match(/static\.ads-twitter\.com\/uwt\.js/g)).toHaveLength(1);
    expect(out).toContain("twq('config','rmwk8');");
    expect(out).toContain("twq('config','ron6x');");
    expect(injectXPixel(out)).toBe(out);
  });
});
