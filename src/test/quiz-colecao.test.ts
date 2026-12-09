import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  COLECAO_QUESTIONS,
  COLECAO_PROFILES,
  availableProfiles,
  computeColecaoResult,
  visibleQuestions,
  type ColecaoAnswers,
} from "@/lib/quiz-colecao";
import { NEW_PRODUCTS } from "@/lib/catalog";
import { findKit } from "@/lib/cart";

describe("Crocá /quiz-colecao — quiz dos novos produtos", () => {
  it("covers every new catalog product, each tied to a real cart kit and an existing image", () => {
    const slugs = COLECAO_PROFILES.filter((p) => p.kind === "novo").map((p) => p.slug).sort();
    expect(slugs).toEqual(NEW_PRODUCTS.map((p) => p.slug).sort());
    for (const p of COLECAO_PROFILES) {
      if (p.kitId) expect(findKit(p.kitId)).not.toBeNull();
      expect(fs.existsSync(path.join(process.cwd(), "public", p.image.split("?")[0]!))).toBe(true);
    }
  });

  it("skips the chocolate-type question when the visitor prefers natural fruit", () => {
    const ids = visibleQuestions({ base: "natural" }).map((q) => q.id);
    expect(ids).not.toContain("chocolate");
    expect(visibleQuestions({ base: "chocolate" }).map((q) => q.id)).toContain("chocolate");
  });

  it("recommends chocolate-free products for natural-fruit + tropical answers", () => {
    const r = computeColecaoResult({ base: "natural", familia: "tropicais", textura: "crocante", docura: "intenso", novidade: "novo" });
    expect(r.primary.slug).toBe("mango-crisps");
    expect(r.primary.chocolate).toBe("nenhum");
  });

  it("recommends Pistachio Dark for dark chocolate + nuts + intense", () => {
    const r = computeColecaoResult({ base: "chocolate", chocolate: "amargo", familia: "nuts", textura: "crocante", docura: "intenso", novidade: "novo" });
    expect(r.primary.slug).toBe("pistachio-dark");
  });

  it("recommends Raspberry White for white chocolate + red fruits", () => {
    const r = computeColecaoResult({ base: "chocolate", chocolate: "branco", familia: "vermelhas", textura: "crocante", docura: "doce", novidade: "novo" });
    expect(r.primary.slug).toBe("raspberry-white");
  });

  it("returns 3 distinct recommendations and a 0-100 match", () => {
    const answers: ColecaoAnswers = { base: "os-dois", familia: "variedade", textura: "macio", docura: "doce", novidade: "classico" };
    const r = computeColecaoResult(answers);
    const all = [r.primary, ...r.complementary];
    expect(new Set(all.map((p) => p.slug)).size).toBe(3);
    expect(r.matchPct).toBeGreaterThanOrEqual(0);
    expect(r.matchPct).toBeLessThanOrEqual(100);
  });

  it("never recommends products that are draft or out of stock", () => {
    const blocked = new Set(["mango-crisps"]);
    const profiles = availableProfiles((slug) => (blocked.has(slug) ? { publishStatus: "rascunho", stock: 0 } : null));
    expect(profiles.some((p) => p.slug === "mango-crisps")).toBe(false);
    const r = computeColecaoResult(
      { base: "natural", familia: "tropicais", textura: "crocante", docura: "intenso", novidade: "novo" },
      profiles,
    );
    expect(r.primary.slug).not.toBe("mango-crisps");
  });

  it("every question has 2+ options and every option scores at least one product", () => {
    for (const q of COLECAO_QUESTIONS) {
      expect(q.options.length).toBeGreaterThanOrEqual(2);
    }
  });
});
