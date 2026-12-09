import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { StoreChrome, ensureStoreCartAssets, openStoreCart } from "@/components/store/StoreChrome";
import { ProductImage } from "@/components/store/ProductImage";
import { getRelatedProducts, type CatalogProductRecord } from "@/lib/catalog";
import { getProdutoQuizMedia, processSteps, type ProdutoQuizMedia } from "@/lib/produto-quizz-media";
import {
  FREQUENCIA_OPTIONS,
  PARA_QUEM_OPTIONS,
  computeProdutoRecommendation,
  getQuizProduct,
  kitChoices,
  type Frequencia,
  type ParaQuem,
  type ProdutoQuizAnswers,
} from "@/lib/produto-quizz";
import {
  DISPATCH_ORIGIN,
  FREE_SHIPPING_MIN,
  MAX_INSTALLMENTS,
  SHIPPING_METHODS,
  addItem,
  findKit,
  formatBRL,
  isValidCep,
  loadCart,
  saveCart,
  setQty,
  summarize,
  type CartItem,
  type ShippingMethodId,
} from "@/lib/cart";

export const Route = createFileRoute("/quizz_/$slug")({
  loader: ({ params }) => {
    const product = getQuizProduct(params.slug);
    if (!product) throw notFound();
    return { slug: product.slug };
  },
  head: ({ loaderData }) => {
    const product = loaderData ? getQuizProduct(loaderData.slug) : null;
    if (!product) return { meta: [{ title: "Crocá" }] };
    const short = product.name.replace(/^Crocá\s+/, "");
    return {
      meta: [
        { title: `Descubra seu ${short} | Diagnóstico Crocá` },
        { name: "description", content: `${product.shortDescription} Responda 3 perguntas e monte o seu pedido ideal de ${product.name}.` },
        { property: "og:title", content: `Descubra seu ${short} | Crocá` },
        { property: "og:image", content: product.mainImage },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProdutoQuizPage,
});

type FunnelStage = "entrada" | "diagnostico" | "recomendacao" | "finalizacao";

function formatCepMask(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
}

const ARROW = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);

function ProdutoQuizPage() {
  const { slug } = Route.useLoaderData();
  const product = getQuizProduct(slug) as CatalogProductRecord;
  const media = getProdutoQuizMedia(slug) as ProdutoQuizMedia;
  return <ProdutoQuizFunnel key={product.slug} product={product} media={media} />;
}

function ProdutoQuizFunnel({ product, media }: { product: CatalogProductRecord; media: ProdutoQuizMedia }) {
  const navigate = useNavigate();
  const funnelTopRef = useRef<HTMLDivElement | null>(null);
  const short = product.name.replace(/^Crocá\s+/, "");
  const choices = useMemo(() => kitChoices(product), [product]);
  const related = useMemo(() => getRelatedProducts(product), [product]);

  const [stage, setStage] = useState<FunnelStage>("entrada");
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroMuted, setHeroMuted] = useState(true);
  const [sensationMuted, setSensationMuted] = useState(true);
  const [processIdx, setProcessIdx] = useState(0);
  const [processMuted, setProcessMuted] = useState(true);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const sensationVideoRef = useRef<HTMLVideoElement | null>(null);
  const [answers, setAnswers] = useState<ProdutoQuizAnswers>({ momento: null, paraQuem: null, frequencia: null });
  const recommendation = useMemo(() => computeProdutoRecommendation(product, answers), [product, answers]);

  const [kitIds, setKitIds] = useState<[string, string, string]>(recommendation.kitIds);
  const [editingSlot, setEditingSlot] = useState<number | null>(null);
  const [selectedItems, setSelectedItems] = useState<CartItem[]>([{ id: product.id, qty: 1 }]);
  const [cep, setCep] = useState("");
  const [cepLookup, setCepLookup] = useState<{ status: "idle" | "loading" | "ok" | "error"; city?: string; uf?: string }>({ status: "idle" });
  const [selectedShip, setSelectedShip] = useState<ShippingMethodId>("correios-gratis");
  const [bagAddedToast, setBagAddedToast] = useState(false);

  useEffect(() => {
    ensureStoreCartAssets();
    const saved = loadCart();
    if (saved.cep && isValidCep(saved.cep)) setCep(formatCepMask(saved.cep));
  }, []);

  useEffect(() => {
    const clean = cep.replace(/\D/g, "");
    if (!isValidCep(clean)) {
      setCepLookup({ status: "idle" });
      return;
    }
    let cancelled = false;
    setCepLookup({ status: "loading" });
    void fetch(`https://viacep.com.br/ws/${clean}/json/`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (!data || data.erro) return setCepLookup({ status: "error" });
        setCepLookup({ status: "ok", city: data.localidade || "", uf: data.uf || "" });
      })
      .catch(() => {
        if (!cancelled) setCepLookup({ status: "ok" });
      });
    return () => {
      cancelled = true;
    };
  }, [cep]);

  const goStage = (next: FunnelStage) => {
    setStage(next);
    requestAnimationFrame(() => funnelTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const reveal = () => {
    const rec = computeProdutoRecommendation(product, answers);
    setKitIds(rec.kitIds);
    setSelectedItems([{ id: product.id, qty: rec.qty }]);
    goStage("recomendacao");
  };

  const chooseSingle = (qty: number) => {
    setSelectedItems([{ id: product.id, qty }]);
    goStage("finalizacao");
  };

  const chooseKit = () => {
    let next: CartItem[] = [];
    for (const id of kitIds) next = addItem(next, id, 1);
    setSelectedItems(next);
    goStage("finalizacao");
  };

  const upgradeTo3 = () => {
    const count = summarize(selectedItems).count;
    let next = [...selectedItems];
    for (let i = count; i < 3; i++) next = addItem(next, kitIds[i] ?? product.id, 1);
    setSelectedItems(next);
  };

  const commit = (mode: "checkout" | "drawer") => {
    if (selectedItems.length === 0) return;
    const existing = loadCart();
    const cleanCep = cep.replace(/\D/g, "");
    const nextCart = {
      ...existing,
      items: selectedItems,
      coupon: existing.recovery ? null : "PRIMEIRA15",
      cep: isValidCep(cleanCep) ? cleanCep : existing.cep,
      pix: null,
    };
    saveCart(nextCart);
    try {
      sessionStorage.setItem("ps-checkout-shipping-v1", selectedShip);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent("croca:cart-updated", { detail: { count: summarize(nextCart.items).count } }));
    window.__crocaCart?.sync?.();
    if (mode === "checkout") void navigate({ to: "/checkout" });
    else {
      setBagAddedToast(true);
      setTimeout(() => setBagAddedToast(false), 1800);
      openStoreCart();
    }
  };

  const recItems = useMemo(() => [{ id: product.id, qty: recommendation.qty }], [product.id, recommendation.qty]);
  const recPix = useMemo(() => summarize(recItems, { coupon: "PRIMEIRA15" }), [recItems]);
  const recCard = useMemo(() => summarize(recItems, { coupon: null, method: "card" }), [recItems]);
  const kitItems = useMemo(() => {
    let items: CartItem[] = [];
    for (const id of kitIds) items = addItem(items, id, 1);
    return items;
  }, [kitIds]);
  const kitPix = useMemo(() => summarize(kitItems, { coupon: "PRIMEIRA15" }), [kitItems]);
  const kitCard = useMemo(() => summarize(kitItems, { coupon: null, method: "card" }), [kitItems]);
  const finalPix = useMemo(
    () => summarize(selectedItems, { coupon: "PRIMEIRA15", cep: isValidCep(cep) ? cep : null, shippingMethod: isValidCep(cep) ? selectedShip : null }),
    [selectedItems, cep, selectedShip],
  );
  const finalCard = useMemo(
    () => summarize(selectedItems, { coupon: null, method: "card", cep: isValidCep(cep) ? cep : null, shippingMethod: isValidCep(cep) ? selectedShip : null }),
    [selectedItems, cep, selectedShip],
  );

  const heroSlide = media.heroSlides[heroIdx] ?? media.heroSlides[0]!;
  const steps = processSteps(product, media);
  const activeStep = steps[processIdx] ?? steps[0]!;
  const toggleVideo = (ref: React.RefObject<HTMLVideoElement | null>, muted: boolean, set: (v: boolean) => void) => {
    const vid = ref.current;
    if (!vid) return;
    vid.muted = !muted;
    if (muted) {
      vid.currentTime = 0;
      void vid.play().catch(() => {});
    }
    set(!muted);
  };
  const stageNum = stage === "entrada" ? 1 : stage === "diagnostico" ? 2 : stage === "recomendacao" ? 3 : 4;
  const kitTitle = (id: string) => (findKit(id)?.title ?? id).replace(/^Crocá\s+/, "");

  return (
    <StoreChrome activeNav="quizz">
      <div ref={funnelTopRef} className="scroll-mt-20">
        {stage !== "entrada" && (
          <div className="border-b border-[#EFDFD6] bg-white">
            <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#6E5650] sm:text-sm">
                <button
                  type="button"
                  onClick={() => goStage(stage === "diagnostico" ? "entrada" : stage === "recomendacao" ? "diagnostico" : "recomendacao")}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-bold text-[#3A1D18] transition-colors hover:text-[#C21A35]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                  Voltar
                </button>
                <span aria-hidden="true" className="text-[#D8C1B6]">·</span>
                <span className="tabular-nums text-[#3A1D18]">Etapa {stageNum} de 4</span>
                <span aria-hidden="true" className="hidden text-[#D8C1B6] sm:inline">·</span>
                <span className="hidden text-[#7D6660] sm:inline">
                  {stage === "diagnostico" ? "Diagnóstico" : stage === "recomendacao" ? "Seu pedido ideal" : "Finalização do pedido"}
                </span>
              </div>
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[#F3E6DE] sm:w-40" aria-hidden="true">
                <div className="h-full rounded-full bg-[#C21A35] transition-all duration-300" style={{ width: `${(stageNum / 4) * 100}%` }} />
              </div>
            </div>
          </div>
        )}

        {/* TELA 1 — ENTRADA */}
        {stage === "entrada" && (
          <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-16" aria-labelledby="pq-hero-title">
            <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
              <div className="flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]">
                  <span className="font-bold text-[#C21A35]">Lançamento Crocá</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Pacote 250 g</span>
                </div>
                <h1
                  id="pq-hero-title"
                  className="mt-3 text-[clamp(2.1rem,4.2vw,3.45rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#3A1D18]"
                  style={{ textWrap: "balance" }}
                >
                  {media.heroTitle.before}
                  <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">{media.heroTitle.italic}</em>
                  {media.heroTitle.after}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#523E39] sm:text-lg">{media.heroLead}</p>
                <p className="mt-3 text-sm font-semibold text-[#3A1D18] sm:text-[15px]">
                  Em 20 segundos, nosso consultor monta o pedido de {short} ideal para você.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => goStage("diagnostico")}
                    className="inline-flex h-13 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_10px_24px_rgb(194_26_53_/_0.28)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]"
                  >
                    Descobrir meu {short}
                    {ARROW}
                  </button>
                  <button
                    type="button"
                    onClick={() => chooseSingle(1)}
                    className="inline-flex h-13 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]"
                  >
                    Já sei o que quero · comprar
                  </button>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#EFDFD6] pt-5 text-xs text-[#6E5650] sm:text-[13px]">
                  <span>15% OFF no Pix (PRIMEIRA15)</span>
                  <span aria-hidden="true">·</span>
                  <span>Frete grátis acima de {formatBRL(FREE_SHIPPING_MIN)}</span>
                  <span aria-hidden="true">·</span>
                  <span>Despacho em 24 h úteis</span>
                </div>
              </div>

              <div className="flex flex-col">
                <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_14px_36px_rgb(58_29_24_/_0.12)] lg:h-full">
                  {heroSlide.type === "video" ? (
                    <>
                      <video ref={heroVideoRef} src={heroSlide.src} poster={heroSlide.poster} autoPlay muted={heroMuted} playsInline loop preload="auto" aria-label={heroSlide.caption} className="size-full object-cover" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                        <p className="max-w-[75%] text-xs font-medium leading-snug text-[#FFF8F1] sm:text-sm">{heroSlide.caption}</p>
                        <button type="button" onClick={() => toggleVideo(heroVideoRef, heroMuted, setHeroMuted)} aria-pressed={!heroMuted} className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 px-3.5 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white">
                          {heroMuted ? "Ouvir" : "Som ligado"}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <ProductImage src={heroSlide.src} alt={heroSlide.caption} fallbackTitle={product.name} width={1000} height={1000} loading="eager" className="size-full object-cover" />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                      <p className="absolute inset-x-5 bottom-4 text-xs font-medium text-[#FFF8F1] sm:text-sm">{heroSlide.caption}</p>
                    </>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2" role="group" aria-label={`Galeria ${product.name}`}>
                  {media.heroSlides.map((slide, idx) => {
                    const active = idx === heroIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setHeroIdx(idx)}
                        aria-label={`Visualizar: ${slide.label}`}
                        aria-current={active ? "true" : undefined}
                        className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white transition-all ${active ? "border-[#C21A35] shadow-xs" : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"}`}
                      >
                        <ProductImage src={slide.thumb} alt="" fallbackTitle={slide.label} width={160} height={160} className="size-full object-cover" />
                        {slide.type === "video" && (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/25 text-white" aria-hidden="true">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TELA 2 — DIAGNÓSTICO */}
        {stage === "diagnostico" && (
          <section className="mx-auto max-w-[960px] px-4 py-10 sm:px-6 md:py-14" aria-labelledby="pq-diag-title">
            <div className="rounded-3xl border border-[#EFDFD6] bg-white shadow-[0_12px_32px_rgb(58_29_24_/_0.06)]">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-3xl border-b border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EFDFD6] bg-white p-2">
                    <img src="/croca/symbol.svg" alt="" width="28" height="28" className="size-full object-contain" />
                  </div>
                  <div>
                    <h1 id="pq-diag-title" className="text-base font-extrabold text-[#3A1D18]">Consultor Crocá</h1>
                    <p className="text-xs text-[#6E5650]">{product.name} · 3 perguntas rápidas</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#7D6660]">Atendimento guiado · Sem compromisso</span>
              </div>

              <div className="space-y-8 p-5 sm:p-8">
                <div className="space-y-4">
                  <div className="max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]">
                    <p className="font-bold">Vamos montar o seu pedido de {short}?</p>
                    <p className="mt-1 text-[#523E39]">
                      Primeiro: <strong className="font-bold text-[#3A1D18]">em que momento você vai aproveitar?</strong>
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Em que momento você vai aproveitar?">
                    {product.consumptionMoments.map((m, idx) => {
                      const active = answers.momento === idx;
                      return (
                        <button
                          key={m.title}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setAnswers((p) => ({ ...p, momento: idx }))}
                          className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all ${
                            active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"
                          }`}
                        >
                          <div className="size-14 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white">
                            <ProductImage src={media.heroSlides[idx % 3]!.thumb} alt="" fallbackTitle={m.title} width={96} height={96} className="size-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="block text-sm font-extrabold text-[#3A1D18] sm:text-[15px]">{m.title}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-[#6E5650]">{m.description}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {answers.momento !== null && (
                  <div className="space-y-4 border-t border-[#F3E6DE] pt-7">
                    <div className="flex justify-end">
                      <p className="rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm">
                        {product.consumptionMoments[answers.momento]?.title}
                      </p>
                    </div>
                    <div className="max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]">
                      <p>
                        Ótima escolha! E <strong className="font-bold">para quem é?</strong>
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Para quem é?">
                      {PARA_QUEM_OPTIONS.map((opt) => {
                        const active = answers.paraQuem === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setAnswers((p) => ({ ...p, paraQuem: opt.value as ParaQuem }))}
                            className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                              active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"
                            }`}
                          >
                            <span className="text-sm font-extrabold text-[#3A1D18]">{opt.label}</span>
                            <span className="mt-1 text-xs leading-relaxed text-[#6E5650]">{opt.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {answers.momento !== null && answers.paraQuem && (
                  <div className="space-y-4 border-t border-[#F3E6DE] pt-7">
                    <div className="flex justify-end">
                      <p className="rounded-2xl rounded-tr-sm bg-[#3A1D18] px-4 py-2.5 text-xs font-semibold text-[#FFF8F1] sm:text-sm">
                        {PARA_QUEM_OPTIONS.find((o) => o.value === answers.paraQuem)?.label}
                      </p>
                    </div>
                    <div className="max-w-xl rounded-2xl rounded-tl-sm bg-[#FFF8F1] px-5 py-4 text-[15px] leading-relaxed text-[#3A1D18]">
                      <p>
                        Último detalhe: <strong className="font-bold">com que frequência você belisca um doce?</strong>
                      </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Com que frequência você belisca um doce?">
                      {FREQUENCIA_OPTIONS.map((opt) => {
                        const active = answers.frequencia === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setAnswers((p) => ({ ...p, frequencia: opt.value as Frequencia }))}
                            className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                              active ? "border-[#C21A35] bg-[#FDEEF0]/60 shadow-xs" : "border-[#EFDFD6] bg-white hover:border-[#C21A35]/50 hover:bg-[#FFF8F1]/60"
                            }`}
                          >
                            <span className="text-sm font-extrabold text-[#3A1D18]">{opt.label}</span>
                            <span className="mt-1 text-xs leading-relaxed text-[#6E5650]">{opt.hint}</span>
                          </button>
                        );
                      })}
                    </div>
                    {answers.frequencia && (
                      <div className="flex flex-col items-stretch justify-between gap-3 pt-4 sm:flex-row sm:items-center">
                        <p className="text-xs text-[#6E5650]">Você poderá ajustar a quantidade na próxima tela.</p>
                        <button
                          type="button"
                          onClick={reveal}
                          className="inline-flex h-13 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C21A35] px-8 text-[15px] font-extrabold text-white shadow-[0_8px_22px_rgb(194_26_53_/_0.26)] transition-all hover:bg-[#A1152B]"
                        >
                          Ver meu pedido ideal
                          {ARROW}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* TELA 3 — RECOMENDAÇÃO */}
        {stage === "recomendacao" && (
          <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14" aria-labelledby="pq-rec-title">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Seu pedido ideal</p>
              <h1 id="pq-rec-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl" style={{ textWrap: "balance" }}>
                {recommendation.headline}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base">{recommendation.momentTip}</p>
            </div>

            <div className="mt-9 grid items-stretch gap-6 lg:grid-cols-2">
              <article className="flex flex-col justify-between rounded-3xl border border-[#EFDFD6] bg-white p-6 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#7D6660]">
                    <span className="font-bold text-[#C21A35]">
                      Recomendado para você · {recommendation.qty} {recommendation.qty === 1 ? "pacote" : "pacotes"}
                    </span>
                    <span>{recommendation.qty * 250} g</span>
                  </div>
                  <div className="mt-4 grid items-center gap-5 sm:grid-cols-[0.95fr_1.15fr]">
                    <div className="aspect-square w-full overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1]">
                      <ProductImage src={product.mainImage} alt={product.name} fallbackTitle={product.name} width={460} height={460} className="size-full object-cover" />
                    </div>
                    <div>
                      <h2 className="text-xl font-extrabold text-[#3A1D18] sm:text-2xl">{product.name}</h2>
                      <p className="mt-1 text-xs font-semibold text-[#C21A35]">{product.shortDescription}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#523E39]">{recommendation.reason}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 border-t border-[#F3E6DE] pt-5">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
                    <span className="text-3xl font-extrabold text-[#C21A35]">{formatBRL(recPix.total)}</span>
                    <span className="text-xs font-bold text-[#3A1D18]">no Pix com PRIMEIRA15</span>
                    <span className="text-xs text-[#7D6660] line-through">{formatBRL(recCard.subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#6E5650] tabular-nums">
                    ou {MAX_INSTALLMENTS}x de {formatBRL(recCard.installment)} no cartão
                    {recPix.freeShipping ? " · Frete grátis liberado" : ""}
                  </p>
                  <button
                    type="button"
                    onClick={() => chooseSingle(recommendation.qty)}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-[#3A1D18] bg-white px-6 text-sm font-extrabold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white"
                  >
                    Minha escolha · {recommendation.qty} {recommendation.qty === 1 ? "pacote" : "pacotes"} de {short}
                  </button>
                </div>
              </article>

              <article className="flex flex-col justify-between rounded-3xl border-2 border-[#C21A35] bg-[#FFF8F1] p-6 shadow-[0_12px_30px_rgb(194_26_53_/_0.1)] sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold text-[#C21A35]">Kit 3 pacotes</span>
                    <span className="font-bold text-[#1E7A4C]">750 g{kitPix.freeShipping ? " · Frete Grátis liberado" : ""}</span>
                  </div>
                  <h2 className="mt-2.5 text-xl font-extrabold text-[#3A1D18] sm:text-2xl">{short} + uma combinação para conhecer</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#523E39]">
                    Dois pacotes de {short} e um item que combina com ele. Toque em qualquer pacote para trocar.
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2.5">
                    {kitIds.map((id, slotIdx) => {
                      const isEditing = editingSlot === slotIdx;
                      const kit = findKit(id);
                      return (
                        <button
                          key={`${slotIdx}-${id}`}
                          type="button"
                          onClick={() => setEditingSlot(isEditing ? null : slotIdx)}
                          aria-expanded={isEditing}
                          className={`flex flex-col items-center rounded-2xl border bg-white p-2.5 text-center transition-all ${
                            isEditing ? "border-[#C21A35] ring-2 ring-[#C21A35]/20" : "border-[#EFDFD6] hover:border-[#C21A35]/50"
                          }`}
                        >
                          <div className="aspect-square w-full max-w-[92px] overflow-hidden rounded-lg">
                            <ProductImage src={kit?.image ?? product.mainImage} alt={kitTitle(id)} fallbackTitle={kitTitle(id)} width={140} height={140} className="size-full object-cover" />
                          </div>
                          <span className="mt-2 text-xs font-extrabold leading-tight text-[#3A1D18]">{kitTitle(id)}</span>
                          <span className="mt-0.5 text-[11px] font-semibold text-[#C21A35]">{isEditing ? "Fechar" : "Trocar"}</span>
                        </button>
                      );
                    })}
                  </div>
                  {editingSlot !== null && (
                    <div className="mt-3 rounded-2xl border border-[#EFDFD6] bg-white p-3">
                      <p className="text-xs font-bold text-[#3A1D18]">Escolha o produto para o pacote {editingSlot + 1}:</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {choices.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setKitIds((prev) => {
                                const copy = [...prev] as [string, string, string];
                                copy[editingSlot] = c.id;
                                return copy;
                              });
                              setEditingSlot(null);
                            }}
                            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                              kitIds[editingSlot] === c.id ? "border-[#C21A35] bg-[#C21A35] text-white" : "border-[#EFDFD6] bg-[#FFF8F1] text-[#3A1D18] hover:border-[#C21A35]"
                            }`}
                          >
                            {c.name.replace(/^Crocá\s+/, "")}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-6 border-t border-[#E8D4C9] pt-5">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
                    <span className="text-3xl font-extrabold text-[#C21A35]">{formatBRL(kitPix.total)}</span>
                    <span className="text-xs font-bold text-[#3A1D18]">no Pix (3 pacotes · 750 g)</span>
                    <span className="text-xs text-[#7D6660] line-through">{formatBRL(kitCard.subtotal)}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#523E39] tabular-nums">
                    <strong className="font-bold text-[#1E7A4C]">Economize {formatBRL(Math.max(0, kitCard.subtotal - kitPix.total))}</strong> · Frete grátis acima de{" "}
                    {formatBRL(FREE_SHIPPING_MIN)} · ou {MAX_INSTALLMENTS}x de {formatBRL(kitCard.installment)} no cartão
                  </p>
                  <button
                    type="button"
                    onClick={chooseKit}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-extrabold text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-colors hover:bg-[#A1152B]"
                  >
                    Quero o kit de 3 pacotes
                  </button>
                </div>
              </article>
            </div>

            <div className="mt-6 text-center">
              <button type="button" onClick={() => goStage("diagnostico")} className="text-xs font-bold text-[#6E5650] underline-offset-4 hover:text-[#C21A35] hover:underline">
                Refazer diagnóstico
              </button>
            </div>
          </section>
        )}

        {/* TELA 4 — FINALIZAÇÃO */}
        {stage === "finalizacao" && (
          <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 md:py-14" aria-labelledby="pq-close-title">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Última etapa · Finalização</p>
              <h1 id="pq-close-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#3A1D18] sm:text-4xl" style={{ textWrap: "balance" }}>
                Seu {short} está <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">chegando</em>!
              </h1>
            </div>

            <div className="mt-9 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
              <div className="space-y-6">
                <div className="rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3E6DE] pb-4">
                    <h2 className="text-lg font-extrabold text-[#3A1D18]">Seu pedido</h2>
                    <span className="text-xs font-bold tabular-nums text-[#7D6660]">
                      {finalPix.count} {finalPix.count === 1 ? "pacote" : "pacotes"} · {finalPix.count * 250} g
                    </span>
                  </div>
                  {finalPix.lines.length === 0 ? (
                    <div className="py-8 text-center">
                      <p className="text-sm text-[#6E5650]">Nenhum pacote selecionado ainda.</p>
                      <button type="button" onClick={() => chooseSingle(1)} className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#C21A35] px-5 text-xs font-bold text-white">
                        Adicionar {short}
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#F3E6DE]">
                      {finalPix.lines.map((line) => (
                        <li key={line.id} className="flex items-center gap-4 py-4">
                          <div className="size-16 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-[#FFF8F1]">
                            <ProductImage src={line.kit.image} alt={line.kit.title} fallbackTitle={line.kit.title} width={120} height={120} className="size-full object-cover" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-extrabold text-[#3A1D18]">Crocá {line.kit.title}</p>
                            <p className="text-xs tabular-nums text-[#7D6660]">Pacote 250 g · {formatBRL(line.kit.price)} un.</p>
                          </div>
                          <div className="inline-flex items-center rounded-full border border-[#E3CFC5] bg-[#FFF8F1] p-0.5">
                            <button type="button" onClick={() => setSelectedItems((p) => setQty(p, line.id, line.qty - 1))} aria-label={`Diminuir quantidade de ${line.kit.title}`} className="inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white">
                              −
                            </button>
                            <span className="min-w-7 text-center text-xs font-extrabold tabular-nums text-[#3A1D18]">{line.qty}</span>
                            <button type="button" onClick={() => setSelectedItems((p) => setQty(p, line.id, Math.min(20, line.qty + 1)))} aria-label={`Aumentar quantidade de ${line.kit.title}`} className="inline-flex size-8 items-center justify-center rounded-full text-sm font-bold text-[#3A1D18] hover:bg-white">
                              +
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-4 border-t border-[#F3E6DE] pt-4">
                    <p className="text-xs font-bold text-[#6E5650]">Combina com {short}:</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {choices.map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setSelectedItems((p) => addItem(p, c.id, 1))}
                          className="rounded-lg border border-[#EFDFD6] bg-[#FFF8F1] px-2.5 py-1.5 text-xs font-semibold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]"
                        >
                          + {c.name.replace(/^Crocá\s+/, "")}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {finalPix.count > 0 && finalPix.count < 3 && (
                  <div className="rounded-3xl border border-[#EFDFD6] bg-[#FDEEF0] p-5 sm:p-6">
                    <p className="text-xs font-bold text-[#C21A35]">Sugestão do consultor</p>
                    <h3 className="mt-1 text-base font-extrabold text-[#3A1D18]">Complete 3 pacotes e aproveite o frete grátis</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#523E39] sm:text-sm">
                      Com 3 pacotes (750 g) seu pedido passa de {formatBRL(FREE_SHIPPING_MIN)} e o frete fica grátis.
                    </p>
                    <button type="button" onClick={upgradeTo3} className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[#3A1D18] px-5 text-xs font-extrabold text-white transition-colors hover:bg-[#C21A35]">
                      Completar 3 pacotes
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_10px_28px_rgb(58_29_24_/_0.06)] sm:p-7">
                <label htmlFor="pq-cep" className="block text-sm font-extrabold text-[#3A1D18]">Previsão de entrega calculada pelo CEP</label>
                <p className="mt-0.5 text-xs text-[#6E5650]">Despacho de {DISPATCH_ORIGIN} em até 24 h úteis após a confirmação.</p>
                <input
                  id="pq-cep"
                  type="text"
                  inputMode="numeric"
                  placeholder="00000-000"
                  value={cep}
                  onChange={(e) => setCep(formatCepMask(e.target.value))}
                  className="mt-3 h-11 w-full rounded-xl border border-[#DFC9BE] bg-[#FFF8F1] px-4 text-sm font-semibold tabular-nums text-[#3A1D18] outline-none transition-colors focus:border-[#C21A35] focus:bg-white"
                />
                {cepLookup.status === "loading" && <p className="mt-2 text-xs text-[#6E5650]">Consultando CEP…</p>}
                {cepLookup.status === "error" && <p className="mt-2 text-xs font-semibold text-[#C21A35]">CEP não localizado. Você ainda pode confirmar o endereço no checkout.</p>}
                {cepLookup.status === "ok" && (
                  <div className="mt-3 space-y-2">
                    {cepLookup.city && <p className="text-xs font-bold text-[#1E7A4C]">Entrega disponível para {cepLookup.city} - {cepLookup.uf}</p>}
                    <div className="space-y-1.5" role="radiogroup" aria-label="Opções de envio">
                      {SHIPPING_METHODS.map((m) => {
                        const chosen = selectedShip === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            role="radio"
                            aria-checked={chosen}
                            onClick={() => setSelectedShip(m.id as ShippingMethodId)}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                              chosen ? "border-[#C21A35] bg-[#FDEEF0]/50" : "border-[#EFDFD6] bg-[#FFF8F1]/60 hover:border-[#C21A35]/40"
                            }`}
                          >
                            <span>
                              <strong className="block font-bold text-[#3A1D18]">{m.name}</strong>
                              <span className="text-[#6E5650]">{m.eta}</span>
                            </span>
                            <strong className={`tabular-nums ${m.price === 0 ? "text-[#1E7A4C]" : "text-[#3A1D18]"}`}>{m.price === 0 ? "Grátis" : formatBRL(m.price)}</strong>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-2.5 border-t border-[#F3E6DE] pt-5 text-sm tabular-nums">
                  <div className="flex items-center justify-between text-[#523E39]">
                    <span>Subtotal ({finalPix.count} {finalPix.count === 1 ? "pacote" : "pacotes"})</span>
                    <span>{formatBRL(finalPix.subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#1E7A4C]">
                    <span>Desconto Pix (PRIMEIRA15 · 15% OFF)</span>
                    <span className="font-bold">− {formatBRL(finalPix.discount)}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#523E39]">
                    <span>Frete estimado</span>
                    <span className="font-semibold text-[#1E7A4C]">
                      {finalPix.shipping === null ? "Calculado no checkout" : finalPix.shipping === 0 ? "Grátis" : formatBRL(finalPix.shipping)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-[#EFDFD6] pt-3">
                    <span className="text-base font-extrabold text-[#3A1D18]">Total no Pix</span>
                    <span className="text-2xl font-extrabold text-[#C21A35]">{formatBRL(finalPix.total)}</span>
                  </div>
                  <p className="text-right text-xs text-[#6E5650]">ou {MAX_INSTALLMENTS}x de {formatBRL(finalCard.installment)} no cartão de crédito</p>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    disabled={selectedItems.length === 0}
                    onClick={() => commit("checkout")}
                    className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgb(194_26_53_/_0.28)] transition-all hover:bg-[#A1152B] disabled:opacity-45"
                  >
                    Finalizar meu pedido
                    {ARROW}
                  </button>
                  <button
                    type="button"
                    disabled={selectedItems.length === 0}
                    onClick={() => commit("drawer")}
                    className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-[#FFF8F1] px-6 text-xs font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35] disabled:opacity-45"
                  >
                    {bagAddedToast ? "Adicionado à sacola!" : "Abrir na sacola para revisar"}
                  </button>
                </div>
                <p className="mt-4 text-center text-xs leading-relaxed text-[#6E5650]">
                  Pagamento seguro via Pix ou Cartão em até 5x · Código de rastreio enviado após o despacho ·{" "}
                  <a href="/garantia" className="font-semibold text-[#3A1D18] underline underline-offset-2 hover:text-[#C21A35]">Trocas e devoluções</a>
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* A experiência — mídia central + 3 sensações (layout do /quizz) */}
      <section className="border-t border-[#EFDFD6] bg-[#FDEEF0] py-14 md:py-20" aria-labelledby="pq-sensacao-title">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">A experiência</p>
            <h2 id="pq-sensacao-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl" style={{ textWrap: "balance" }}>
              {media.sensationTitle.before}
              <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">{media.sensationTitle.italic}</em>
              {media.sensationTitle.after}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base">{media.sensationLead}</p>
          </div>

          <div className="mx-auto mt-8 max-w-lg">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-[#24100D] shadow-[0_12px_30px_rgb(58_29_24_/_0.12)]">
              {media.sensationMedia.type === "video" ? (
                <>
                  <video ref={sensationVideoRef} src={media.sensationMedia.src} poster={media.sensationMedia.poster} autoPlay muted={sensationMuted} playsInline loop preload="metadata" aria-label={media.sensationMedia.caption} className="size-full object-cover" />
                  <button type="button" onClick={() => toggleVideo(sensationVideoRef, sensationMuted, setSensationMuted)} aria-pressed={!sensationMuted} className="absolute bottom-4 right-4 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-4 text-xs font-bold text-[#3A1D18] shadow-sm transition-colors hover:bg-white">
                    {sensationMuted ? "Ouvir" : "Som ligado"}
                  </button>
                </>
              ) : (
                <ProductImage src={media.sensationMedia.src} alt={media.sensationMedia.caption} fallbackTitle={product.name} width={1000} height={1000} className="size-full object-cover" />
              )}
            </div>
            <p className="mt-3 text-center text-sm text-[#523E39]">{media.sensationCaption}</p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {product.experienceCards.map((card) => (
              <article key={card.num} className="flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF8F1]">
                  <ProductImage src={card.image} alt={card.alt} fallbackTitle={card.title} width={800} height={600} className="size-full object-cover" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums">{card.num}</span>
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#3A1D18]">{card.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E5650]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Como é feito — mídia à esquerda + etapas numeradas (layout do /quizz) */}
      <section className="bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20" aria-labelledby="pq-como-title">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#24100D] shadow-[0_18px_40px_rgb(0_0_0_/_0.3)]">
              <div className="aspect-video w-full overflow-hidden lg:aspect-[4/3]">
                {activeStep.type === "video" ? (
                  <video key={activeStep.src} src={activeStep.src} poster={activeStep.poster} autoPlay muted={processMuted} playsInline loop preload="metadata" aria-label={`Vídeo da etapa ${activeStep.title}`} className="size-full object-cover" />
                ) : (
                  <ProductImage src={activeStep.src} alt={activeStep.alt} fallbackTitle={activeStep.title} width={960} height={720} className="size-full object-cover" />
                )}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#24100D]/95 px-5 py-3.5 text-xs sm:text-sm">
                <span className="font-bold text-[#FDEEF0]">{activeStep.badge}</span>
                {activeStep.type === "video" && (
                  <button type="button" onClick={() => setProcessMuted((m) => !m)} aria-pressed={!processMuted} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 px-3 text-xs font-bold text-[#FFF8F1] transition-colors hover:bg-white/10">
                    {processMuted ? "Ouvir vídeo" : "Som ligado"}
                  </button>
                )}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-[#F4A6B1]">Como é feito</p>
              <h2 id="pq-como-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl" style={{ textWrap: "balance" }}>
                {media.processTitle.before}
                <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]">{media.processTitle.italic}</em>
                {media.processTitle.after}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base">{product.howItIsMade.lead}</p>
              <ol className="mt-6 space-y-2.5" role="list">
                {steps.map((item, idx) => {
                  const isActive = idx === processIdx;
                  return (
                    <li key={item.step}>
                      <button
                        type="button"
                        onClick={() => setProcessIdx(idx)}
                        aria-pressed={isActive}
                        className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${isActive ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1]" : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"}`}
                      >
                        <span className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"}`}>{item.step}</span>
                        <span className="block">
                          <strong className="block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]">{item.title}</strong>
                          <span className="mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]">{item.description}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Lançamento — sem avaliações inventadas */}
      <section className="bg-white py-14 md:py-16" aria-labelledby="pq-lancamento-title">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Lançamento</p>
            <h2 id="pq-lancamento-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl">
              Seja um dos <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">primeiros</em> a provar.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6E5650] sm:text-base">O {short} acabou de chegar à linha Crocá. As avaliações aparecem aqui assim que os primeiros pedidos forem entregues.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {product.highlights.slice(0, 3).map((h, idx) => (
              <div key={h} className="flex flex-col rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6">
                <span className="text-xs font-extrabold tabular-nums text-[#C21A35]">0{idx + 1}</span>
                <p className="mt-3 text-[15px] font-bold leading-relaxed text-[#3A1D18]">{h}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Por que Crocá — tabela comparativa + momentos (layout do /quizz) */}
      <section className="border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16" aria-labelledby="pq-compare-title">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Por que Crocá</p>
            <h2 id="pq-compare-title" className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
              {media.compareTitle.before}
              <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">{media.compareTitle.italic}</em>
              {media.compareTitle.after}
            </h2>
            <p className="mt-2.5 text-sm text-[#6E5650] sm:text-base">{media.compareLead}</p>
          </div>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[#EFDFD6] bg-white">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#EFDFD6] bg-[#FFF8F1]">
                  <th scope="col" className="px-5 py-3.5 font-bold text-[#7D6660]">Característica</th>
                  <th scope="col" className="bg-[#FDEEF0]/60 px-5 py-3.5 font-extrabold text-[#C21A35]">{product.name}</th>
                  <th scope="col" className="px-5 py-3.5 font-bold text-[#6E5650]">{media.competitor}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3E6DE]">
                {media.compareRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="px-5 py-3.5 font-bold text-[#3A1D18]">{row.label}</th>
                    <td className="bg-[#FDEEF0]/30 px-5 py-3.5 font-semibold text-[#3A1D18]">{row.croca}</td>
                    <td className="px-5 py-3.5 text-[#6E5650]">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.consumptionMoments.map((m, idx) => (
              <div key={m.title} className="rounded-2xl border border-[#EFDFD6] bg-white p-5">
                <p className="text-xs font-extrabold tabular-nums text-[#C21A35]">0{idx + 1}</p>
                <h3 className="mt-2 text-base font-extrabold text-[#3A1D18]">{m.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6E5650]">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perguntas frequentes + chamada final (layout do /quizz) */}
      <section className="border-t border-[#EFDFD6] bg-white py-14 md:py-16" aria-labelledby="pq-faq-title">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Dúvidas</p>
            <h2 id="pq-faq-title" className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">Perguntas frequentes</h2>
          </div>
          <div className="mt-8 space-y-3">
            {product.faqs.map((item) => (
              <details key={item.question} className="group rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none">
                  <span>{item.question}</span>
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[#C21A35] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 border-t border-[#EFDFD6] pt-3 text-sm leading-relaxed text-[#523E39]">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-[#3A1D18] p-8 text-center text-[#FFF8F1] sm:p-10">
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl" style={{ textWrap: "balance" }}>
              {media.finalTitle.before}
              <em className="font-['Lora',Georgia,serif] italic text-[#FDEEF0]">{media.finalTitle.italic}</em>
              {media.finalTitle.after}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base">Responda ao diagnóstico em segundos ou conheça os outros produtos da linha.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => goStage("diagnostico")} className="inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-7 text-sm font-extrabold text-white transition-colors hover:bg-[#D92341]">
                Começar diagnóstico
              </button>
              <Link to="/produtos" className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-[#FFF8F1] transition-colors hover:bg-white/10">
                Ver catálogo completo
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-center text-xs font-bold tracking-[0.08em] text-[#C21A35]">Descubra também</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {related.map((r) => (
                <Link key={r.slug} to="/quizz/$slug" params={{ slug: r.slug }} className="group overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] transition-shadow hover:shadow-[0_10px_24px_rgb(58_29_24_/_0.08)]">
                  <ProductImage src={r.mainImage} alt={r.name} fallbackTitle={r.name} width={300} height={300} className="aspect-square w-full object-cover" />
                  <p className="p-3 text-xs font-extrabold text-[#3A1D18] group-hover:text-[#C21A35]">{r.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </StoreChrome>
  );
}
