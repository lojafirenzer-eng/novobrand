import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreChrome, addToStoreCart } from "@/components/store/StoreChrome";
import { ProductImage } from "@/components/store/ProductImage";
import { formatBRL, summarize } from "@/lib/cart";
import {
  COLECAO_PRODUCT_COUNT,
  computeColecaoResult,
  visibleQuestions,
  type ColecaoAnswers,
  type ColecaoProfile,
} from "@/lib/quiz-colecao";

export const Route = createFileRoute("/quiz-colecao")({
  head: () => ({
    meta: [
      { title: "Qual Crocá combina com você? | Quiz da Coleção — Crocá" },
      {
        name: "description",
        content:
          "Responda perguntas rápidas e descubra, entre os novos produtos Crocá — frutas com chocolate, frutas crocantes, nuts e tâmaras —, qual combina com o seu paladar.",
      },
      { property: "og:title", content: "Qual Crocá combina com você?" },
      { property: "og:image", content: "/croca/produtos/fruit-selection-mesa.webp" },
    ],
  }),
  component: QuizColecaoPage,
});

type Phase = "intro" | "perguntas" | "analise" | "resultado";

function pricesFor(kitId: string) {
  const pix = summarize([{ id: kitId, qty: 1 }], { coupon: "PRIMEIRA15" });
  const card = summarize([{ id: kitId, qty: 1 }], { coupon: null, method: "card" });
  return { pix: pix.total, old: card.subtotal };
}

function QuizColecaoPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<ColecaoAnswers>({});
  const [idx, setIdx] = useState(0);
  const [added, setAdded] = useState<string | null>(null);

  const questions = useMemo(() => visibleQuestions(answers), [answers]);
  const question = questions[idx];
  const result = useMemo(() => (phase === "resultado" ? computeColecaoResult(answers) : null), [phase, answers]);

  useEffect(() => {
    if (phase !== "analise") return;
    const t = setTimeout(() => setPhase("resultado"), 1400);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [phase, idx]);

  const choose = (value: string) => {
    if (!question) return;
    const next = { ...answers, [question.id]: value } as ColecaoAnswers;
    if (question.id === "base" && value === "natural") delete next.chocolate;
    setAnswers(next);
    const nextQuestions = visibleQuestions(next);
    const pos = nextQuestions.findIndex((q) => q.id === question.id);
    if (pos + 1 < nextQuestions.length) {
      setTimeout(() => setIdx(pos + 1), 180);
    } else {
      setTimeout(() => setPhase("analise"), 180);
    }
  };

  const back = () => {
    if (phase === "resultado") {
      setPhase("perguntas");
      setIdx(questions.length - 1);
    } else if (idx > 0) setIdx(idx - 1);
    else setPhase("intro");
  };

  const restart = () => {
    setAnswers({});
    setIdx(0);
    setPhase("perguntas");
  };

  const add = (p: ColecaoProfile) => {
    if (!p.kitId) return;
    addToStoreCart(p.kitId, 1);
    setAdded(p.slug);
    setTimeout(() => setAdded(null), 1800);
  };

  const progressPct =
    phase === "intro" ? 0 : phase === "perguntas" ? Math.round((idx / questions.length) * 100) : 100;

  return (
    <StoreChrome activeNav="quizz">
      <div className="bg-[#FFF8F1] text-[#2A1512]">
        {phase !== "intro" && (
          <div
            className="h-1 w-full bg-[#F3E6DE]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progresso do quiz"
          >
            <div className="h-full bg-[#C21A35] transition-all duration-300 ease-out" style={{ width: `${progressPct}%` }} />
          </div>
        )}

        {phase === "intro" && (
          <section className="mx-auto grid max-w-[1160px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="text-xs font-bold tracking-[0.12em] text-[#C21A35]">Quiz da coleção · 30 segundos</p>
              <h1
                className="mt-3 text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#3A1D18]"
                style={{ textWrap: "balance" }}
              >
                Qual{" "}
                <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">Crocá</em> combina com
                você?
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#6E5650] sm:text-lg">
                Frutas com chocolate, frutas crocantes, nuts e tâmaras. Responda algumas perguntas e a gente indica, entre
                os {COLECAO_PRODUCT_COUNT} novos produtos e o nosso Morango clássico, os que mais combinam com o seu
                paladar.
              </p>
              <button
                type="button"
                onClick={() => setPhase("perguntas")}
                className="mt-7 inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_14px_34px_rgb(194_26_53_/_0.32)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]"
              >
                Começar o quiz
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["raspberry-white", "pistachio-dark", "mango-crisps", "date-pistachio"].map((slug) => (
                <ProductImage
                  key={slug}
                  src={`/croca/produtos/${slug}-mesa.webp`}
                  alt=""
                  fallbackTitle="Crocá"
                  className="aspect-square w-full rounded-2xl object-cover"
                  loading="eager"
                />
              ))}
            </div>
          </section>
        )}

        {phase === "perguntas" && question && (
          <section className="mx-auto max-w-[860px] px-4 py-10 sm:px-6 sm:py-14" aria-live="polite">
            <div className="flex items-center justify-between text-xs font-bold text-[#6E5650]">
              <button type="button" onClick={back} className="inline-flex items-center gap-1 hover:text-[#3A1D18]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Voltar
              </button>
              <span className="tabular-nums">
                {idx + 1} de {questions.length}
              </span>
            </div>

            <div key={question.id} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="mt-6 text-xs font-bold tracking-[0.1em] text-[#C21A35]">{question.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
                {question.title}
              </h2>

              <div
                className={`mt-6 grid gap-3 ${question.options.length >= 4 ? "sm:grid-cols-2" : question.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
              >
                {question.options.map((opt) => {
                  const selected = answers[question.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => choose(opt.value)}
                      aria-pressed={selected}
                      className={`group overflow-hidden rounded-2xl border bg-white text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#C21A35] hover:shadow-[0_10px_24px_rgb(58_29_24_/_0.08)] ${selected ? "border-[#C21A35] ring-2 ring-[#C21A35]/25" : "border-[#EFDFD6]"}`}
                    >
                      {opt.image && (
                        <ProductImage src={opt.image} alt="" fallbackTitle={opt.title} className="aspect-[4/3] w-full object-cover" />
                      )}
                      <div className="p-4">
                        <p className="text-base font-extrabold text-[#3A1D18]">{opt.title}</p>
                        <p className="mt-0.5 text-sm text-[#6E5650]">{opt.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {phase === "analise" && (
          <section className="mx-auto flex min-h-[50vh] max-w-[680px] flex-col items-center justify-center px-4 py-16 text-center">
            <div className="size-12 animate-spin rounded-full border-4 border-[#F3E6DE] border-t-[#C21A35]" aria-hidden="true" />
            <p className="mt-5 text-lg font-bold text-[#3A1D18]">Combinando suas respostas com a coleção…</p>
          </section>
        )}

        {phase === "resultado" && result && (
          <section className="mx-auto max-w-[1060px] px-4 py-10 sm:px-6 sm:py-14 animate-in fade-in duration-300">
            <p className="text-xs font-bold tracking-[0.1em] text-[#C21A35]">Seu resultado</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl">
              O seu Crocá é o <span className="text-[#C21A35]">{result.primary.name.replace("Crocá ", "")}</span>
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#6E5650] tabular-nums">
              {result.matchPct}% de combinação com as suas respostas
            </p>

            <ResultCard profile={result.primary} featured onAdd={add} added={added === result.primary.slug} />

            <h3 className="mt-10 text-lg font-extrabold text-[#3A1D18]">Também combinam com você</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {result.complementary.map((p) => (
                <ResultCard key={p.slug} profile={p} onAdd={add} added={added === p.slug} />
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={restart}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#EFDFD6] bg-white px-6 text-sm font-bold text-[#3A1D18] hover:border-[#C21A35]"
              >
                Refazer o quiz
              </button>
              <Link to="/produtos" className="text-sm font-bold text-[#C21A35] underline-offset-4 hover:underline">
                Ver todos os produtos
              </Link>
            </div>
          </section>
        )}
      </div>
    </StoreChrome>
  );
}

function ResultCard({
  profile,
  featured = false,
  onAdd,
  added,
}: {
  profile: ColecaoProfile;
  featured?: boolean;
  onAdd: (p: ColecaoProfile) => void;
  added: boolean;
}) {
  const price = profile.kitId ? pricesFor(profile.kitId) : null;
  return (
    <article
      className={`overflow-hidden rounded-3xl border border-[#EFDFD6] bg-white ${featured ? "mt-6 grid sm:grid-cols-[0.9fr_1.1fr]" : ""}`}
    >
      <ProductImage
        src={profile.image}
        alt={profile.name}
        fallbackTitle={profile.name}
        className={`w-full object-cover ${featured ? "aspect-square sm:h-full" : "aspect-[4/3]"}`}
      />
      <div className={featured ? "p-6 sm:p-8" : "p-5"}>
        <p className={`font-extrabold text-[#3A1D18] ${featured ? "text-2xl" : "text-lg"}`}>{profile.name}</p>
        <p className="mt-1 text-sm text-[#6E5650]">{profile.why}</p>

        {price && (
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 tabular-nums">
            <span className={`font-extrabold text-[#C21A35] ${featured ? "text-3xl" : "text-xl"}`}>{formatBRL(price.pix)}</span>
            <span className="text-sm font-bold text-[#3A1D18]">no Pix</span>
            <span className="text-sm text-[#7D6660] line-through">{formatBRL(price.old)}</span>
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          {profile.kitId ? (
            <button
              type="button"
              onClick={() => onAdd(profile)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#A1152B]"
            >
              {added ? "Adicionado ✓" : "Adicionar ao carrinho"}
            </button>
          ) : (
            <a
              href={profile.href}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#A1152B]"
            >
              Escolher meu sabor de Morango
            </a>
          )}
          {profile.kitId && (
            <a
              href={profile.href}
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#EFDFD6] px-6 text-sm font-bold text-[#3A1D18] hover:border-[#C21A35]"
            >
              Ver detalhes
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
