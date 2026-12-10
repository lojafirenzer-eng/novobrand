// Identificação institucional e canais diretos de atendimento e privacidade (LGPD) da Crocá.
// Fonte única reutilizada no rodapé, páginas institucionais, políticas e checkout.

export const COMPANY_INFO = {
  brandName: "Crocá",
  legalName: "ANDALUZ COMÉRCIO DE ALIMENTOS LTDA",
  cnpj: "48.277.183/0001-13",
  cnpjFormatted: "CNPJ: 48.277.183/0001-13",
  salesPhone: "(11) 91578-7024",
  salesPhoneHref: "tel:+5511915787024",
  landlinePhone: "(11) 3271-5444",
  landlinePhoneHref: "tel:+551132715444",
  supportEmail: "vendas@ibericacomercio.com",
  adminEmail: "admin@ibericacomercio.com",
  privacyEmail: "admin@ibericacomercio.com",
  dpoLabel: "Encarregado pelo Tratamento de Dados (DPO)",
  distributionLabel: "Centro de distribuição",
  districtLabel: "Zona Cerealista – São Paulo Capital",
  streetAddress: "R. Visconde de Parnaíba, 79 – Brás, São Paulo – SP, 03045-000",
  physicalStoreNote: "Não temos loja física",
  address: "R. Visconde de Parnaíba, 79 – Brás, São Paulo – SP, 03045-000",
  supportHours: "Segunda a sexta-feira, das 9h às 18h (exceto feriados)",
  paymentBrands: ["Visa", "Mastercard", "Elo", "American Express", "Hipercard"],
  shippingRuleShort: "Correios Grátis para todo o Brasil",
  shippingRuleFull:
    "Correios Grátis (Envio Econômico, 11 a 14 dias úteis) para todo o Brasil em qualquer pedido, com opções pagas de Correios SEDEX e Correios Expresso no checkout.",
  dispatchRule: "Despacho de São Paulo – SP em até 24 horas úteis após a confirmação do pagamento.",
} as const;

export interface BrandPillar {
  num: string;
  tag: string;
  title: string;
  description: string;
}

export const BRAND_TRANSPARENCY_PILLARS: BrandPillar[] = [
  {
    num: "01",
    tag: "Processo real",
    title: "Morango inteiro liofilizado e coberto com chocolate",
    description:
      "A liofilização remove a água da fruta em baixa pressão, sem cozinhar, preservando formato, cor e sabor antes do banho de chocolate nos 7 sabores.",
  },
  {
    num: "02",
    tag: "Rotulagem clara",
    title: "Informações completas no rótulo de cada pacote",
    description:
      "Cada embalagem stand-up selada de 250 g informa peso líquido, lista de ingredientes, tabela nutricional, avisos de alergênicos, validade e conservação.",
  },
  {
    num: "03",
    tag: "Compra segura",
    title: "Envio rastreável e direito de arrependimento garantido",
    description:
      "Despacho do nosso centro de distribuição em São Paulo – SP em até 24 h úteis com código de rastreio, Correios Grátis para todo o Brasil e devolução garantida em até 7 dias corridos (art. 49 do CDC).",
  },
];
