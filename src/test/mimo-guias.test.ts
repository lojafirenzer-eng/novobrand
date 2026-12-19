import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { MIMO_GUIAS, mimoParaRespostas } from "@/lib/quizz";
// @ts-expect-error plain browser module without type declarations
import { findKit, isSellableKit } from "../../public/cart/cart-core.js";

describe("guias /mimo ligados ao quiz", () => {
  it("escolhe o guia pela ocasião e pela preferência de açúcar", () => {
    expect(mimoParaRespostas("presentear", "tradicional").principal).toBe("presente");
    expect(mimoParaRespostas("compartilhar", "misto").principal).toBe("anfitria");
    expect(mimoParaRespostas("para-mim", "tradicional").principal).toBe("ritual-16h");
    expect(mimoParaRespostas("presentear", "zero").principal).toBe("sem-culpa");
    const r = mimoParaRespostas("presentear", "tradicional");
    expect(r.outros).toContain("encontro");
    expect(r.outros).not.toContain(r.principal);
    expect(Object.keys(MIMO_GUIAS)).toHaveLength(5);
  });

  it("toda página /mimo só oferece kits que existem no carrinho", () => {
    const arquivos = readdirSync("src/site").filter((f) => f.startsWith("mimo-"));
    expect(arquivos).toHaveLength(5);
    for (const f of arquivos) {
      const html = readFileSync(`src/site/${f}`, "utf8");
      const ids = [...html.matchAll(/data-(?:add-)?kit="([^"]+)"/g)].map((m) => m[1]);
      const produto = html.match(/data-produto="([^"]+)"/);
      expect(produto, `${f}: bloco de compra`).not.toBeNull();
      const cfg = JSON.parse(produto![1]!.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
      for (const v of cfg.variantes) {
        ids.push(v.kit);
        const kit = findKit(v.kit);
        expect(v.preco, `${f}: preço de ${v.kit}`).toBe(kit.price);
        expect(v.de, `${f}: preço cheio de ${v.kit}`).toBe(kit.oldPrice);
      }
      expect(ids.length, f).toBeGreaterThan(0);
      for (const id of ids) expect(isSellableKit(findKit(id)), `${f}: ${id}`).toBe(true);
      expect(html, f).not.toMatch(/Trio Mais Pedido|Coleção Completa|Trio Carinho|1,25 kg/);
    }
  });
});
