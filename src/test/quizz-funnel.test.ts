import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  FLAVOR_PROFILES,
  HERO_MEDIA_SLIDES,
  HOME_COMPARISON_ROWS,
  HOME_FAQS,
  HOME_OCCASIONS,
  HOME_PROCESS_STEPS,
  HOME_SENSATIONS,
  computeQuizRecommendation,
  type ChocolatePreference,
  type OccasionChoice,
  type SugarPreference,
} from "@/lib/quizz";
import { FREE_SHIPPING_MIN, KITS, addItem, findKit, summarize, type CartItem } from "@/lib/cart";

function stripQuery(urlPath: string): string {
  return urlPath.split("?")[0]!.replace(/^\//, "");
}

describe("Crocá /quizz consultative funnel", () => {
  it("reuses all 7 official strawberry flavors and references only existing video/photo assets on disk", () => {
    expect(FLAVOR_PROFILES).toHaveLength(7);
    expect(FLAVOR_PROFILES.map((f) => f.kitId)).toEqual(KITS.map((k) => k.id));

    const publicDir = path.resolve(process.cwd(), "public");

    for (const flavor of FLAVOR_PROFILES) {
      expect(findKit(flavor.kitId)).not.toBeNull();
      expect(fs.existsSync(path.join(publicDir, stripQuery(flavor.image)))).toBe(true);
    }

    for (const slide of HERO_MEDIA_SLIDES) {
      expect(fs.existsSync(path.join(publicDir, stripQuery(slide.src)))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, stripQuery(slide.thumb)))).toBe(true);
      if (slide.type === "video") {
        expect(fs.existsSync(path.join(publicDir, stripQuery(slide.poster)))).toBe(true);
      }
    }

    for (const card of HOME_SENSATIONS) {
      expect(fs.existsSync(path.join(publicDir, stripQuery(card.image)))).toBe(true);
    }

    expect(HOME_PROCESS_STEPS).toHaveLength(4);
    for (const step of HOME_PROCESS_STEPS) {
      expect(fs.existsSync(path.join(publicDir, stripQuery(step.videoSrc)))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, stripQuery(step.poster)))).toBe(true);
    }

    expect(HOME_COMPARISON_ROWS).toHaveLength(5);
    expect(HOME_OCCASIONS).toHaveLength(4);
    expect(HOME_FAQS.length).toBeGreaterThanOrEqual(7);
  });

  it("recommends matching flavors across chocolate, occasion, and zero/vegan preferences with valid 3-pack free-shipping math", () => {
    const chocolates: ChocolatePreference[] = ["leite", "branco", "intenso", "novidades"];
    const occasions: OccasionChoice[] = ["para-mim", "presentear", "compartilhar"];
    const sugars: SugarPreference[] = ["tradicional", "zero", "misto"];

    for (const chocolate of chocolates) {
      for (const occasion of occasions) {
        for (const sugar of sugars) {
          const rec = computeQuizRecommendation({ chocolate, occasion, sugar });
          expect(findKit(rec.primary.kitId)).not.toBeNull();
          expect(rec.mix).toHaveLength(3);

          if (sugar === "zero") {
            expect(rec.primary.isZeroVegan).toBe(true);
          }

          let mixItems: CartItem[] = [];
          for (const flavor of rec.mix) {
            mixItems = addItem(mixItems, flavor.kitId, 1);
          }
          const summary = summarize(mixItems, { coupon: "PRIMEIRA15" });
          expect(summary.count).toBe(3);
          expect(summary.subtotal).toBeGreaterThanOrEqual(FREE_SHIPPING_MIN);
          expect(summary.freeShipping).toBe(true);
          expect(summary.total).toBe(91.52);
        }
      }
    }

    // Specific expected matches
    expect(
      computeQuizRecommendation({ chocolate: "leite", occasion: "para-mim", sugar: "tradicional" }).primary.kitId,
    ).toBe("croca-leite");
    expect(
      computeQuizRecommendation({ chocolate: "intenso", occasion: "para-mim", sugar: "tradicional" }).primary.kitId,
    ).toBe("croca-70");
    expect(
      computeQuizRecommendation({ chocolate: "novidades", occasion: "presentear", sugar: "tradicional" }).primary.kitId,
    ).toBe("croca-rubi");
    expect(
      computeQuizRecommendation({ chocolate: "novidades", occasion: "compartilhar", sugar: "tradicional" }).primary.kitId,
    ).toBe("croca-limao");
    expect(
      computeQuizRecommendation({ chocolate: "branco", occasion: "para-mim", sugar: "zero" }).primary.kitId,
    ).toBe("croca-zero-branco");
    expect(
      computeQuizRecommendation({ chocolate: "intenso", occasion: "para-mim", sugar: "zero" }).primary.kitId,
    ).toBe("croca-zero-preto");
  });
});
