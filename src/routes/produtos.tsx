import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StoreChrome } from "@/components/store/StoreChrome";
import { ProductImage } from "@/components/store/ProductImage";
import {
  CATALOG_CATEGORIES,
  NEW_PRODUCTS,
  STRAWBERRY_CLASSIC,
  computeTestPixPrice,
  type CatalogCategory,
} from "@/lib/catalog";
import { formatBRL } from "@/lib/cart";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Produtos Crocá — Linha Completa e Novidades" },
      {
        name: "description",
        content:
          "Explore a linha completa Crocá: morango liofilizado em 7 sabores e 10 novos produtos com frutas com chocolate, nuts, tâmaras e snacks liofilizados.",
      },
      { property: "og:title", content: "Produtos Crocá — Linha Completa e Novidades" },
      {
        property: "og:description",
        content:
          "Conheça os 10 novos produtos Crocá e os 7 sabores originais de morango crocante com chocolate.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/croca/produtos/colecao-gastronomia.webp" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProdutosPage,
});

function ProdutosPage() {
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | CatalogCategory>("Todos");

  const filtered =
    selectedCategory === "Todos"
      ? NEW_PRODUCTS
      : NEW_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <StoreChrome activeNav="produtos">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1160px] px-4 pt-5 sm:px-6 sm:pt-7">
        <nav aria-label="Navegação estrutural" className="flex items-center gap-2 text-xs text-[#7D6660] sm:text-sm">
          <a href="/" className="transition-colors hover:text-[#C21A35]">
            Início
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#3A1D18]">Produtos</span>
        </nav>
      </div>

      {/* Hero editorial do catálogo */}
      <section className="mx-auto max-w-[1160px] px-4 pb-10 pt-5 sm:px-6 md:pb-14 md:pt-8">
        <div className="grid items-stretch gap-6 rounded-3xl border border-[#EFDFD6] bg-white p-5 shadow-[0_8px_24px_rgb(58_29_24_/_0.05)] sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:p-10">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-bold tracking-[0.08em] text-[#C21A35]">Catálogo Crocá</p>
            <h1
              className="mt-2.5 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#3A1D18]"
              style={{ textWrap: "balance" }}
            >
              Novos sabores para ouvir o{" "}
              <em className="font-['Lora',Georgia,serif] font-bold italic text-[#C21A35]">crec</em> em cada mordida.
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#6E5650] sm:text-base">
              Além da nossa linha clássica de morango liofilizado em 7 sabores, conheça os 10 novos produtos da expansão Crocá — frutas com chocolate, nuts, tâmaras recheadas e snacks liofilizados.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#7D6660]">
              Os 10 lançamentos estão abertos com <strong className="font-semibold text-[#3A1D18]">preço temporário para teste</strong>; fichas técnicas finais (ingredientes, tabela nutricional e alergênicos) aguardam cadastro oficial.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-[#FFF8F1]">
            <ProductImage
              src="/croca/produtos/colecao-gastronomia.webp"
              alt="Seleção gastronômica dos novos produtos Crocá em tigelas de cerâmica sobre pedra clara"
              fallbackTitle="Linha Crocá"
              width={1400}
              height={788}
              loading="eager"
              className="h-full min-h-[220px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Destaque preservado da linha clássica de Morango */}
      <section className="mx-auto max-w-[1160px] px-4 pb-10 sm:px-6 md:pb-12" aria-labelledby="titulo-classica">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#EFDFD6] bg-[#FDEEF0]/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-[#EFDFD6] bg-white p-1.5 sm:size-24">
              <ProductImage
                src={STRAWBERRY_CLASSIC.image}
                alt="Linha clássica Crocá Morango com 7 sabores"
                fallbackTitle="Crocá Morango"
                width={160}
                height={160}
                className="size-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#7D6660]">
                {STRAWBERRY_CLASSIC.category} · {STRAWBERRY_CLASSIC.weight} · 7 sabores originais
              </p>
              <h2 id="titulo-classica" className="mt-1 text-lg font-extrabold text-[#3A1D18] sm:text-xl">
                {STRAWBERRY_CLASSIC.name}
              </h2>
              <p className="mt-1 max-w-xl text-sm text-[#6E5650]">{STRAWBERRY_CLASSIC.shortDescription}</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
            <div className="text-left tabular-nums sm:text-right">
              <span className="block text-xs text-[#7D6660] line-through">{STRAWBERRY_CLASSIC.oldPriceLabel}</span>
              <span className="text-xl font-extrabold text-[#C21A35]">{STRAWBERRY_CLASSIC.pixPriceLabel}</span>
              <span className="ml-1 text-xs font-semibold text-[#6E5650]">no Pix</span>
            </div>
            <a
              href={STRAWBERRY_CLASSIC.href}
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-[#3A1D18] px-5 text-sm font-bold text-white transition-colors hover:bg-[#C21A35]"
            >
              Escolher sabor de morango
            </a>
          </div>
        </div>
      </section>

      {/* Filtros funcionais + Grade dos 10 novos produtos */}
      <section className="mx-auto max-w-[1160px] px-4 pb-16 sm:px-6 md:pb-20" aria-labelledby="titulo-novos">
        <div className="flex flex-col gap-4 border-b border-[#EFDFD6] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.06em] text-[#C21A35]">Expansão da linha</p>
            <h2 id="titulo-novos" className="mt-1 text-2xl font-extrabold tracking-[-0.02em] text-[#3A1D18] sm:text-3xl">
              10 novos produtos Crocá
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar produtos por categoria"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F6ECE6] p-1"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-white text-[#3A1D18] shadow-xs"
                      : "text-[#6E5650] hover:text-[#3A1D18]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-xs text-[#7D6660] tabular-nums">
          Mostrando {filtered.length} {filtered.length === 1 ? "produto" : "produtos"}
          {selectedCategory !== "Todos" ? ` em ${selectedCategory}` : ""}.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const pixTestPrice = computeTestPixPrice(product.promoPrice);
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#EFDFD6] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgb(58_29_24_/_0.09)]"
              >
                <Link
                  to="/produto/$slug"
                  params={{ slug: product.slug }}
                  className="block aspect-square w-full overflow-hidden border-b border-[#F3E6DE] bg-white p-5"
                >
                  <ProductImage
                    src={product.mainImage}
                    alt={product.gallery[0]?.alt || product.name}
                    fallbackTitle={product.name}
                    width={600}
                    height={600}
                    className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#7D6660]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Preço teste</span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-extrabold leading-snug text-[#3A1D18]">
                    <Link
                      to="/produto/$slug"
                      params={{ slug: product.slug }}
                      className="transition-colors hover:text-[#C21A35]"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E5650]">{product.shortDescription}</p>

                  <div className="mt-auto pt-5">
                    <div className="flex items-baseline justify-between gap-2 border-t border-[#F3E6DE] pt-4 tabular-nums">
                      <div>
                        <span className="block text-xs text-[#7D6660] line-through">{formatBRL(product.price)}</span>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl font-extrabold text-[#C21A35]">{formatBRL(pixTestPrice)}</span>
                          <span className="text-xs font-semibold text-[#6E5650]">no Pix</span>
                        </div>
                      </div>
                      <Link
                        to="/produto/$slug"
                        params={{ slug: product.slug }}
                        className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full bg-[#C21A35] px-4 text-xs font-bold text-white transition-colors hover:bg-[#3A1D18]"
                      >
                        Ver produto
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </StoreChrome>
  );
}
