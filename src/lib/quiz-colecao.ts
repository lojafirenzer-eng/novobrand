// Motor do quiz da coleção Crocá (/quiz-colecao).
// Recomenda entre os 10 novos produtos do catálogo (src/lib/catalog.ts) e a linha clássica de Morango.
// Os atributos de cada perfil vêm SOMENTE do que o catálogo afirma (descrição, destaques e subtítulo).
// Quando o catálogo não informa um atributo (ex.: tipo de chocolate da Banana Bites), ele fica neutro.

import { NEW_PRODUCTS, STRAWBERRY_CLASSIC, findCatalogProductBySlug, type CatalogProductRecord } from "@/lib/catalog";

export type Base = "chocolate" | "natural" | "os-dois";
export type ChocolateChoice = "branco" | "leite" | "amargo" | "tanto-faz";
export type Familia = "vermelhas" | "tropicais" | "nuts" | "variedade";
export type Textura = "crocante" | "macio";
export type Docura = "doce" | "intenso";
export type Novidade = "novo" | "classico";

export type ColecaoAnswers = {
  base?: Base;
  chocolate?: ChocolateChoice;
  familia?: Familia;
  textura?: Textura;
  docura?: Docura;
  novidade?: Novidade;
};

export type ProfileChocolate = "branco" | "leite" | "amargo" | "variado" | "nao-informado" | "nenhum";

export type ColecaoProfile = {
  slug: string;
  kind: "novo" | "classico";
  name: string;
  tagline: string;
  image: string;
  href: string;
  kitId: string | null; // null = linha clássica (7 sabores), escolhida no /quizz
  chocolate: ProfileChocolate;
  familias: Familia[];
  textura: Textura[];
  docura: Docura | null;
  novidade: Novidade | null;
  why: string; // frase baseada no catálogo
};

const P = (slug: string): CatalogProductRecord => {
  const p = findCatalogProductBySlug(slug);
  if (!p) throw new Error(`Produto ausente no catálogo: ${slug}`);
  return p;
};

const novo = (
  slug: string,
  traits: Pick<ColecaoProfile, "chocolate" | "familias" | "textura" | "docura" | "novidade" | "why">,
): ColecaoProfile => {
  const p = P(slug);
  return {
    slug,
    kind: "novo",
    name: p.name,
    tagline: p.shortDescription,
    image: p.mainImage,
    href: `/produto/${slug}`,
    kitId: p.id,
    ...traits,
  };
};

export const COLECAO_PROFILES: ColecaoProfile[] = [
  novo("raspberry-white", {
    chocolate: "branco",
    familias: ["vermelhas"],
    textura: ["crocante"],
    docura: "doce",
    novidade: null,
    why: "Framboesa crocante com a doçura e a cremosidade do chocolate branco.",
  }),
  novo("grape-noir", {
    chocolate: "amargo",
    familias: ["vermelhas"],
    textura: [],
    docura: "intenso",
    novidade: "novo",
    why: "Uva com chocolate amargo: sabor frutado com a intensidade do cacau.",
  }),
  novo("banana-bites", {
    chocolate: "nao-informado",
    familias: ["tropicais"],
    textura: [],
    docura: null,
    novidade: "classico",
    why: "A combinação clássica de banana e chocolate, em bites práticos para compartilhar.",
  }),
  novo("almond-crunch", {
    chocolate: "nao-informado",
    familias: ["nuts"],
    textura: ["crocante"],
    docura: null,
    novidade: "classico",
    why: "Amêndoas cobertas de chocolate, com crocância marcante — ótimo com café.",
  }),
  novo("pistachio-dark", {
    chocolate: "amargo",
    familias: ["nuts"],
    textura: [],
    docura: "intenso",
    novidade: "novo",
    why: "Pistache com chocolate amargo, para quem gosta de combinações intensas.",
  }),
  novo("fruit-mix", {
    chocolate: "nenhum",
    familias: ["variedade"],
    textura: ["crocante"],
    docura: null,
    novidade: "novo",
    why: "Várias frutas liofilizadas numa só embalagem, com textura leve e crocante.",
  }),
  novo("mango-crisps", {
    chocolate: "nenhum",
    familias: ["tropicais"],
    textura: ["crocante"],
    docura: null,
    novidade: "novo",
    why: "Fatias de manga liofilizada: sabor tropical numa textura leve e crocante.",
  }),
  novo("date-pistachio", {
    chocolate: "nenhum",
    familias: ["nuts"],
    textura: ["macio"],
    docura: "doce",
    novidade: "novo",
    why: "A maciez e a doçura da tâmara com o sabor marcante do pistache.",
  }),
  novo("fruit-selection", {
    chocolate: "variado",
    familias: ["variedade"],
    textura: [],
    docura: null,
    novidade: null,
    why: "Uma seleção de frutas secas com chocolate, para descobrir vários sabores.",
  }),
  novo("yogurt-cubes", {
    chocolate: "nenhum",
    familias: [],
    textura: ["crocante", "macio"],
    docura: null,
    novidade: "novo",
    why: "Cubos de iogurte liofilizados: crocantes e se dissolvem delicadamente na boca.",
  }),
  {
    slug: "morango-classico",
    kind: "classico",
    name: "Crocá Morango",
    tagline: STRAWBERRY_CLASSIC.shortDescription,
    image: STRAWBERRY_CLASSIC.image,
    href: "/quizz",
    kitId: null,
    chocolate: "variado",
    familias: ["vermelhas"],
    textura: ["crocante"],
    docura: null,
    novidade: "classico",
    why: "O original: morango inteiro e crocante coberto de chocolate, em 7 sabores.",
  },
];

