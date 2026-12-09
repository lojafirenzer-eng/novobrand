import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreChrome, addToStoreCart } from "@/components/store/StoreChrome";
import { ProductImage } from "@/components/store/ProductImage";
import {
  STORE_REVIEWS,
  STORE_REVIEWS_SUMMARY,
  STRAWBERRY_CLASSIC,
  computeTestPixPrice,
  findCatalogProductBySlug,
  getRelatedProducts,
  type CatalogProductRecord,
} from "@/lib/catalog";
import { DISPATCH_ORIGIN, MAX_INSTALLMENTS, formatBRL, summarize } from "@/lib/cart";

export const Route = createFileRoute("/produto/$slug")({
  head: ({ params }) => {
    const product = findCatalogProductBySlug(params.slug);
    if (!product) {
      return {
        meta: [
          { title: "Produto não encontrado | Crocá" },
          { name: "description", content: "Explore todos os produtos disponíveis na loja oficial Crocá." },
        ],
      };
    }
    return {
      meta: [
        { title: product.seoTitle },
        { name: "description", content: product.seoDescription },
        { property: "og:title", content: product.seoTitle },
        { property: "og:description", content: product.seoDescription },
        { property: "og:type", content: "product" },
        { property: "og:image", content: product.mainImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: product.seoTitle },
        { name: "twitter:description", content: product.seoDescription },
      ],
    };
  },
  component: ProductDetailRoute,
});

function buildProductJsonLd(product: CatalogProductRecord) {
  const pixPrice = computeTestPixPrice(product.promoPrice);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.id,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "Crocá",
    },
    image: product.gallery.map((g) => g.src),
    description: product.fullDescription,
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: pixPrice.toFixed(2),
      availability: "https://schema.org/InStock",
      url: `/produto/${product.slug}`,
    },
  };
}

function FiveStars({ className = "size-3.5" }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#C21A35]" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg key={idx} className={className} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.447a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.447a1 1 0 00-1.176 0l-3.368 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
        </svg>
      ))}
    </span>
  );
}

function ProductDetailRoute() {
  const { slug } = Route.useParams();
  const product = findCatalogProductBySlug(slug);

  if (!product) {
    return (
      <StoreChrome activeNav="produtos">
        <section className="mx-auto max-w-xl px-4 py-20 text-center">
          <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Catálogo Crocá</p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#3A1D18]">Produto não encontrado</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#6E5650]">
            O link que você acessou não corresponde a um produto ativo. Veja todos os itens disponíveis no nosso catálogo.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/produtos"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#C21A35] px-6 text-sm font-bold text-white transition-colors hover:bg-[#3A1D18]"
            >
              Ver todos os produtos
            </Link>
            <a
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#EFDFD6] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35]"
            >
              Ir para a página inicial
            </a>
          </div>
        </section>
      </StoreChrome>
    );
  }

  return <ProductDetailView key={product.slug} product={product} />;
}

