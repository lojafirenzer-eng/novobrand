const CONTENT = {
  index: ["Crocá — Morango crocante com chocolate | 7 sabores", "Conheça os sete sabores Crocá, monte seu kit e compre morango crocante coberto de chocolate."],
  garantia: ["Política de Reembolso e Devolução | Crocá", "Condições de troca, devolução, arrependimento (art. 49 do CDC) e reembolso dos produtos Crocá."],
  "perguntas-frequentes": ["Perguntas frequentes | Crocá", "Tire suas dúvidas sobre sabores, ingredientes, conservação e compras na Crocá."],
  "politica-de-privacidade": ["Política de privacidade | Crocá", "Conheça como a Crocá trata e protege os seus dados pessoais."],
  "politicas-de-privacidade": ["Privacidade e proteção de dados | Crocá", "Consulte as informações sobre o tratamento de dados pessoais pela Crocá."],
  rastreio: ["Rastrear pedido | Crocá", "Acompanhe a entrega do seu pedido Crocá com seu código de rastreamento."],
  "meu-pedido": ["Meu Pedido | Crocá", "Consulte seu pedido Crocá, a confirmação de pagamento e acompanhe o rastreamento."],
  "seja-um-revendedor": ["Seja um revendedor | Crocá", "Conheça as informações para revender Crocá na sua loja."],
  "seja-uma-influencer": ["Seja uma influencer | Crocá", "Conheça as oportunidades para criar conteúdo com os produtos Crocá."],
  "termos-e-condicoes": ["Termos de Uso | Crocá", "Termos de uso do site e condições de compra na loja Crocá."],
  sobre: ["Sobre Nós | Crocá", "Conheça a Crocá, marca de morango liofilizado com chocolate da ANDALUZ COMÉRCIO DE ALIMENTOS LTDA."],
  contato: ["Contato | Crocá", "Canais oficiais de atendimento da Crocá: e-mail, WhatsApp, telefone e endereço."],
  "como-funciona": ["Como Funciona | Crocá", "Como é feito o Crocá e como funcionam pagamento, envio, rastreio e devolução."],
  "aviso-legal": ["Aviso Legal | Crocá", "Aviso legal do site www.croca.shop: responsável, uso do conteúdo e legislação aplicável."],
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