type Option<V extends string> = { value: V; title: string; subtitle: string; image?: string };
export type ColecaoQuestion = {
  [K in keyof Required<ColecaoAnswers>]: {
    id: K;
    eyebrow: string;
    title: string;
    options: Option<NonNullable<ColecaoAnswers[K]>>[];
  };
}[keyof ColecaoAnswers];

export const COLECAO_QUESTIONS: ColecaoQuestion[] = [
  {
    id: "base",
    eyebrow: "Para começar",
    title: "Você prefere chocolate ou fruta ao natural?",
    options: [
      { value: "chocolate", title: "Com chocolate", subtitle: "Cobertura é tudo pra mim.", image: "/croca/produtos/raspberry-white-detalhe.webp" },
      { value: "natural", title: "Fruta ao natural", subtitle: "Só a fruta crocante, sem cobertura.", image: "/croca/produtos/mango-crisps-detalhe.webp" },
      { value: "os-dois", title: "Gosto dos dois", subtitle: "Depende do dia.", image: "/croca/produtos/fruit-selection-detalhe.webp" },
    ],
  },
  {
    id: "chocolate",
    eyebrow: "Chocolate",
    title: "Qual chocolate combina mais com você?",
    options: [
      { value: "branco", title: "Branco", subtitle: "Doce e aveludado." },
      { value: "leite", title: "Ao leite", subtitle: "O clássico equilibrado." },
      { value: "amargo", title: "Amargo", subtitle: "Intenso e menos doce." },
      { value: "tanto-faz", title: "Tanto faz", subtitle: "Gosto de todos." },
    ],
  },
  {
    id: "familia",
    eyebrow: "Sabor",
    title: "Qual família de sabor te atrai mais?",
    options: [
      { value: "vermelhas", title: "Frutas vermelhas e escuras", subtitle: "Framboesa, uva, morango.", image: "/croca/produtos/grape-noir-detalhe.webp" },
      { value: "tropicais", title: "Tropicais", subtitle: "Manga, banana.", image: "/croca/produtos/banana-bites-detalhe.webp" },
      { value: "nuts", title: "Castanhas e tâmaras", subtitle: "Amêndoa, pistache, tâmara.", image: "/croca/produtos/pistachio-dark-detalhe.webp" },
      { value: "variedade", title: "Quero variedade", subtitle: "Um pouco de tudo.", image: "/croca/produtos/fruit-mix-detalhe.webp" },
    ],
  },
  {
    id: "textura",
    eyebrow: "Textura",
    title: "Crocante ou macio?",
    options: [
      { value: "crocante", title: "Crocante", subtitle: "Quero ouvir o estalo." },
      { value: "macio", title: "Macio", subtitle: "Que derrete ou desmancha." },
    ],
  },
  {
    id: "docura",
    eyebrow: "Doçura",
    title: "Você curte sabores mais doces ou mais intensos?",
    options: [
      { value: "doce", title: "Mais doce", subtitle: "Sobremesa de verdade." },
      { value: "intenso", title: "Mais intenso", subtitle: "Menos doce, mais marcante." },
    ],
  },
  {
    id: "novidade",
    eyebrow: "Por último",
    title: "Quer experimentar algo novo ou prefere um clássico?",
    options: [
      { value: "novo", title: "Algo novo", subtitle: "Me surpreenda." },
      { value: "classico", title: "Um clássico", subtitle: "Combinação que eu já sei que amo." },
    ],
  },
];

