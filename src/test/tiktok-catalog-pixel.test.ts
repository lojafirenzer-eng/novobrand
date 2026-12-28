import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";
import { describe, expect, it, vi } from "vitest";
import { CATALOGO_AMOR, montarCatalogoAmor } from "@/lib/catalogo-amor";
import { CATALOGO_NATAL, montarCatalogoNatal } from "@/lib/catalogo-natal";
import { CATALOGO_PANETONES, montarCatalogoPanetones } from "@/lib/catalogo-panetones";
import { CATALOGO_PRESENTES, montarCatalogoX } from "@/lib/catalogo-x";
import { findKit } from "@/lib/cart";
import { servePage, type PageName } from "@/lib/static-page";
import { TIKTOK_PIXEL_ID, TIKTOK_PIXEL_SCRIPT } from "@/lib/tiktok-pixel";
// @ts-expect-error plain browser module without type declarations
import { buildOrder } from "../../public/cart/cart-core.js";

function readRepoFile(relPath: string): string {
  return readFileSync(resolve(process.cwd(), relPath), "utf8");
}

function parsePtPrice(raw: string): number {
  return Number(String(raw).replace(/\./g, "").replace(",", "."));
}

function extractInlineItems(htmlPath: string, globalVar: string): Array<{ id: string; nome: string; preco: string }> {
  const html = readRepoFile(htmlPath);
  const idx = html.indexOf(`window.${globalVar}`);
  expect(idx).toBeGreaterThan(-1);
  const start = html.indexOf("[", idx);
  const end = html.indexOf("</script>", start);
  const snippet = html.slice(start, end).trim().replace(/;$/, "");
  return vm.runInNewContext(`(${snippet})`) as Array<{ id: string; nome: string; preco: string }>;
}

function runCollectionScript(opts: {
  scriptPath: string;
  globalVar?: string;
  items?: Array<Record<string, unknown>>;
  hash?: string;
}) {
  const track = vi.fn();
  const listeners: Record<string, Array<(ev: unknown) => void>> = {};
  const winListeners: Record<string, Array<(ev: unknown) => void>> = {};
  const noopEl = {
    textContent: "",
    innerHTML: "",
    src: "",
    alt: "",
    tabIndex: 0,
    style: { opacity: "1", setProperty: () => {} },
    classList: { toggle: () => false, add: () => {}, remove: () => {} },
    setAttribute: () => {},
    getAttribute: () => "",
    querySelector: () => null,
    querySelectorAll: () => [],
    getBoundingClientRect: () => ({ top: 0, bottom: 100, height: 100 }),
    parentElement: { getBoundingClientRect: () => ({ top: 0, bottom: 100, height: 100 }) },
  };
  const doc = {
    querySelector: () => noopEl,
    querySelectorAll: () => [],
    createElement: () => ({ ...noopEl, remove: () => {} }),
    body: { appendChild: () => {} },
    addEventListener: (type: string, fn: (ev: unknown) => void) => {
      listeners[type] = listeners[type] || [];
      listeners[type].push(fn);
    },
  };
  const win: Record<string, unknown> = {
    ttq: { track },
    crypto: { randomUUID: () => "00000000-0000-4000-8000-000000000001" },
    innerHeight: 800,
    innerWidth: 1200,
    matchMedia: () => ({ matches: true }),
    location: { hash: opts.hash || "" },
    history: { replaceState: () => {} },
    requestAnimationFrame: () => 0,
    setTimeout: () => 0,
    addEventListener: (type: string, fn: (ev: unknown) => void) => {
      winListeners[type] = winListeners[type] || [];
      winListeners[type].push(fn);
    },
  };
  if (opts.globalVar && opts.items) {
    win[opts.globalVar] = opts.items;
  }
  const sandbox = {
    window: win,
    document: doc,
    location: win["location"],
    history: win["history"],
    requestAnimationFrame: win["requestAnimationFrame"],
    setTimeout: win["setTimeout"],
    Image: function () {},
    Number,
    String,
    Math,
    Date,
    Array,
  };
  vm.runInNewContext(readRepoFile(opts.scriptPath), sandbox);
  return { track, listeners, winListeners, win };
}