function ProductDetailView({ product }: { product: CatalogProductRecord }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [product.slug]);

  const galleryCount = product.gallery.length;
  const currentImage = product.gallery[activeImgIdx] ?? product.gallery[0];
  const currentProcessStep = product.howItIsMade.steps[activeStep] ?? product.howItIsMade.steps[0];
  const related = getRelatedProducts(product);

  const pixSummary = summarize([{ id: product.id, qty }], { coupon: "PRIMEIRA15" });
  const cardSummary = summarize([{ id: product.id, qty }], { coupon: null, method: "card" });
  const totalPix = pixSummary.total;
  const totalOld = cardSummary.subtotal;
  const totalSave = Math.max(0, Math.round((totalOld - totalPix) * 100) / 100);
  const cardInstallment = cardSummary.installment;

  const handleAdd = () => {
    addToStoreCart(product.id, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const stepGallery = (delta: number) => {
    if (galleryCount <= 1) return;
    setActiveImgIdx((prev) => (prev + delta + galleryCount) % galleryCount);
  };

  const jsonLd = buildProductJsonLd(product);

  const specRows: { label: string; value: string; pending?: boolean }[] = [
    { label: "Nome comercial", value: product.name },
    { label: "Categoria", value: product.category },
    { label: "Peso de referência", value: product.weight },
    ...(product.preparationNote
      ? [{ label: "Preparo da fruta", value: product.preparationNote, pending: true }]
      : []),
    {
      label: "Ingredientes",
      value: product.ingredients ?? "Pendente de cadastro oficial",
      pending: !product.ingredients,
    },
    {
      label: "Informações nutricionais",
      value: product.nutritionalInfo ?? "Pendente de cadastro oficial",
      pending: !product.nutritionalInfo,
    },
    {
      label: "Alergênicos",
      value: product.allergens ?? "Pendente de cadastro oficial — consulte o rótulo definitivo antes do consumo",
      pending: !product.allergens,
    },
    {
      label: "Validade",
      value: product.shelfLife ?? "Pendente de cadastro oficial",
      pending: !product.shelfLife,
    },
    {
      label: "Conservação",
      value: product.storage ?? "Pendente de cadastro oficial",
      pending: !product.storage,
    },
  ];

  return (
    <StoreChrome activeNav="produtos" extraBottomPadding>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Breadcrumb */}
      <div className="mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-6">
        <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-2 text-xs text-[#7D6660] sm:text-sm">
          <a href="/" className="transition-colors hover:text-[#C21A35]">
            Início
          </a>
          <span aria-hidden="true">/</span>
          <Link to="/produtos" className="transition-colors hover:text-[#C21A35]">
            Produtos
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#7D6660]">{product.category}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#3A1D18]">{product.name}</span>
        </nav>
      </div>

      {/* 2–8. Área principal (Galeria de 6 fotos + Módulo de Compra Contíguo) */}
      <section className="mx-auto max-w-[1160px] px-4 pb-12 pt-4 sm:px-6 md:pb-16 md:pt-7" aria-labelledby="titulo-produto">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* Galeria com 6 fotos reais */}
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-[#EFDFD6] bg-white p-3 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-5">
              {currentImage && (
                <ProductImage
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fallbackTitle={product.name}
                  width={900}
                  height={900}
                  loading="eager"
                  className={`size-full rounded-2xl ${
                    activeImgIdx === 0 ? "object-contain" : "object-cover"
                  }`}
                />
              )}

              {galleryCount > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepGallery(-1)}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:left-4 sm:size-10"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => stepGallery(1)}
                    aria-label="Próxima foto"
                    className="absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#EFDFD6] bg-white/90 text-[#3A1D18] shadow-xs backdrop-blur-xs transition-colors hover:border-[#C21A35] hover:text-[#C21A35] sm:right-4 sm:size-10"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                  <span
                    className="absolute bottom-4 right-4 rounded-full bg-[#3A1D18]/80 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#FFF8F1] backdrop-blur-xs sm:bottom-6 sm:right-6"
                    aria-live="polite"
                  >
                    {activeImgIdx + 1} / {galleryCount}
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 grid grid-cols-6 gap-1.5 sm:gap-2.5" role="group" aria-label="Galeria de 6 fotos do produto">
              {product.gallery.map((item, idx) => {
                const active = idx === activeImgIdx;
                return (
                  <button
                    key={item.src + idx}
                    type="button"
                    onClick={() => setActiveImgIdx(idx)}
                    aria-label={`Ver imagem ${idx + 1} de ${galleryCount}: ${item.caption}`}
                    aria-current={active ? "true" : undefined}
                    className={`aspect-square w-full overflow-hidden rounded-xl border-2 bg-white p-0.5 transition-all sm:p-1 ${
                      active
                        ? "border-[#C21A35] shadow-xs"
                        : "border-[#EFDFD6] opacity-75 hover:border-[#C21A35]/50 hover:opacity-100"
                    }`}
                  >
                    <ProductImage
                      src={item.src}
                      alt=""
                      fallbackTitle={product.name}
                      width={140}
                      height={140}
                      className={`size-full rounded-lg ${idx === 0 ? "object-contain" : "object-cover"}`}
                    />
                  </button>
                );
              })}
            </div>
            {currentImage && (
              <p className="mt-2 text-xs text-[#7D6660]">{currentImage.caption}</p>
            )}
          </div>

          {/* Coluna de compra */}
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7D6660] sm:text-[13px]">
              <span className="text-[#C21A35]">{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.shortDescription}</span>
            </div>

            <a
              href="#avaliacoes"
              className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-[#6E5650] transition-colors hover:text-[#C21A35] sm:text-[13px]"
            >
              <FiveStars className="size-3.5" />
              <strong className="font-extrabold text-[#3A1D18] tabular-nums">{STORE_REVIEWS_SUMMARY.rating}</strong>
              <span aria-hidden="true">·</span>
              <span>{STORE_REVIEWS_SUMMARY.shortCount}</span>
            </a>

            <p className="mt-2 text-sm font-bold text-[#3A1D18]">{product.name}</p>

            <h1
              id="titulo-produto"
              className="mt-1.5 text-[clamp(1.75rem,3.4vw,2.65rem)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#3A1D18]"
              style={{ textWrap: "balance" }}
            >
              {product.headline}
            </h1>

            <p className="mt-3 text-[15px] leading-relaxed text-[#6E5650] sm:text-base">{product.subtitle}</p>

            {/* Preço temporário para teste */}
            <div className="mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 sm:p-5" aria-live="polite">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 tabular-nums">
                <span className="text-3xl font-extrabold tracking-tight text-[#C21A35] sm:text-4xl">
                  {formatBRL(totalPix)}
                </span>
                <span className="text-sm font-bold text-[#3A1D18]">no Pix</span>
                <span className="text-sm text-[#7D6660] line-through">{formatBRL(totalOld)}</span>
              </div>

              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6E5650] tabular-nums sm:text-[13px]">
                <strong className="font-bold text-[#1E7A4C]">Economize {formatBRL(totalSave)}</strong>
                <span aria-hidden="true">·</span>
                <span>Cupom PRIMEIRA15 aplicado</span>
                <span aria-hidden="true">·</span>
                <span>
                  ou {MAX_INSTALLMENTS}x de {formatBRL(cardInstallment)} no cartão
                </span>
              </p>

              <p className="mt-2.5 border-t border-[#F3E6DE] pt-2.5 text-xs leading-relaxed text-[#7D6660]">
                <strong className="font-semibold text-[#3A1D18]">Preço temporário para teste</strong> · Referência de embalagem 250 g sujeita à confirmação comercial oficial.
              </p>
            </div>

            {/* Seletor de quantidade + CTA principal */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div
                className="inline-flex h-13 items-center justify-between rounded-full border border-[#E3CFC5] bg-white px-2 sm:w-36"
                aria-label="Selecionar quantidade"
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Diminuir quantidade"
                  className="inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span className="min-w-8 text-center text-base font-extrabold tabular-nums text-[#3A1D18]" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  disabled={qty >= 20}
                  aria-label="Aumentar quantidade"
                  className="inline-flex size-10 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] disabled:opacity-35"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex h-13 flex-1 items-center justify-center rounded-full bg-[#C21A35] px-7 text-[15px] font-extrabold tracking-[0.02em] text-white shadow-[0_8px_20px_rgb(194_26_53_/_0.26)] transition-all duration-150 hover:bg-[#A1152B] active:scale-[0.99]"
              >
                {addedFeedback ? "Adicionado ao carrinho!" : product.ctaLabel}
              </button>
            </div>

            <a
              href={`/quizz/${product.slug}`}
              className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full border border-[#DFC9BE] bg-white px-6 text-sm font-bold text-[#3A1D18] transition-colors hover:border-[#C21A35] hover:text-[#C21A35]"
            >
              Não sabe quantos pedir? Faça o diagnóstico em 20 segundos
            </a>

            <p className="mt-3 text-center text-xs text-[#6E5650] sm:text-left sm:text-[13px]">
              <strong className="font-bold text-[#3A1D18]">Correios Grátis</strong> para todo o Brasil · Pix com aprovação na hora ou{" "}
              <strong className="font-bold text-[#3A1D18]">cartão em até 5x</strong>.
            </p>

            {/* Benefícios reais da loja */}
            <ul className="mt-5 space-y-2.5 border-t border-[#EFDFD6] pt-5 text-sm text-[#3A1D18]">
              <li className="flex items-start gap-2.5">
                <svg className="mt-0.5 size-5 shrink-0 text-[#C21A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <span>Despacho de {DISPATCH_ORIGIN} em até 24 h úteis após a confirmação</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="mt-0.5 size-5 shrink-0 text-[#C21A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z" />
                  <circle cx="6" cy="17.5" r="1.8" />
                  <circle cx="17" cy="17.5" r="1.8" />
                </svg>
                <span>Correios Grátis para todo o Brasil (SEDEX e Expresso opcionais no checkout)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="mt-0.5 size-5 shrink-0 text-[#C21A35]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2.8l4.2 4.2-4.2 4.2L7.8 7zM12 12.8l4.2 4.2-4.2 4.2L7.8 17zM2.8 12L7 7.8l4.2 4.2L7 16.2zM12.8 12L17 7.8l4.2 4.2-4.2 4.2z" />
                </svg>
                <span>Pix com 15% OFF automático (PRIMEIRA15) ou Cartão em até 5x</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8.5. Quem provou recomenda (Avaliações reais da loja Crocá) */}
      <section id="avaliacoes" className="border-t border-[#EFDFD6] bg-white py-14 md:py-16" aria-labelledby="titulo-avaliacoes">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Quem provou recomenda</p>
            <h2
              id="titulo-avaliacoes"
              className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              Nota {STORE_REVIEWS_SUMMARY.rating} em{" "}
              <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">
                {STORE_REVIEWS_SUMMARY.ordersCount}
              </em>
              .
            </h2>

            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#EFDFD6] bg-[#FFF8F1] px-4 py-2 text-xs text-[#6E5650] sm:text-sm">
              <FiveStars className="size-4" />
              <strong className="font-extrabold text-[#3A1D18] tabular-nums">{STORE_REVIEWS_SUMMARY.ratingLabel}</strong>
              <span aria-hidden="true">·</span>
              <span>{STORE_REVIEWS_SUMMARY.repeatRate}</span>
            </div>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {STORE_REVIEWS.map((review) => (
              <figure
                key={review.author}
                className="flex flex-col justify-between rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <FiveStars className="size-3.5" />
                    <span className="text-xs font-bold text-[#7D6660]">{review.flavor}</span>
                  </div>
                  <blockquote className="mt-4 text-[15px] leading-relaxed text-[#3A1D18]">
                    {review.text}
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#EFDFD6] pt-3.5 text-xs text-[#6E5650]">
                  <strong className="font-bold text-[#3A1D18]">{review.author}</strong> · {review.city} · Compra verificada
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Seção "Conheça o produto" */}
      <section className="border-t border-[#EFDFD6] bg-[#FFF8F1] py-14 md:py-16" aria-labelledby="titulo-conheca">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Conheça o produto</p>
              <h2 id="titulo-conheca" className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
                {product.name} —{" "}
                <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">
                  {product.shortDescription.replace(/\.$/, "")}
                </em>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#523E39]">{product.fullDescription}</p>

              {product.preparationNote && (
                <div className="mt-5 rounded-2xl border border-[#EFDFD6] bg-white p-4 text-sm leading-relaxed text-[#523E39]">
                  <strong className="font-bold text-[#3A1D18]">Nota técnica transparente: </strong>
                  {product.preparationNote}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#EFDFD6] bg-white p-6">
              <h3 className="text-sm font-extrabold tracking-wide text-[#3A1D18]">Destaques desta combinação</h3>
              <ul className="mt-4 space-y-3">
                {product.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#3A1D18]">
                    <span
                      className="mt-1.5 inline-block size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: product.accentHex }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Seção "A experiência" (3 cards sensoriais com fotos reais, espelhando a home) */}
      <section id="experiencia" className="bg-[#FDEEF0] py-14 md:py-16" aria-labelledby="titulo-experiencia">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">A experiência</p>
            <h2
              id="titulo-experiencia"
              className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#3A1D18] sm:text-4xl"
              style={{ textWrap: "balance" }}
            >
              {product.experienceTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#523E39] sm:text-base">
              {product.experienceText}
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {product.experienceCards.map((card) => (
              <article
                key={card.num}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white shadow-[0_6px_20px_rgb(58_29_24_/_0.04)]"
              >
                <div className="aspect-square w-full overflow-hidden bg-[#FFF8F1]">
                  <ProductImage
                    src={card.image}
                    alt={card.alt}
                    fallbackTitle={product.name}
                    width={640}
                    height={640}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-extrabold tracking-wider text-[#C21A35] tabular-nums">{card.num}</span>
                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6E5650]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#3A1D18] px-7 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]"
            >
              {product.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      {/* 10.5. Seção interativa "Como é feito" (fundo cacau escuro espelhando a home) */}
      <section id="como-e-feito" className="bg-[#3A1D18] py-14 text-[#FFF8F1] md:py-20" aria-labelledby="titulo-processo">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
            {/* Fotografia documental da etapa selecionada */}
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#2A130F] shadow-[0_18px_40px_rgb(0_0_0_/_0.28)]">
              {currentProcessStep && (
                <>
                  <div className="aspect-square w-full overflow-hidden">
                    <ProductImage
                      src={currentProcessStep.image}
                      alt={currentProcessStep.imageAlt}
                      fallbackTitle={product.name}
                      width={800}
                      height={800}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#2A130F]/95 px-5 py-3.5 text-xs sm:text-sm">
                    <span className="font-bold text-[#FDEEF0]">{currentProcessStep.badgeLabel}</span>
                    <span className="shrink-0 font-extrabold tabular-nums text-[#FFF8F1]/70">
                      0{currentProcessStep.step} / 0{product.howItIsMade.steps.length}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Conteúdo + 4 etapas interativas */}
            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-[#F4A6B1]">Como é feito</p>
              <h2
                id="titulo-processo"
                className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-[#FFF8F1] sm:text-4xl"
                style={{ textWrap: "balance" }}
              >
                {product.howItIsMade.titleStart}{" "}
                <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#FDEEF0]">
                  {product.howItIsMade.titleItalic}
                </em>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base">
                {product.howItIsMade.lead}
              </p>

              <ol className="mt-6 space-y-2.5" role="list">
                {product.howItIsMade.steps.map((item, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <li key={item.step}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        aria-pressed={isActive}
                        className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                          isActive
                            ? "border-[#F4A6B1]/60 bg-white/12 text-[#FFF8F1] shadow-sm"
                            : "border-white/10 bg-white/[0.03] text-[#FFF8F1]/80 hover:border-white/25 hover:bg-white/[0.07]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
                            isActive ? "bg-[#C21A35] text-white" : "bg-white/12 text-[#FDEEF0]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="block">
                          <strong className="block text-sm font-extrabold text-[#FFF8F1] sm:text-[15px]">
                            {item.title}
                          </strong>
                          <span className="mt-1 block text-xs leading-relaxed text-[#FFF8F1]/75 sm:text-[13px]">
                            {item.description}
                          </span>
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

      {/* 11. Características e Ficha Técnica transparente */}
      <section className="bg-white py-14 md:py-16" aria-labelledby="titulo-caracteristicas">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Ficha técnica</p>
            <h2 id="titulo-caracteristicas" className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
              Características do produto
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#6E5650]">
              Exibimos apenas informações confirmadas. Campos ainda não fornecidos pelo rótulo oficial permanecem sinalizados como pendentes.
            </p>
          </div>

          <dl className="mt-8 divide-y divide-[#EFDFD6] rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1]">
            {specRows.map((row) => (
              <div key={row.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className="text-sm font-bold text-[#3A1D18]">{row.label}</dt>
                <dd className={`text-sm leading-relaxed ${row.pending ? "italic text-[#7D6660]" : "text-[#523E39]"}`}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 12. Como consumir ou aproveitar */}
      <section className="bg-[#FDEEF0] py-14 md:py-16" aria-labelledby="titulo-momentos">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Como aproveitar</p>
            <h2 id="titulo-momentos" className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
              Onde o {product.name}{" "}
              <em className="font-['Lora',Georgia,serif] font-semibold italic text-[#C21A35]">combina</em>.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.consumptionMoments.map((moment, idx) => (
              <div key={moment.title} className="rounded-2xl border border-[#EFDFD6] bg-white p-5">
                <p className="text-xs font-bold text-[#C21A35] tabular-nums">0{idx + 1}</p>
                <h3 className="mt-2 text-base font-extrabold text-[#3A1D18]">{moment.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E5650]">{moment.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Perguntas frequentes específicas */}
      <section className="py-14 md:py-16" aria-labelledby="titulo-faq-produto">
        <div className="mx-auto max-w-[820px] px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Dúvidas</p>
            <h2 id="titulo-faq-produto" className="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
              Perguntas frequentes sobre {product.name}
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {product.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#EFDFD6] bg-white px-5 py-4 open:shadow-xs"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold text-[#3A1D18] marker:content-none">
                  <span>{faq.question}</span>
                  <span
                    className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFF8F1] text-[#C21A35] transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#F3E6DE] pt-3 text-sm leading-relaxed text-[#6E5650]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Produtos relacionados */}
      <section className="border-t border-[#EFDFD6] bg-white py-14 md:py-16" aria-labelledby="titulo-relacionados">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Continue explorando</p>
              <h2 id="titulo-relacionados" className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
                Produtos relacionados
              </h2>
            </div>
            <Link
              to="/produtos"
              className="text-sm font-bold text-[#C21A35] transition-colors hover:text-[#3A1D18]"
            >
              Ver todo o catálogo →
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((rel) => {
              const relPix = computeTestPixPrice(rel.promoPrice);
              return (
                <article
                  key={rel.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Link
                    to="/produto/$slug"
                    params={{ slug: rel.slug }}
                    className="block aspect-square w-full border-b border-[#EFDFD6] bg-white p-4"
                  >
                    <ProductImage
                      src={rel.mainImage}
                      alt={rel.gallery[0]?.alt || rel.name}
                      fallbackTitle={rel.name}
                      width={420}
                      height={420}
                      className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs text-[#7D6660]">{rel.category}</p>
                    <h3 className="mt-1 text-base font-extrabold text-[#3A1D18]">
                      <Link to="/produto/$slug" params={{ slug: rel.slug }} className="hover:text-[#C21A35]">
                        {rel.name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E5650]">{rel.shortDescription}</p>
                    <div className="mt-auto flex items-baseline justify-between pt-3 tabular-nums">
                      <span className="text-base font-extrabold text-[#C21A35]">{formatBRL(relPix)}</span>
                      <Link
                        to="/produto/$slug"
                        params={{ slug: rel.slug }}
                        className="text-xs font-bold text-[#3A1D18] hover:text-[#C21A35]"
                      >
                        Conhecer →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Link natural para a linha original de Morango */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#EFDFD6] bg-[#FFF8F1] p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold text-[#7D6660]">Clássico da loja · 7 sabores</p>
              <p className="mt-0.5 text-base font-extrabold text-[#3A1D18]">{STRAWBERRY_CLASSIC.name}</p>
              <p className="text-sm text-[#6E5650]">{STRAWBERRY_CLASSIC.shortDescription}</p>
            </div>
            <a
              href="/"
              className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#3A1D18] px-5 text-sm font-bold text-[#3A1D18] transition-colors hover:bg-[#3A1D18] hover:text-white"
            >
              Ver os 7 sabores de Morango
            </a>
          </div>
        </div>
      </section>

      {/* 15. Chamada final para compra */}
      <section className="bg-[#3A1D18] py-14 text-center text-[#FFF8F1] md:py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl" style={{ textWrap: "balance" }}>
            Pronto para experimentar o{" "}
            <em className="font-['Lora',Georgia,serif] italic text-[#FDEEF0]">{product.name}</em>?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#FFF8F1]/80 sm:text-base">
            Adicione ao carrinho com 15% OFF no Pix usando PRIMEIRA15 ou parcele em até 5x no cartão com Correios Grátis.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-13 items-center justify-center rounded-full bg-[#C21A35] px-8 text-sm font-extrabold tracking-[0.02em] text-white transition-colors hover:bg-[#D92341]"
            >
              {product.ctaLabel}
            </button>
          </div>
        </div>
      </section>

      {/* Barra fixa mobile compacta (<= 64px) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-[#EFDFD6] bg-[#FFF8F1]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="min-w-0">
          <p className="truncate text-xs font-extrabold text-[#3A1D18]">{product.name}</p>
          <p className="text-xs font-bold tabular-nums text-[#C21A35]">
            {formatBRL(totalPix)} <span className="font-normal text-[#6E5650]">no Pix (teste)</span>
          </p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-5 text-xs font-extrabold text-white"
        >
          Comprar agora
        </button>
      </div>
    </StoreChrome>
  );
}
