import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { addItem, loadCart, saveCart, summarize } from "@/lib/cart";

declare global {
  interface Window {
    __crocaCart?: {
      add: (kitId: string, qty?: number, shouldOpen?: boolean) => boolean;
      open: () => void;
      close: () => void;
      sync: () => number;
      getCount: () => number;
    };
  }
}

let cartAssetsLoaded = false;

export function ensureStoreCartAssets(): void {
  if (typeof document === "undefined") return;
  if (!document.querySelector('link[href="/cart/ps-cart.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/cart/ps-cart.css";
    document.head.appendChild(link);
  }
  if (!cartAssetsLoaded && !document.querySelector('script[src="/cart/ps-cart.js"]')) {
    cartAssetsLoaded = true;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "/cart/ps-cart.js";
    document.body.appendChild(script);
  }
}

export function addToStoreCart(kitId: string, qty = 1): void {
  if (typeof window === "undefined") return;
  ensureStoreCartAssets();
  if (window.__crocaCart?.add) {
    window.__crocaCart.add(kitId, qty, true);
    return;
  }
  // Fallback while module script finishes hydrating on first click
  const current = loadCart();
  const next = { ...current, items: addItem(current.items, kitId, qty) };
  saveCart(next);
  const count = summarize(next.items).count;
  window.dispatchEvent(new CustomEvent("croca:cart-updated", { detail: { count } }));
  const tryOpen = (attempts: number) => {
    if (window.__crocaCart?.open) {
      window.__crocaCart.open();
    } else if (attempts > 0) {
      setTimeout(() => tryOpen(attempts - 1), 80);
    }
  };
  tryOpen(15);
}

export function openStoreCart(): void {
  if (typeof window === "undefined") return;
  ensureStoreCartAssets();
  if (window.__crocaCart?.open) {
    window.__crocaCart.open();
    return;
  }
  const tryOpen = (attempts: number) => {
    if (window.__crocaCart?.open) {
      window.__crocaCart.open();
    } else if (attempts > 0) {
      setTimeout(() => tryOpen(attempts - 1), 80);
    }
  };
  tryOpen(15);
}

export function StoreChrome({
  children,
  activeNav,
  extraBottomPadding = false,
}: {
  children: ReactNode;
  activeNav?: "produtos" | "sabores" | "quizz";
  extraBottomPadding?: boolean;
}) {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    ensureStoreCartAssets();
    const sync = () => {
      const state = loadCart();
      setCartCount(summarize(state.items).count);
    };
    sync();

    const onUpdated = (e: Event) => {
      const detail = (e as CustomEvent<{ count?: number }>).detail;
      if (typeof detail?.count === "number") setCartCount(detail.count);
      else sync();
    };
    const onStorage = () => sync();

    window.addEventListener("croca:cart-updated", onUpdated);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("croca:cart-updated", onUpdated);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <div className={`flex min-h-screen flex-col bg-[#FFF8F1] text-[#2A1512] ${extraBottomPadding ? "pb-20 md:pb-0" : ""}`}>
      {/* Barra de avisos idêntica à loja atual */}
      <div className="overflow-hidden bg-[#3A1D18] py-2 text-xs font-medium text-[#FFF8F1] sm:text-[13px]" aria-label="Avisos da loja">
        <div className="co-marquee flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10">
              <span>
                <strong className="font-bold text-white">Correios Grátis</strong> para todo o Brasil
              </span>
              <span>
                <strong className="font-bold text-white">15% OFF no Pix</strong> automático com <strong className="font-bold text-white">PRIMEIRA15</strong>
              </span>
              <span>
                Cartão em até <strong className="font-bold text-white">5x</strong> · Despacho em <strong className="font-bold text-white">24 h úteis</strong>
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Cabeçalho Crocá — contrato de 3 zonas */}
      <header className="sticky top-0 z-40 border-b border-[#EFDFD6] bg-[#FFF8F1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-8 px-4 sm:px-6">
          <a href="/" className="shrink-0 whitespace-nowrap" aria-label="Crocá — página inicial">
            <img src="/croca/logo.svg" alt="Crocá" width="120" height="34" className="h-8 w-auto sm:h-[34px]" />
          </a>

          <nav className="hidden items-center gap-6 text-[15px] font-medium text-[#2A1512] md:flex" aria-label="Principal">
            <a href="/#comprar" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]">
              Sabores
            </a>
            <Link
              to="/produtos"
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${
                activeNav === "produtos" ? "font-bold text-[#C21A35]" : ""
              }`}
            >
              Produtos
            </Link>
            <Link
              to="/quizz"
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35] ${
                activeNav === "quizz" ? "font-bold text-[#C21A35]" : ""
              }`}
            >
              Quizz
            </Link>
            <a href="/#avaliacoes" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]">
              Avaliações
            </a>
            <a href="/rastreio" className="shrink-0 whitespace-nowrap transition-colors hover:text-[#C21A35]">
              Rastrear pedido
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => openStoreCart()}
              aria-label={`Abrir carrinho (${cartCount} ${cartCount === 1 ? "item" : "itens"})`}
              className="relative inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.2L20 8H7" />
                <circle cx="9.5" cy="19.5" r="1.3" />
                <circle cx="17" cy="19.5" r="1.3" />
              </svg>
              <span className="js-cart-widget-amount absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C21A35] px-1 text-[11px] font-bold tabular-nums text-white">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="croca-mobile-nav"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="inline-flex size-11 items-center justify-center rounded-full text-[#3A1D18] transition-colors hover:bg-[#FDEEF0] md:hidden"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="croca-mobile-nav"
            aria-label="Menu mobile"
            className="flex flex-col border-t border-[#EFDFD6] bg-[#FFF8F1] px-5 py-3 text-[15px] font-medium md:hidden"
          >
            <a href="/#comprar" className="py-2.5 text-[#2A1512] hover:text-[#C21A35]" onClick={() => setMenuOpen(false)}>
              Sabores (Morango)
            </a>
            <Link to="/produtos" className="py-2.5 text-[#2A1512] hover:text-[#C21A35]" onClick={() => setMenuOpen(false)}>
              Todos os produtos
            </Link>
            <Link to="/quizz" className="py-2.5 font-semibold text-[#C21A35]" onClick={() => setMenuOpen(false)}>
              Quizz de sabor
            </Link>
            <a href="/#avaliacoes" className="py-2.5 text-[#2A1512] hover:text-[#C21A35]" onClick={() => setMenuOpen(false)}>
              Avaliações
            </a>
            <a href="/rastreio" className="py-2.5 text-[#2A1512] hover:text-[#C21A35]" onClick={() => setMenuOpen(false)}>
              Rastrear pedido
            </a>
          </nav>
        )}
      </header>

      <main id="conteudo" className="flex-1">
        {children}
      </main>

      {/* Rodapé idêntico à loja atual */}
      <footer className="bg-[#3A1D18] text-[#FFF8F1]/85">
        <div className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 md:py-14">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <img src="/croca/logo-white.svg" alt="Crocá" width="120" height="34" className="h-[34px] w-auto" />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FFF8F1]/75">
                Morango liofilizado crocante, frutas com chocolate, nuts e seleções especiais da linha Crocá.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-bold tracking-wide text-white">Loja</h4>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <a href="/#comprar" className="transition-colors hover:text-white">
                    Sabores de Morango
                  </a>
                </li>
                <li>
                  <Link to="/produtos" className="transition-colors hover:text-white">
                    Todos os produtos
                  </Link>
                </li>
                <li>
                  <Link to="/quizz" className="transition-colors hover:text-white">
                    Quizz de sabor
                  </Link>
                </li>
                <li>
                  <a href="/#avaliacoes" className="transition-colors hover:text-white">
                    Avaliações
                  </a>
                </li>
                <li>
                  <a href="/perguntas-frequentes" className="transition-colors hover:text-white">
                    Perguntas frequentes
                  </a>
                </li>
                <li>
                  <a href="/rastreio" className="transition-colors hover:text-white">
                    Rastrear pedido
                  </a>
                </li>
                <li>
                  <a href="/seja-um-revendedor" className="transition-colors hover:text-white">
                    Seja um revendedor
                  </a>
                </li>
                <li>
                  <a href="/seja-uma-influencer" className="transition-colors hover:text-white">
                    Seja uma influencer
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold tracking-wide text-white">Informações</h4>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <a href="/garantia" className="transition-colors hover:text-white">
                    Trocas e devoluções
                  </a>
                </li>
                <li>
                  <a href="/termos-e-condicoes" className="transition-colors hover:text-white">
                    Termos e condições
                  </a>
                </li>
                <li>
                  <a href="/politica-de-privacidade" className="transition-colors hover:text-white">
                    Política de privacidade
                  </a>
                </li>
                <li>
                  <a href="/entrar" className="transition-colors hover:text-white">
                    Minha conta
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#FFF8F1]/65 sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Crocá. Todos os direitos reservados.</span>
            <span>Pagamento seguro via Pix e Cartão em até 5x · Correios Grátis</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