describe("TikTok Pixel e eventos dos feeds de catálogo programados", () => {
  it("injeta o código oficial do Pixel DCDKDBBC77U4MQDEJPF0 no <head> de todas as páginas de catálogo e no root React", async () => {
    expect(TIKTOK_PIXEL_ID).toBe("DCDKDBBC77U4MQDEJPF0");
    expect(TIKTOK_PIXEL_SCRIPT).toContain("https://analytics.tiktok.com/i18n/pixel/events.js");
    expect(TIKTOK_PIXEL_SCRIPT).toContain("ttq.load('DCDKDBBC77U4MQDEJPF0')");
    expect(TIKTOK_PIXEL_SCRIPT).toContain("ttq.page()");

    const rootSource = readRepoFile("src/routes/__root.tsx");
    expect(rootSource).toContain("TIKTOK_PIXEL_SCRIPT");

    const pagesToCheck: PageName[] = ["index", "colecao-presentes", "presentes", "natal", "amor", "panetones"];
    for (const pageName of pagesToCheck) {
      const res = await servePage(pageName);
      expect(res.status).toBe(200);
      const html = await res.text();
      const headClose = html.search(/<\/head>/i);
      const pixelPos = html.indexOf("ttq.load('DCDKDBBC77U4MQDEJPF0')");
      expect(pixelPos).toBeGreaterThan(-1);
      expect(pixelPos).toBeLessThan(headClose);
    }
  });

  it("alinha 100% dos IDs e preços entre os 4 feeds CSV, cart-core (buildOrder) e as páginas de destino", () => {
    const suites = [
      {
        name: "catalogo-x",
        csv: montarCatalogoX(),
        items: CATALOGO_PRESENTES,
        htmlPath: "src/site/colecao-presentes.html",
        globalVar: "__CP_CAIXAS",
      },
      {
        name: "catalogo-natal",
        csv: montarCatalogoNatal(),
        items: CATALOGO_NATAL,
        htmlPath: "src/site/natal.html",
        globalVar: "__NATAL_ITEMS",
      },
      {
        name: "catalogo-amor",
        csv: montarCatalogoAmor(),
        items: CATALOGO_AMOR,
        htmlPath: "src/site/amor.html",
        globalVar: "__AMOR_ITEMS",
      },
      {
        name: "catalogo-panetones",
        csv: montarCatalogoPanetones(),
        items: CATALOGO_PANETONES,
        htmlPath: "src/site/panetones.html",
        globalVar: "__PANETONE_ITEMS",
      },
    ];

    for (const suite of suites) {
      const pageItems = extractInlineItems(suite.htmlPath, suite.globalVar);
      const csvLines = suite.csv.trim().split("\n");
      expect(csvLines.length).toBe(1 + suite.items.length);

      for (const feedItem of suite.items) {
        const kit = findKit(feedItem.id);
        expect(kit, `${suite.name}: kit faltando para ${feedItem.id}`).toBeTruthy();

        const order = buildOrder([{ id: feedItem.id, qty: 1 }], { method: "pix" }, "https://www.croca.shop");
        expect(order.products[0]?.code).toBe(feedItem.id);
        expect(order.products[0]?.unit_price).toBe(Math.round(kit!.price * 100));

        const csvRow = csvLines.find((line) => line.startsWith(`${feedItem.id},`));
        expect(csvRow, `${suite.name}: linha CSV faltando para ${feedItem.id}`).toBeTruthy();
        expect(csvRow).toContain(`,${Number(kit!.price).toFixed(2)} BRL,`);

        const pageItem = pageItems.find((p) => p.id === feedItem.id);
        expect(pageItem, `${suite.name}: item inline faltando para ${feedItem.id}`).toBeTruthy();
        expect(parsePtPrice(pageItem!.preco)).toBe(kit!.price);
      }
    }
  });

  it("dispara ViewContent com o content_id do deep-link #hash em cada página de coleção do catálogo", () => {
    const casos = [
      {
        scriptPath: "public/croca/presentes/colecao.js",
        htmlPath: "src/site/colecao-presentes.html",
        globalVar: "__CP_CAIXAS",
        hash: "#bau-dourado",
        expectedId: "presente-bau-dourado",
        expectedPrice: 87.93,
      },
      {
        scriptPath: "public/croca/natal/natal.js",
        htmlPath: "src/site/natal.html",
        globalVar: "__NATAL_ITEMS",
        hash: "#cesta-luz",
        expectedId: "natal-cesta-luz",
        expectedPrice: 74.9,
      },
      {
        scriptPath: "public/croca/amor/amor.js",
        htmlPath: "src/site/amor.html",
        globalVar: "__AMOR_ITEMS",
        hash: "#brinde-chandon",
        expectedId: "amor-brinde-chandon",
        expectedPrice: 89.9,
      },
      {
        scriptPath: "public/croca/panetones/panetones.js",
        htmlPath: "src/site/panetones.html",
        globalVar: "__PANETONE_ITEMS",
        hash: "#lata-pistache",
        expectedId: "panetone-lata-pistache",
        expectedPrice: 74.9,
      },
    ];

    for (const c of casos) {
      const items = extractInlineItems(c.htmlPath, c.globalVar);
      const { track } = runCollectionScript({
        scriptPath: c.scriptPath,
        globalVar: c.globalVar,
        items,
        hash: c.hash,
      });

      const vcCalls = track.mock.calls.filter((call) => call[0] === "ViewContent");
      expect(vcCalls, `${c.scriptPath} deve disparar ViewContent exatamente 1x no load`).toHaveLength(1);
      expect(vcCalls[0]?.[1]).toEqual({
        contents: [
          expect.objectContaining({
            content_id: c.expectedId,
            content_type: "product",
            quantity: 1,
            price: c.expectedPrice,
          }),
        ],
        value: c.expectedPrice,
        currency: "BRL",
      });
      expect(vcCalls[0]?.[2]?.event_id).toMatch(/^viewcontent-/);
    }
  });

  it("dispara ViewContent em /presentes sem duplicar em /colecao-presentes", () => {
    const onPresentes = runCollectionScript({ scriptPath: "public/croca/presentes/presentes.js" });
    const vcPresentes = onPresentes.track.mock.calls.filter((call) => call[0] === "ViewContent");
    expect(vcPresentes).toHaveLength(1);
    expect(vcPresentes[0]?.[1]?.contents?.[0]?.content_id).toBe("presente-carta-secreta");
    expect(vcPresentes[0]?.[1]?.value).toBe(70.34);

    const onColecao = runCollectionScript({
      scriptPath: "public/croca/presentes/presentes.js",
      globalVar: "__CP_CAIXAS",
      items: [{ id: "presente-carta-secreta", nome: "Carta Secreta Crocá", preco: "70,34" }],
    });
    const vcColecao = onColecao.track.mock.calls.filter((call) => call[0] === "ViewContent");
    expect(vcColecao).toHaveLength(0);
  });

  it("não envia content_id fictício exit-offer em ViewContent no exit-offer.js", () => {
    const exitJs = readRepoFile("public/croca/exit/exit-offer.js");
    expect(exitJs).not.toContain('track("ViewContent"');
    expect(exitJs).toContain('track("AddToCart", { contents: contents');
  });
});