export function visibleQuestions(answers: ColecaoAnswers): ColecaoQuestion[] {
  return COLECAO_QUESTIONS.filter((q) => !(q.id === "chocolate" && answers.base === "natural"));
}

type Availability = { publishStatus: string; stock: number } | null;

/** Remove produtos em rascunho ou sem estoque. `lookup` permite testar com outro estado. */
export function availableProfiles(
  lookup: (slug: string) => Availability = (slug) => findCatalogProductBySlug(slug),
): ColecaoProfile[] {
  return COLECAO_PROFILES.filter((p) => {
    if (p.kind === "classico") return true;
    const rec = lookup(p.slug);
    if (!rec) return true;
    return rec.publishStatus !== "rascunho" && rec.stock > 0;
  });
}

const W = { base: 4, chocolate: 4, familia: 4, textura: 2, docura: 2, novidade: 2 };

function scoreProfile(p: ColecaoProfile, a: ColecaoAnswers): number {
  let s = 0;
  const hasChoc = p.chocolate !== "nenhum";
  if (a.base === "chocolate") s += hasChoc ? W.base : -W.base;
  if (a.base === "natural") s += hasChoc ? -W.base * 1.5 : W.base;
  if (a.base === "os-dois") s += p.chocolate === "variado" || p.familias.includes("variedade") ? W.base : W.base / 2;

  if (a.chocolate && a.base !== "natural" && hasChoc) {
    if (a.chocolate === "tanto-faz") s += W.chocolate / 2;
    else if (p.chocolate === a.chocolate) s += W.chocolate;
    else if (p.chocolate === "variado") s += W.chocolate / 2;
    else if (p.chocolate === "nao-informado") s += W.chocolate / 4;
  }
  if (a.familia && p.familias.includes(a.familia)) s += W.familia;
  if (a.textura && p.textura.includes(a.textura)) s += W.textura;
  if (a.docura && p.docura === a.docura) s += W.docura;
  if (a.novidade && p.novidade === a.novidade) s += W.novidade;
  return s;
}

function maxScore(a: ColecaoAnswers): number {
  let m = 0;
  if (a.base) m += W.base;
  if (a.chocolate && a.base !== "natural") m += W.chocolate;
  if (a.familia) m += W.familia;
  if (a.textura) m += W.textura;
  if (a.docura) m += W.docura;
  if (a.novidade) m += W.novidade;
  return m || 1;
}

export type ColecaoResult = {
  primary: ColecaoProfile;
  complementary: ColecaoProfile[];
  matchPct: number;
};

export function computeColecaoResult(
  answers: ColecaoAnswers,
  profiles: ColecaoProfile[] = availableProfiles(),
): ColecaoResult {
  const ranked = profiles
    .map((p, i) => ({ p, i, s: scoreProfile(p, answers) }))
    .sort((x, y) => y.s - x.s || x.i - y.i);
  const top = ranked[0];
  if (!top) throw new Error("Nenhum produto disponível para recomendar");
  const matchPct = Math.max(0, Math.min(100, Math.round((top.s / maxScore(answers)) * 100)));
  return {
    primary: top.p,
    complementary: ranked.slice(1, 3).map((r) => r.p),
    matchPct,
  };
}

export const COLECAO_PRODUCT_COUNT = NEW_PRODUCTS.length;
