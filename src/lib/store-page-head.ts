const CONTENT = {
  index: ["Crocá — Morango crocante com chocolate | 7 sabores", "Conheça os sete sabores Crocá, monte seu kit e compre morango crocante coberto de chocolate."],
  garantia: ["Trocas e devoluções | Crocá", "Consulte as condições de troca e devolução dos produtos Crocá."],
  "garantia-gummy": ["Garantia dos produtos | Crocá", "Confira a garantia e as condições de devolução da loja Crocá."],
  "garantia-patch-sleep": ["Atendimento e garantia | Crocá", "Saiba como solicitar atendimento, trocas e devoluções na Crocá."],
  "perguntas-frequentes": ["Perguntas frequentes | Crocá", "Tire suas dúvidas sobre sabores, ingredientes, conservação e compras na Crocá."],
  "politica-de-privacidade": ["Política de privacidade | Crocá", "Conheça como a Crocá trata e protege os seus dados pessoais."],
  "politicas-de-privacidade": ["Privacidade e proteção de dados | Crocá", "Consulte as informações sobre o tratamento de dados pessoais pela Crocá."],
  rastreio: ["Rastrear pedido | Crocá", "Acompanhe a entrega do seu pedido Crocá com seu código de rastreamento."],
  "seja-um-revendedor": ["Seja um revendedor | Crocá", "Conheça as informações para revender Crocá na sua loja."],
  "seja-uma-influencer": ["Seja uma influencer | Crocá", "Conheça as oportunidades para criar conteúdo com os produtos Crocá."],
  "termos-e-condicoes": ["Termos e condições | Crocá", "Consulte os termos e condições de uso e compra na loja Crocá."],
  fallback: ["Loja Crocá | Morango crocante com chocolate", "Explore os sabores e kits de morango crocante com chocolate da loja Crocá."],
} as const;

export function storePageHead(page: keyof typeof CONTENT) {
  const [title, description] = CONTENT[page];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}