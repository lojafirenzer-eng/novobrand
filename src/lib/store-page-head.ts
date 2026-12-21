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
  "mimo-anfitria": ["O Efeito Anfitriã Magnética | Crocá", "Receba visitas em 10 minutos: checklist, combinações de mesa e mini-quiz da Crocá."],
  "mimo-encontro": ["O Roteiro do Encontro Inesquecível | Crocá", "Checklist, jogo dos sabores às cegas, perguntas para a conversa e cartão de dedicatória."],
  "colecao-presentes": ["Coleção Presentes Crocá | Carta Secreta, Baú Dourado e mais", "Escolha sua caixa de presente Crocá: doces finos, bombons e mais. Pix ou cartão em até 5x e Correios Grátis."],
  presentes: ["Carta Secreta Crocá | Coleção de Presentes", "A caixa que diz o que você não consegue dizer: doces finos, cartões e lápis para escrever à mão. Pix ou cartão em até 5x."],
  natal: ["Coleção Natal Crocá | Grande Cofre 60 Doces Finos, Cestas e Presentes", "Presentes artesanais de Natal Crocá: caixa branca com 60 doces finos, Cesta Luz de Natal, barras recheadas com ouro e esferas de cristal. Pix ou cartão em até 5x e Correios Grátis."],
  amor: ["Coleção Amor & Pistache Crocá | Coração Lapidado, Brinde Chandon e Doces Finos", "Presentes românticos de alta confeitaria Crocá: Coração Lapidado de Pistache na caixa Tenha um Dia Cheio de Amor, Cofre Brinde Chandon, 24 Doces Finos e Brigadeiros de Colher. Pix ou 5x sem juros e Correios Grátis."],
  panetones: ["Coleção Panetones & Brinde Crocá | Cofre Chandon Rosé, Panetones Trufados na Lata e Casinhas", "Presentes de alta confeitaria para a ceia: Cofre Branco com Baby Chandon Brut Rosé e 10 brigadeiros belgas, panetones trufados na lata xadrez (Pistache, Ninho & Nutella, Brigadeiro, Doce de Leite e Paçoca) e casinhas presenteáveis. Pix ou 5x sem juros e Correios Grátis."],
  "mimo-presente": ["A Estratégia do Presente Inesquecível | Crocá", "Dedicatórias prontas para copiar e quiz para escolher o presente certo."],
  "mimo-sem-culpa": ["O Manual do Prazer Sem Culpa | Crocá", "Como curtir um doce no meio da tarde com equilíbrio, com opções zero açúcar."],
  "mimo-ritual-16h": ["O Ritual das 16h | Crocá", "Uma pausa de 5 minutos com café e Crocá: timer e a combinação ideal."],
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