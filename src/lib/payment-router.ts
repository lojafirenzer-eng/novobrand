import qrcode from "qrcode-generator";
import { z } from "zod";
import { sendXPurchase } from "@/lib/x-conversions";
import { sendPedidoEtapaEmail } from "@/lib/orders/email-automation";
import { isSupabaseConfigured, upsertPedidoFromCheckout } from "@/lib/orders/store";
import { sendOrderEmail } from "@/lib/order-email";
import { buildTikTokPayload, sendTikTokEvent, tikTokRequestUser } from "@/lib/tiktok-events";
import {
  getTrackedLiberPayOrder,
  getTrackedLiberPayStatus,
  liberPayAuthHeaders,
  liberPayPixBody,
  liberPayStatusUrl,
  mapLiberPayWebhookEventToStatus,
  parseLiberPayPixResponse,
  parseLiberPayStatusResponse,
  recordLiberPayWebhookDelivery,
  registerLiberPayTransaction,
} from "@/lib/liberpay";
import {
  getPaymentGatewayConfig,
  getProviderConfig,
  getRuntimePaymentProviderOverride,
  type PaymentGatewayConfig,
  type VizzionPayConfig,
  type PaymentProvider,
} from "@/lib/payment-config";
import {
  claimHideFyDeliveryId,
  hideFyAuthHeaders,
  hideFyChargeUrl,
  hideFyPixBody,
  mapHideFyWebhookEventToStatus,
  parseHideFyChargeResponse,
  parseHideFyStatusResponse,
  shouldApplyHideFyStatusTransition,
  verifyHideFySignature,
} from "@/lib/hidefy";
import {
  claimVtxPagDeliveryId,
  clearVtxPagProductCache,
  extractVtxPagErrorFields,
  formatVtxPagValidationError,
  mapVtxPagWebhookEventToStatus,
  parseVtxPagStatusResponse,
  parseVtxPagTransactionResponse,
  resolveVtxPagProductCode,
  shouldApplyVtxPagStatusTransition,
  verifyVtxPagSignature,
  vtxPagAuthHeaders,
  vtxPagPixBody,
  vtxPagTransactionUrl,
} from "@/lib/vtxpag";
import {
  allowSyncPayStatusPoll,
  mapSyncPayStatus,
  parseSyncPayPixResponse,
  parseSyncPayStatusResponse,
  syncPayAuthHeaders,
  syncPayPixBody,
  verifySyncPaySignature,
} from "@/lib/syncpay";
import { VIZZIONPAY_API, cardOutcome, cardReceiveBody, pixReceiveBody, screenStatus, vizzionHeaders } from "@/lib/vizzionpay";
import { markVizzionChecked, recordVizzionCreated, vizzionNextStep, type ScreenStatus } from "@/lib/vizzionpay-status";
import { readEnv } from "@/lib/recovery/edge-crypto";
import { markAttributedOrderStatus, recordAttributedOrder, redeemRecoveryToken, validateRecoveryToken } from "@/lib/recovery/store";
import type { RecoveryCycleId } from "@/lib/recovery/types";
// @ts-expect-error plain browser module without type declarations
import { buildOrder, isSellableKit, isValidCpf, isValidPhone, isValidCep, normalizeCoupon, MAX_INSTALLMENTS, MAX_ORDER_VALUE } from "../../public/cart/cart-core.js";

// Centralized server-side payment router for:
//   - GET / POST /api/public/payment
//   - GET /api/public/payment-status
//   - POST /api/public/vtxpag-webhook
//   - POST /api/public/hidefy-webhook
//   - POST /api/public/syncpay-webhook
//   - POST /api/public/liberpay-webhook
// Supports vtxpag v1, HideFy Pagamentos v1, SyncPay, LiberPay, and VizzionPay (Pix + Card).

const digits = (s: string) => s.replace(/\D/g, "");
const text = (max: number) => z.string().trim().min(1).max(max);

const PaymentBody = z.object({
  method: z.enum(["pix", "card"]),
  shippingMethod: z.enum(["correios-gratis", "sedex", "correios-expresso"]).optional().default("correios-gratis"),
  installments: z.number().int().min(1).max(MAX_INSTALLMENTS as number).optional().default(1),
  items: z
    .array(
      z.object({
        id: z.string().max(120).refine((id) => Boolean(isSellableKit(id)), "Produto indisponível para venda"),
        qty: z.number().int().min(1).max(20),
      }),
    )
    .min(1)
    .max(10)
    .refine((items) => items.some((i) => i.id !== "bump-1"), "Escolha um kit"),
  coupon: z.string().max(40).nullish(),
  customer: z.object({
    name: z.string().trim().min(3).max(120),
    email: z.string().trim().email().max(160),
    document: z.string().refine((v) => isValidCpf(v), "CPF inválido"),
    phone: z.string().refine((v) => isValidPhone(v), "Telefone inválido"),
  }),
  address: z.object({
    zipcode: z.string().refine((v) => isValidCep(v), "CEP inválido"),
    street: text(160),
    number: text(20),
    complement: z.string().trim().max(80).optional().default(""),
    district: text(100),
    city: text(100),
    state: z.string().trim().length(2),
  }),
  tracking: z.record(z.string(), z.string().max(200)).optional(),
  card: z
    .object({
      number: z.string().regex(/^\d{13,19}$/),
      holderName: z.string().trim().min(3).max(60),
      expiryMonth: z.string().regex(/^(0[1-9]|1[0-2])$/),
      expiryYear: z.string().regex(/^20\d{2}$/),
      cvv: z.string().regex(/^\d{3,4}$/),
    })
    .optional(),
  device: z
    .object({
      http_browser_language: z.string().max(20),
      http_browser_color_depth: z.number().int().min(0).max(64),
      http_browser_screen_height: z.number().int().min(0).max(20000),
      http_browser_screen_width: z.number().int().min(0).max(20000),
      http_browser_time_difference: z.number().int().min(-900).max(900),
      http_browser_java_enabled: z.boolean(),
      http_browser_javascript_enabled: z.boolean(),
    })
    .partial()
    .optional(),
  recovery: z
    .object({
      token: z.string().trim().max(120).optional(),
      visitorId: z.string().trim().min(4).max(80).optional(),
    })
    .optional(),
});

const WebhookPayload = z.object({
  event: z.string().trim().min(1).max(80).optional(),
  data: z
    .object({
      transaction_id: z.string().trim().min(4).max(120).optional(),
      transactionId: z.string().trim().min(4).max(120).optional(),
      status: z.string().trim().max(40).optional(),
      amount: z.number().optional(),
    })
    .optional(),
  timestamp: z.string().max(64).optional(),
});

const FIELD_LABELS: Record<string, string> = {
  name: "Nome", email: "E-mail", document: "CPF", phone: "Celular", zipcode: "CEP", street: "Rua",
  number: "Número", district: "Bairro", city: "Cidade", state: "Estado",
  holderName: "Nome no cartão", expiryMonth: "Validade", expiryYear: "Validade", cvv: "CVV",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const okText = () =>
  new Response("ok", {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });

function buildQrSvg(pixCode: string): string {
  try {
    const qr = qrcode(0, "M");
    qr.addData(pixCode);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  } catch {
    return "";
  }
}

function parseProviderParam(raw: string | null): PaymentProvider | null {
  if (raw === "vtxpag" || raw === "hidefy" || raw === "liberpay" || raw === "vizzionpay" || raw === "syncpay") return raw;
  return null;
}

async function syncPaidOrderAndSendConfirmation(params: {
  orderCode: string;
  transactionId: string;
  customerEmail: string;
  customerName?: string | undefined;
  customerPhone?: string | undefined;
  customerCity?: string | undefined;
  customerState?: string | undefined;
  amount: number;
  items: { name: string; quantity: number; price: number }[];
  method: "pix" | "card";
}): Promise<void> {
  try {
    const now = Date.now();
    if (!isSupabaseConfigured()) {
      // Fallback: still deliver the transactional Resend confirmation email if Supabase env vars are not set yet.
      await sendOrderEmail({
        to: params.customerEmail,
        name: params.customerName,
        code: params.orderCode,
        transactionId: params.transactionId,
        amount: params.amount,
        items: params.items,
        method: params.method,
        paidAt: now,
      });
      return;
    }

    const saved = await upsertPedidoFromCheckout({
      externalOrderId: params.orderCode,
      clienteNome: params.customerName,
      clienteEmail: params.customerEmail,
      clienteTelefone: params.customerPhone,
      amount: params.amount,
      statusPagamento: "Pago",
      dataPagamentoIso: new Date(now).toISOString(),
    });
    const alreadySentConfirmacao = saved.email_logs.some(
      (l) => l.etapa === "confirmacao" && l.status === "enviado",
    );
    if (!alreadySentConfirmacao && saved.cliente_email) {
      await sendPedidoEtapaEmail(saved, "confirmacao", {
        trigger: "auto",
        now,
        items: params.items,
        method: params.method,
        idempotencyOverride: `order-${params.transactionId}`,
      });
    }
  } catch (err) {
    console.error("Order tracking sync error", err instanceof Error ? err.message : "");
  }
}

async function handlePaymentGet(): Promise<Response> {
  let activeGateway: PaymentGatewayConfig | null = null;
  try {
    activeGateway = getPaymentGatewayConfig(undefined, {
      overrideProvider: getRuntimePaymentProviderOverride(),
    });
  } catch {
    activeGateway = null;
  }
  // xCompraServidor: só diz se a Conversion API do X está configurada (nunca mostra o token).
  return json({ cardEnabled: activeGateway?.provider === "vizzionpay", xCompraServidor: Boolean(readEnv("X_PIXEL_TOKEN")) });
}

async function handlePaymentPost(request: Request): Promise<Response> {
  let parsed;
  try {
    parsed = PaymentBody.safeParse(await request.json());
  } catch {
    return json({ error: "Pedido inválido." }, 400);
  }
  if (!parsed.success) {
    const fields = [...new Set(parsed.error.issues.map((i) => String(i.path[i.path.length - 1])))];
    const labels = fields.map((f) => FIELD_LABELS[f]).filter(Boolean);
    return json({ error: labels.length ? `Confira: ${labels.join(", ")}.` : "Confira os dados do pedido." }, 400);
  }

  const { items, coupon, address, method, shippingMethod, recovery } = parsed.data;
  const isCard = method === "card";

  let validatedRecovery: Extract<ReturnType<typeof validateRecoveryToken>, { valid: true }> | null = null;
  if (!isCard && recovery?.token) {
    const check = validateRecoveryToken({ token: recovery.token, items, method });
    if (check.valid) validatedRecovery = check;
  }

  const effectiveCoupon = isCard || validatedRecovery ? null : normalizeCoupon(coupon);
  const origin = new URL(request.url).origin;
  const order = buildOrder(
    items,
    { coupon: effectiveCoupon, cep: digits(address.zipcode), method, shippingMethod },
    origin,
  );
  if (!order.products.length || order.totals.total <= 0) return json({ error: "Seu carrinho está vazio." }, 400);

  if (order.totals.products > MAX_ORDER_VALUE * 100) {
    return json({ error: `O valor máximo por pedido é R$ ${MAX_ORDER_VALUE},00. Remova algum item do carrinho.` }, 400);
  }

  if (validatedRecovery) {
    const discountCents = Math.min(order.totals.products, validatedRecovery.discountCents);
    order.totals.discount = discountCents;
    order.totals.total = Math.max(0, order.totals.products + order.totals.shipping - discountCents);
  }

  let activeGateway: PaymentGatewayConfig | null = null;
  try {
    activeGateway = getPaymentGatewayConfig(undefined, {
      overrideProvider: getRuntimePaymentProviderOverride(),
    });
  } catch (err) {
    console.error("Payment gateway config invalid", err instanceof Error ? err.message : "");
    return json({ error: "Configuração do gateway de pagamento inválida. Revise as variáveis de ambiente." }, 503);
  }

  if (!activeGateway) {
    return json({ error: "Os pagamentos estão sendo configurados. Tente novamente em breve." }, 503);
  }

  const code = "PS" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
  const card = parsed.data.card;
  if (isCard && !card) return json({ error: "Confira os dados do cartão." }, 400);

  const isPublicHttps = /^https:\/\//.test(origin) && !/localhost|127\.0\.0\.1/.test(origin);
  const ip = ((request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim().slice(0, 45)) || "";
  const trackingWithAttribution = validatedRecovery
    ? {
        ...(parsed.data.tracking ?? {}),
        utm_campaign: parsed.data.tracking?.["utm_campaign"] || validatedRecovery.campaign.id,
      }
    : parsed.data.tracking;
  const chargeInput = {
    ...parsed.data,
    tracking: trackingWithAttribution,
    buyer: { twclid: parsed.data.tracking?.["twclid"], ip, ua: request.headers.get("user-agent") || undefined },
  };
  const amount = order.totals.total / 100;

  const firePurchase = async (txId: string) =>
    sendXPurchase({
      conversionId: txId,
      value: amount,
      contents: (order.products as { code: string; name: string; unit_price: number; quantity: number }[]).map((p) => ({
        id: p.code,
        name: p.name,
        price: p.unit_price / 100,
        quantity: p.quantity,
      })),
      sourceUrl: `${origin}/checkout`,
      identifiers: {
        email: parsed.data.customer.email,
        phone: parsed.data.customer.phone,
        ip,
        userAgent: request.headers.get("user-agent") || undefined,
        twclid: parsed.data.tracking?.["twclid"],
      },
    });

  const tikTokContents = (order.products as { code: string; name: string; unit_price: number; quantity: number }[]).map((p) => ({
    content_id: p.code,
    content_type: "product" as const,
    content_name: p.name,
    price: p.unit_price / 100,
    quantity: p.quantity,
  }));
  const tikTokUser = tikTokRequestUser(request, parsed.data.tracking?.["ttclid"], {
    email: parsed.data.customer.email,
    phone: parsed.data.customer.phone,
    document: parsed.data.customer.document,
  });

  const visitorId = recovery?.visitorId || `anon_${code}`;
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
  const mappedOrderItems = (order.products as { name: string; unit_price: number; quantity: number }[]).map((p) => ({
    name: p.name,
    quantity: p.quantity,
    price: p.unit_price / 100,
  }));
  const recordOrder = (transaction: string, status: "PENDING" | "PAID" | "CANCELLED" | "FAILED") => {
    if (validatedRecovery) {
      redeemRecoveryToken(validatedRecovery.promo.id, code, transaction);
    }
    recordAttributedOrder({
      orderId: code,
      transactionId: transaction,
      visitorId,
      campaignId: (validatedRecovery?.campaign.id ?? null) as RecoveryCycleId | null,
      tokenId: validatedRecovery?.promo.id ?? null,
      promoCode: validatedRecovery?.promo.code ?? null,
      method,
      status,
      grossBrl: order.totals.products / 100,
      discountBrl: order.totals.discount / 100,
      shippingBrl: order.totals.shipping / 100,
      netBrl: order.totals.total / 100,
      itemCount,
    });
    if (isSupabaseConfigured()) {
      void upsertPedidoFromCheckout({
        externalOrderId: code,
        clienteNome: parsed.data.customer.name,
        clienteEmail: parsed.data.customer.email,
        clienteTelefone: parsed.data.customer.phone,
        amount,
        statusPagamento: status === "PAID" ? "Pago" : "Pendente",
        dataPagamentoIso: status === "PAID" ? new Date().toISOString() : null,
      }).catch(() => {});
    }
  };

  if (activeGateway.provider === "vtxpag") {
    if (isCard) {
      return json(
        {
          error:
            "No momento o checkout está aceitando apenas Pix com aprovação imediata. Escolha Pix para finalizar seu pedido.",
        },
        424,
      );
    }

    let productCode: string | null = null;
    try {
      productCode = await resolveVtxPagProductCode(activeGateway);
    } catch (err) {
      const authStatus = Number((err as { status?: number } | null)?.status);
      console.error("vtxpag products lookup error", authStatus || (err instanceof Error ? err.message : ""));
      if (authStatus === 401 || authStatus === 403) {
        return json(
          {
            error: `Credenciais da API rejeitadas pela vtxpag (${authStatus}). Confira FLUXA_API_KEY em Settings → Secrets.`,
          },
          424,
        );
      }
      return json({ error: "Não foi possível gerar o Pix agora. Tente novamente em instantes." }, 424);
    }

    if (!productCode) {
      return json(
        {
          error:
            "Nenhum produto ativo foi encontrado na sua conta vtxpag. Crie um produto de pagamento único no painel da vtxpag ou configure VTXPAG_PRODUCT_CODE em Settings → Secrets.",
        },
        503,
      );
    }

    const url = `${activeGateway.apiBaseUrl}/transactions`;
    let vtxStatus = 0;
    let vtxRaw: any = {};
    try {
      // Docs: on 502 acquirer_error or pix_error (Pix provider temporarily down), retry once with a fresh external_id
      // so we never collide with 409 duplicate_external_id.
      for (let attempt = 0; attempt < 2; attempt++) {
        const extId = attempt === 0 ? code : `${code}-r${attempt}`;
        const body = vtxPagPixBody(order, chargeInput, extId, productCode, activeGateway.splits);
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            ...vtxPagAuthHeaders(activeGateway),
          },
          body: JSON.stringify(body),
        });
        vtxStatus = res.status;
        vtxRaw = await res.json().catch(() => ({}));
        const hasPix = Boolean(parseVtxPagTransactionResponse(vtxRaw));
        const hasPixError = Boolean(vtxRaw?.pix_error);
        const errCode = String(vtxRaw?.error?.code ?? "");
        if (hasPix) break;
        const retryable = vtxStatus === 502 || vtxStatus === 503 || errCode === "acquirer_error" || hasPixError;
        if (!retryable) break;
        if (attempt === 0) await new Promise((r) => setTimeout(r, 500));
      }
    } catch (err) {
      console.error("vtxpag create error", err instanceof Error ? err.message : "");
      return json({ error: "Não foi possível gerar o Pix agora. Tente novamente em instantes." }, 424);
    }

    const vtxTx = vtxStatus >= 200 && vtxStatus < 300 ? parseVtxPagTransactionResponse(vtxRaw) : null;
    if (!vtxTx) {
      const errCode = String(vtxRaw?.error?.code ?? (vtxRaw?.pix_error ? "pix_error" : ""));
      const errFields = extractVtxPagErrorFields(vtxRaw);
      const errMsg = String(vtxRaw?.error?.message ?? vtxRaw?.pix_error ?? "").slice(0, 200);
      console.error("vtxpag create failed", vtxStatus, errCode, errFields.join(","), errMsg);
      if (vtxStatus === 404 || errCode === "not_found" || errFields.includes("product")) {
        clearVtxPagProductCache();
      }
      if (vtxStatus === 401 || vtxStatus === 403) {
        return json(
          {
            error: `Credenciais da API rejeitadas pela vtxpag (${vtxStatus}). Confira FLUXA_API_KEY em Settings → Secrets.`,
          },
          424,
        );
      }
      if (vtxStatus === 404 || errCode === "not_found") {
        return json(
          {
            error: "Produto da vtxpag não encontrado ou fora do ar. Confira VTXPAG_PRODUCT_CODE no painel da vtxpag.",
          },
          424,
        );
      }
      const msg =
        vtxStatus === 400 || vtxStatus === 422
          ? formatVtxPagValidationError(vtxRaw)
          : "Não foi possível gerar o Pix agora. Tente novamente em instantes.";
      return json({ error: msg }, 424);
    }

    const vtxProvider: PaymentProvider = "vtxpag";
    const qrSvg = buildQrSvg(vtxTx.pixCode);
    registerLiberPayTransaction(vtxTx.transactionId, vtxTx.status, {
      provider: "vtxpag",
      code,
      email: parsed.data.customer.email,
      name: parsed.data.customer.name,
      amount,
      items: mappedOrderItems,
      sourceUrl: `${origin}/checkout`,
      twclid: parsed.data.tracking?.["twclid"],
    });
    recordOrder(vtxTx.transactionId, vtxTx.status);
    await sendTikTokEvent(
      readEnv("TIKTOK_ACCESS_TOKEN"),
      buildTikTokPayload("Purchase", `pix-${vtxTx.transactionId}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
    );
    return json({
      transaction: vtxTx.transactionId,
      code,
      amount,
      status: vtxTx.status,
      pix: vtxTx.pixCode,
      qrSvg,
      expiresAt: vtxTx.expiresAt,
      provider: vtxProvider,
    });
  }

  if (activeGateway.provider === "hidefy") {
    if (isCard) {
      return json(
        {
          error:
            "No momento o checkout está aceitando apenas Pix com aprovação imediata. Escolha Pix para finalizar seu pedido.",
        },
        424,
      );
    }

    const url = `${activeGateway.apiBaseUrl}/charges`;
    let hfStatus = 0;
    let hfRaw: any = {};
    try {
      // Docs: on 502/503 acquirer_unavailable, retry with a NEW Idempotency-Key because the previous key is bound to the failed charge.
      for (let attempt = 0; attempt < 2; attempt++) {
        const idempotencyKey = attempt === 0 ? code : `${code}-r${attempt}`;
        const body = hideFyPixBody(order, chargeInput, code, origin);
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            ...hideFyAuthHeaders(activeGateway, idempotencyKey),
          },
          body: JSON.stringify(body),
        });
        hfStatus = res.status;
        hfRaw = await res.json().catch(() => ({}));
        const errCode = String(hfRaw?.error?.code ?? "");
        if (hfStatus < 500 || (errCode && errCode !== "acquirer_unavailable" && errCode !== "internal")) {
          break;
        }
        if (attempt === 0) await new Promise((r) => setTimeout(r, 500));
      }
    } catch (err) {
      console.error("HideFy create error", err instanceof Error ? err.message : "");
      return json({ error: "Não foi possível gerar o Pix agora. Tente novamente em instantes." }, 424);
    }

    const hfCharge = hfStatus >= 200 && hfStatus < 300 ? parseHideFyChargeResponse(hfRaw) : null;
    if (!hfCharge) {
      const errCode = String(hfRaw?.error?.code ?? "");
      const errMsg = String(hfRaw?.error?.message ?? "").slice(0, 200);
      console.error("HideFy create failed", hfStatus, errCode, errMsg);
      if (hfStatus === 401 || hfStatus === 403) {
        return json(
          {
            error: `Credenciais da API rejeitadas pela HideFy (${hfStatus}${errCode ? ` · ${errCode}` : ""}). Confira HIDEFY_SECRET_KEY e as permissões (escopo transactions) no painel da HideFy.`,
          },
          424,
        );
      }
      const detailPaths = Array.isArray(hfRaw?.error?.details)
        ? (hfRaw.error.details as Array<{ path?: unknown }>)
            .map((d) => String(d?.path ?? "").trim())
            .filter((p) => /^[a-zA-Z0-9_.-]{1,60}$/.test(p))
            .slice(0, 5)
        : [];
      const safeTag = [errCode, detailPaths.join(", ")].filter(Boolean).join(" · ");
      const msg =
        hfStatus === 400 || hfStatus === 422
          ? safeTag
            ? `Não foi possível gerar o Pix (${safeTag}). Confira seus dados e tente novamente.`
            : "Não foi possível gerar o Pix. Confira seus dados e tente novamente."
          : "Não foi possível gerar o Pix agora. Tente novamente em instantes.";
      return json({ error: msg }, 424);
    }

    const hfProvider: PaymentProvider = "hidefy";
    const qrSvg = buildQrSvg(hfCharge.pixCode);
    registerLiberPayTransaction(hfCharge.transactionId, hfCharge.status, {
      provider: "hidefy",
      code,
      email: parsed.data.customer.email,
      name: parsed.data.customer.name,
      amount,
      items: mappedOrderItems,
      sourceUrl: `${origin}/checkout`,
      twclid: parsed.data.tracking?.["twclid"],
    });
    recordOrder(hfCharge.transactionId, hfCharge.status);
    await sendTikTokEvent(
      readEnv("TIKTOK_ACCESS_TOKEN"),
      buildTikTokPayload("Purchase", `pix-${hfCharge.transactionId}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
    );
    return json({
      transaction: hfCharge.transactionId,
      code,
      amount,
      status: hfCharge.status,
      pix: hfCharge.pixCode,
      qrSvg,
      expiresAt: hfCharge.expiresAt,
      ...(hfCharge.checkoutUrl ? { checkoutUrl: hfCharge.checkoutUrl } : {}),
      provider: hfProvider,
    });
  }

  if (activeGateway.provider === "liberpay") {
    if (isCard) {
      return json(
        {
          error:
            "No momento o checkout está aceitando apenas Pix com aprovação imediata. Escolha Pix para finalizar seu pedido.",
        },
        424,
      );
    }

    const url = `${activeGateway.apiBaseUrl}${activeGateway.pixCreatePath}`;

    let raw: any;
    let httpStatus = 0;
    try {
      // A LiberPay às vezes recusa a cobrança com 5xx (falha momentânea do adquirente deles).
      // Tentamos até 3 vezes, com um external_id novo a cada tentativa para não colidir com a cobrança que falhou.
      for (let attempt = 0; attempt < 3; attempt++) {
        // A LiberPay exige um token novo a cada requisição (token reutilizado volta 500).
        const authHeaders = await liberPayAuthHeaders(activeGateway);
        const body = liberPayPixBody(order, chargeInput, attempt === 0 ? code : `${code}-r${attempt}`, origin);
        const res = await fetch(url, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            accept: "application/json",
            ...authHeaders,
          },
          body: JSON.stringify(body),
        });
        httpStatus = res.status;
        raw = await res.json().catch(() => ({}));
        if (httpStatus < 500) break;
        console.error("LiberPay create retry", attempt + 1, httpStatus);
        if (attempt < 2) await new Promise((r) => setTimeout(r, 700));
      }
    } catch (err) {
      console.error("LiberPay create error", err instanceof Error ? err.message : "");
      const authStatus = Number((err as { status?: number } | null)?.status);
      if (authStatus === 401 || authStatus === 403) {
        return json(
          {
            error: `Credenciais da API rejeitadas pela LiberPay (${authStatus}). Confira LIBERPAY_CLIENT_ID, LIBERPAY_CLIENT_SECRET e o IP de origem autorizado na LiberPay (ou volte para VizzionPay no painel).`,
          },
          424,
        );
      }
      return json({ error: "Não foi possível gerar o Pix agora. Tente novamente em instantes." }, 424);
    }

    const parsedPix = httpStatus >= 200 && httpStatus < 300 ? parseLiberPayPixResponse(raw) : null;
    if (!parsedPix) {
      console.error("LiberPay create failed", httpStatus, String(raw?.errorCode ?? raw?.code ?? ""), String(raw?.message ?? raw?.error ?? "").slice(0, 200));
      if (httpStatus === 401 || httpStatus === 403) {
        return json(
          {
            error: `Credenciais da API rejeitadas pela LiberPay (${httpStatus}). Confira LIBERPAY_CLIENT_SECRET e IPs autorizados na LiberPay (ou volte para VizzionPay no painel).`,
          },
          424,
        );
      }
      const msg =
        httpStatus === 400 || httpStatus === 422
          ? "Não foi possível gerar o Pix. Confira seus dados e tente novamente."
          : "Não foi possível gerar o Pix agora. Tente novamente em instantes.";
      return json({ error: msg }, 424);
    }

    const provider: PaymentProvider = "liberpay";
    const qrSvg = buildQrSvg(parsedPix.pixCode);
    const pixScreenStatus = screenStatus(parsedPix.status);
    const orderItems = (order.products as { name: string; unit_price: number; quantity: number }[]).map((p) => ({
      name: p.name,
      quantity: p.quantity,
      price: p.unit_price / 100,
    }));
    registerLiberPayTransaction(parsedPix.transactionId, pixScreenStatus, {
      provider: "liberpay",
      code,
      email: parsed.data.customer.email,
      name: parsed.data.customer.name,
      amount,
      items: orderItems,
      sourceUrl: `${origin}/checkout`,
      twclid: parsed.data.tracking?.["twclid"],
    });
    recordOrder(parsedPix.transactionId, pixScreenStatus);
    // X Purchase só dispara quando o Pix é confirmado como pago (webhook / consulta de status), nunca na geração.
    await Promise.all([
      sendTikTokEvent(
        readEnv("TIKTOK_ACCESS_TOKEN"),
        buildTikTokPayload("Purchase", `pix-${parsedPix.transactionId}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
      ),
    ]);
    return json({
      transaction: parsedPix.transactionId,
      code,
      amount,
      status: pixScreenStatus,
      pix: parsedPix.pixCode,
      qrSvg,
      expiresAt: parsedPix.expiresAt,
      provider,
    });
  }

  if (activeGateway.provider === "syncpay") {
    if (isCard) {
      return json({ error: "No momento o checkout está aceitando apenas Pix. Escolha Pix para finalizar seu pedido." }, 424);
    }
    let spStatus = 0;
    let spRaw: any = {};
    try {
      const headers = { "content-type": "application/json", accept: "application/json", ...(await syncPayAuthHeaders(activeGateway)) };
      const res = await fetch(`${activeGateway.apiBaseUrl}/cash-in`, {
        method: "POST",
        headers,
        body: JSON.stringify(syncPayPixBody(order, chargeInput, code)),
      });
      spStatus = res.status;
      spRaw = await res.json().catch(() => ({}));
    } catch (err) {
      console.error("SyncPay create error", err instanceof Error ? err.message : "");
      return json({ error: "Não foi possível gerar o Pix agora. Tente novamente em instantes." }, 424);
    }
    const spPix = spStatus >= 200 && spStatus < 300 ? parseSyncPayPixResponse(spRaw) : null;
    if (!spPix) {
      console.error("SyncPay create failed", spStatus, String(spRaw?.error ?? spRaw?.code ?? ""), String(spRaw?.message ?? "").slice(0, 200));
      return json(
        {
          error:
            spStatus === 422
              ? "Não foi possível gerar o Pix. Confira seus dados e tente novamente."
              : "Não foi possível gerar o Pix agora. Tente novamente em instantes.",
        },
        424,
      );
    }
    const spProvider: PaymentProvider = "syncpay";
    const spItems = (order.products as { name: string; unit_price: number; quantity: number }[]).map((p) => ({
      name: p.name,
      quantity: p.quantity,
      price: p.unit_price / 100,
    }));
    registerLiberPayTransaction(spPix.transactionId, "PENDING", {
      provider: "syncpay",
      code,
      email: parsed.data.customer.email,
      name: parsed.data.customer.name,
      amount,
      items: spItems,
      sourceUrl: `${origin}/checkout`,
      twclid: parsed.data.tracking?.["twclid"],
    });
    recordOrder(spPix.transactionId, "PENDING");
    await sendTikTokEvent(
      readEnv("TIKTOK_ACCESS_TOKEN"),
      buildTikTokPayload("Purchase", `pix-${spPix.transactionId}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
    );
    return json({
      transaction: spPix.transactionId,
      code,
      amount,
      status: "PENDING",
      pix: spPix.pixCode,
      qrSvg: buildQrSvg(spPix.pixCode),
      expiresAt: null,
      provider: spProvider,
    });
  }

  const { publicKey, secretKey } = activeGateway;
  const callbackUrl = isPublicHttps
    ? `${origin}/api/public/vizzionpay-webhook?order=${encodeURIComponent(code)}`
    : undefined;
  const body = isCard && card
    ? cardReceiveBody(order, chargeInput, code, callbackUrl, card, parsed.data.installments, ip)
    : pixReceiveBody(order, chargeInput, code, callbackUrl);
  const fail = isCard
    ? "Não foi possível processar o cartão agora. Tente novamente em instantes ou pague com Pix."
    : "Não foi possível gerar o Pix agora. Tente novamente em instantes.";

  let data: any;
  let httpStatus = 0;
  try {
    const res = await fetch(`${VIZZIONPAY_API}/${isCard ? "card" : "pix"}/receive`, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json", ...vizzionHeaders(publicKey, secretKey) },
      body: JSON.stringify(body),
    });
    httpStatus = res.status;
    data = await res.json().catch(() => ({}));
  } catch (err) {
    console.error("VizzionPay create error", isCard ? "card" : "pix", err instanceof Error ? err.message : "");
    return json({ error: fail }, 424);
  }

  if (httpStatus < 200 || httpStatus >= 300 || !data?.transactionId) {
    const paths = Array.isArray(data?.details) ? data.details.map((d: any) => [].concat(d?.path ?? []).join(".")).join(",") : "";
    console.error("VizzionPay create failed", isCard ? "card" : "pix", httpStatus, String(data?.errorCode ?? ""), String(data?.message ?? "").slice(0, 200), paths);
    const noAcquirer = /adquirente dispon/i.test(String(data?.message ?? ""));
    if (isCard && noAcquirer) return json({ error: "O pagamento com cartão está indisponível no momento. Escolha Pix para finalizar seu pedido, com aprovação imediata." }, 424);
    if (httpStatus === 401 || httpStatus === 403) {
      const codeTag = /^[A-Z0-9_]{2,40}$/.test(String(data?.errorCode ?? "")) ? ` (${httpStatus} · ${data.errorCode})` : ` (${httpStatus})`;
      return json({ error: `Credenciais da API de pagamento rejeitadas pela VizzionPay${codeTag}. Atualize VIZZIONPAY_PUBLIC_KEY e VIZZIONPAY_SECRET_KEY em Settings → Secrets e verifique se a conta está ativa.` }, 424);
    }
    const msg = httpStatus === 400 || httpStatus === 422 ? (isCard ? "Confira os dados do cartão e tente novamente." : "Não foi possível gerar o Pix. Confira seus dados e tente novamente.") : fail;
    return json({ error: msg }, 424);
  }

  const transaction = String(data.transactionId);
  const provider: PaymentProvider = "vizzionpay";
  // Webhook-first status record (VizzionPay blocks frequent status polling).
  recordVizzionCreated(transaction, isCard && cardOutcome(data) === "PAID" ? "PAID" : "PENDING");

  if (isCard) {
    const outcome = cardOutcome(data);
    if (outcome === "PAID") {
      recordOrder(transaction, "PAID");
      await Promise.all([
        firePurchase(transaction),
        syncPaidOrderAndSendConfirmation({
          customerEmail: parsed.data.customer.email,
          customerName: parsed.data.customer.name,
          customerCity: address.city,
          customerState: address.state,
          orderCode: code,
          transactionId: transaction,
          amount,
          items: mappedOrderItems,
          method: "card",
        }),
        sendTikTokEvent(
          readEnv("TIKTOK_ACCESS_TOKEN"),
          buildTikTokPayload("Purchase", `card-${transaction}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
        ),
      ]);
      return json({ status: "PAID", code, amount, transaction, provider });
    }
    if (outcome === "NEEDS_3DS") {
      recordOrder(transaction, "PENDING");
      return json({ status: "PENDING_3DS", code, amount, transaction, provider, threeDS: { publicKey } });
    }
    if (outcome === "PENDING") {
      recordOrder(transaction, "PENDING");
      return json({ status: "PENDING", code, amount, transaction, provider });
    }
    console.error("VizzionPay card refused", String(data.status ?? ""), String(data.transactionStatus ?? ""));
    return json({ error: "Pagamento recusado pelo banco. Confira os dados, tente outro cartão ou pague com Pix." }, 402);
  }

  const pix = data.pix?.code;
  if (typeof pix !== "string" || !pix) return json({ error: "Não foi possível gerar o Pix agora. Tente novamente." }, 424);
  const qrSvg = buildQrSvg(pix);
  const pixScreenStatus = screenStatus(data.transactionStatus ?? data.status);
  recordOrder(transaction, pixScreenStatus);
  await Promise.all([
    sendTikTokEvent(
      readEnv("TIKTOK_ACCESS_TOKEN"),
      buildTikTokPayload("Purchase", `pix-${transaction}`, { currency: "BRL", value: amount, contents: tikTokContents }, `${origin}/checkout`, tikTokUser),
    ),
  ]);
  const expiresAt = typeof data.pix?.expiresAt === "string" ? data.pix.expiresAt : null;
  return json({ transaction, code, amount, status: pixScreenStatus, pix, qrSvg, expiresAt, provider });
}

// Transações registradas no mapa em memória: usa o gateway ativo (vtxpag / HideFy / SyncPay / LiberPay).
function activeTrackedProvider(): PaymentProvider {
  try {
    const cfg = getPaymentGatewayConfig(undefined, { overrideProvider: getRuntimePaymentProviderOverride() });
    if (cfg?.provider === "vtxpag" || cfg?.provider === "hidefy" || cfg?.provider === "syncpay" || cfg?.provider === "liberpay") {
      return cfg.provider;
    }
  } catch {
    /* cai no padrão */
  }
  return "liberpay";
}

// Consulta a VizzionPay (respeitando o limite de consultas) e, se o Pix/cartão estiver pago, grava o pedido,
// manda o e-mail e envia a Compra para o X pelo servidor. Usada pela tela do cliente (consulta de status) e
// pelo webhook — assim a venda é registrada mesmo quando o cliente paga no app do banco e fecha a página.
export async function confirmVizzionTransaction(
  id: string,
  gateway: VizzionPayConfig,
  origin: string,
  browser: { twclid?: string | undefined; ip?: string | undefined; ua?: string | undefined } = {},
): Promise<ScreenStatus> {
  const step = vizzionNextStep(id);
  if ("answer" in step) return step.answer;
  const res = await fetch(`${VIZZIONPAY_API}/transactions?id=${encodeURIComponent(id)}`, {
    headers: { accept: "application/json", ...vizzionHeaders(gateway.publicKey, gateway.secretKey) },
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 429 || data?.error?.code === "TOO_MANY_REQUESTS" || !res.ok) {
    markVizzionChecked(id, null);
    if (res.status === 404) throw Object.assign(new Error("not found"), { status: 404 });
    return "PENDING";
  }
  const t = Array.isArray(data) ? data[0] : data?.data && typeof data.data === "object" ? data.data : data;
  const status = markVizzionChecked(id, screenStatus(t?.status) as ScreenStatus);
  if (status !== "PENDING") markAttributedOrderStatus(id, status);
  if (status !== "PAID") return status;

  const meta = (t?.metadata && typeof t.metadata === "object" ? t.metadata : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);
  const metaTw = str(meta["twclid"]);
  const value = Number(t?.amount);
  const products = (Array.isArray(t?.products) ? t.products : []).slice(0, 30);
  const items = products.map((p: any) => ({
    name: String(p?.name ?? "Crocá").slice(0, 120),
    quantity: Number(p?.quantity) || 1,
    price: Number(p?.price) || 0,
  }));
  const email = str(t?.client?.email);
  await Promise.all([
    syncPaidOrderAndSendConfirmation({
      customerEmail: email ?? "",
      customerName: str(t?.client?.name),
      orderCode: String(t?.identifier ?? meta["orderId"] ?? id).slice(0, 40),
      transactionId: id,
      amount: Number.isFinite(value) ? value : 0,
      items,
      method: t?.card || t?.paymentMethod === "CREDIT_CARD" ? "card" : "pix",
    }),
    sendXPurchase({
      conversionId: id,
      value: Number.isFinite(value) && value > 0 ? value : 0,
      contents: products.map((p: any, n: number) => ({
        id: String(p?.id ?? `item-${n + 1}`).slice(0, 80),
        name: String(p?.name ?? "Crocá").slice(0, 120),
        price: Number(p?.price) || 0,
        quantity: Number(p?.quantity) || 1,
      })),
      sourceUrl: `${origin}/checkout`,
      identifiers: {
        twclid: browser.twclid || (metaTw && /^[A-Za-z0-9_-]{1,200}$/.test(metaTw) ? metaTw : undefined),
        email,
        phone: str(t?.client?.phone),
        ip: browser.ip || str(meta["ip"]),
        userAgent: browser.ua || str(meta["ua"]),
      },
    }),
  ]);
  return status;
}

// Chamado pelo webhook da VizzionPay: confirma na própria VizzionPay e registra a venda (pedido, e-mail e
// Compra no X) sem depender da tela do cliente estar aberta. Nunca lança erro.
export async function confirmVizzionFromWebhook(id: string, origin: string): Promise<void> {
  try {
    const gateway = getProviderConfig("vizzionpay");
    if (!gateway || gateway.provider !== "vizzionpay") return;
    await confirmVizzionTransaction(id, gateway, origin);
  } catch (err) {
    console.error("VizzionPay webhook confirm error", err instanceof Error ? err.message : "");
  }
}

async function handlePaymentStatusGet(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  if (!/^[A-Za-z0-9_-]{4,80}$/.test(id)) return json({ error: "Pedido inválido." }, 400);

  const trackedEntry = getTrackedLiberPayOrder(id);
  const requestedProvider =
    parseProviderParam(url.searchParams.get("provider")) ??
    (trackedEntry ? (trackedEntry.provider ?? activeTrackedProvider()) : null);

  let gateway: PaymentGatewayConfig | null = null;
  try {
    gateway = requestedProvider
      ? getProviderConfig(requestedProvider)
      : getPaymentGatewayConfig(undefined, { overrideProvider: getRuntimePaymentProviderOverride() });
  } catch {
    return json({ error: "Pagamentos indisponíveis." }, 503);
  }

  if (!gateway) return json({ error: "Pagamentos indisponíveis." }, 503);

  const tw = url.searchParams.get("tw") || "";
  const validTw = /^[A-Za-z0-9_-]{1,200}$/.test(tw) ? tw : undefined;
  const clientIp =
    ((request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim().slice(0, 45)) ||
    undefined;
  const userAgent = request.headers.get("user-agent") || undefined;

  try {
    if (gateway.provider === "vtxpag") {
      const fireVtxPagPaidSideEffects = async (rawTx?: Record<string, unknown>) => {
        const trackedOrder = getTrackedLiberPayOrder(id);
        const cust =
          rawTx?.["customer"] && typeof rawTx["customer"] === "object"
            ? (rawTx["customer"] as Record<string, unknown>)
            : undefined;
        const email =
          trackedOrder?.email ||
          (typeof cust?.["email"] === "string" ? cust["email"].trim() : "");
        const name =
          trackedOrder?.name ||
          (typeof cust?.["name"] === "string" ? cust["name"].trim() : undefined);
        const phone = typeof cust?.["phone"] === "string" ? cust["phone"].trim() : undefined;
        const rawCents = Number(rawTx?.["amount_cents"] ?? rawTx?.["total_cents"]);
        const amount =
          trackedOrder?.amount ??
          (Number.isFinite(rawCents) && rawCents > 0 ? rawCents / 100 : 0);
        const code = trackedOrder?.code || String(rawTx?.["external_id"] ?? id).slice(0, 40);
        const items = trackedOrder?.items ?? [];

        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: email,
            customerName: name,
            customerPhone: phone,
            orderCode: code,
            transactionId: id,
            amount,
            items,
            method: "pix",
          }),
          sendXPurchase({
            conversionId: id,
            value: Number.isFinite(amount) && amount > 0 ? amount : 0,
            contents: [],
            sourceUrl: trackedOrder?.sourceUrl || `${url.origin}/checkout`,
            identifiers: {
              twclid: validTw || trackedOrder?.twclid,
              email: email || undefined,
              phone,
              ip: clientIp,
              userAgent,
            },
          }),
        ]);
      };

      const tracked = getTrackedLiberPayStatus(id);
      if (tracked && tracked !== "PENDING") {
        markAttributedOrderStatus(id, tracked);
        if (tracked === "PAID") {
          await fireVtxPagPaidSideEffects();
        }
        return json({ status: tracked });
      }

      const res = await fetch(vtxPagTransactionUrl(gateway, id, true), {
        headers: vtxPagAuthHeaders(gateway),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) return json({ status: tracked ?? "PENDING" });
      if (!res.ok) {
        if (tracked) return json({ status: tracked });
        return json({ error: "Não encontrado." }, res.status === 404 ? 404 : 424);
      }

      const incoming = parseVtxPagStatusResponse(data);
      const effectiveStatus = shouldApplyVtxPagStatusTransition(tracked, incoming) ? incoming : (tracked ?? incoming);
      registerLiberPayTransaction(id, effectiveStatus, { provider: "vtxpag" });
      if (effectiveStatus !== "PENDING") {
        markAttributedOrderStatus(id, effectiveStatus);
      }
      if (effectiveStatus === "PAID") {
        await fireVtxPagPaidSideEffects(data && typeof data === "object" ? (data as Record<string, unknown>) : undefined);
      }
      return json({ status: effectiveStatus });
    }

    if (gateway.provider === "hidefy") {
      const fireHideFyPaidSideEffects = async (rawCharge?: Record<string, unknown>) => {
        const trackedOrder = getTrackedLiberPayOrder(id);
        const cust =
          rawCharge?.["customer"] && typeof rawCharge["customer"] === "object"
            ? (rawCharge["customer"] as Record<string, unknown>)
            : undefined;
        const trackObj =
          rawCharge?.["track"] && typeof rawCharge["track"] === "object"
            ? (rawCharge["track"] as Record<string, unknown>)
            : undefined;
        const email =
          trackedOrder?.email ||
          (typeof cust?.["email"] === "string" ? cust["email"].trim() : "");
        const name =
          trackedOrder?.name ||
          (typeof cust?.["name"] === "string" ? cust["name"].trim() : undefined);
        const phone = typeof cust?.["phone"] === "string" ? cust["phone"].trim() : undefined;
        const rawAmountCents = Number(rawCharge?.["amount_cents"]);
        const amount =
          trackedOrder?.amount ??
          (Number.isFinite(rawAmountCents) && rawAmountCents > 0 ? rawAmountCents / 100 : 0);
        const code = trackedOrder?.code || String(rawCharge?.["external_id"] ?? id).slice(0, 40);
        const rawItems = Array.isArray(rawCharge?.["items"]) ? (rawCharge["items"] as any[]).slice(0, 30) : [];
        const items =
          trackedOrder?.items && trackedOrder.items.length > 0
            ? trackedOrder.items
            : rawItems.map((it) => ({
                name: String(it?.name ?? "Crocá").slice(0, 120),
                quantity: Number(it?.quantity) || 1,
                price: Number.isFinite(Number(it?.unit_price_cents)) ? Number(it.unit_price_cents) / 100 : 0,
              }));
        const rawTw = typeof trackObj?.["twclid"] === "string" ? trackObj["twclid"].trim() : undefined;
        const safeTw = validTw || trackedOrder?.twclid || (rawTw && /^[A-Za-z0-9_-]{1,200}$/.test(rawTw) ? rawTw : undefined);
        const rawIp = typeof rawCharge?.["client_ip"] === "string" ? rawCharge["client_ip"].trim().slice(0, 45) : undefined;
        const rawUa = typeof rawCharge?.["client_ua"] === "string" ? rawCharge["client_ua"].trim().slice(0, 300) : undefined;

        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: email,
            customerName: name,
            customerPhone: phone,
            orderCode: code,
            transactionId: id,
            amount,
            items,
            method: "pix",
          }),
          sendXPurchase({
            conversionId: id,
            value: Number.isFinite(amount) && amount > 0 ? amount : 0,
            contents: rawItems.map((it, idx) => ({
              id: String(it?.id ?? `item-${idx + 1}`).slice(0, 80),
              name: String(it?.name ?? "Crocá").slice(0, 120),
              price: Number.isFinite(Number(it?.unit_price_cents)) ? Number(it.unit_price_cents) / 100 : 0,
              quantity: Number(it?.quantity) || 1,
            })),
            sourceUrl: trackedOrder?.sourceUrl || `${url.origin}/checkout`,
            identifiers: {
              twclid: safeTw,
              email: email || undefined,
              phone,
              ip: clientIp || rawIp,
              userAgent: userAgent || rawUa,
            },
          }),
        ]);
      };

      const tracked = getTrackedLiberPayStatus(id);
      if (tracked && tracked !== "PENDING") {
        markAttributedOrderStatus(id, tracked);
        if (tracked === "PAID") {
          await fireHideFyPaidSideEffects();
        }
        return json({ status: tracked });
      }

      // HideFy docs: GET /api/v1/charges/{id} is the authenticated source of truth (120 req/min).
      const res = await fetch(hideFyChargeUrl(gateway, id), {
        headers: hideFyAuthHeaders(gateway),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) return json({ status: tracked ?? "PENDING" });
      if (!res.ok) {
        if (tracked) return json({ status: tracked });
        return json({ error: "Não encontrado." }, res.status === 404 ? 404 : 424);
      }

      const incoming = parseHideFyStatusResponse(data);
      const effectiveStatus = shouldApplyHideFyStatusTransition(tracked, incoming) ? incoming : (tracked ?? incoming);
      registerLiberPayTransaction(id, effectiveStatus);
      if (effectiveStatus !== "PENDING") {
        markAttributedOrderStatus(id, effectiveStatus);
      }
      if (effectiveStatus === "PAID") {
        await fireHideFyPaidSideEffects(data && typeof data === "object" ? (data as Record<string, unknown>) : undefined);
      }
      return json({ status: effectiveStatus });
    }

    if (gateway.provider === "liberpay") {
      const fireLiberPayPaidSideEffects = async (rawData?: Record<string, unknown>) => {
        const trackedOrder = getTrackedLiberPayOrder(id);
        const email =
          trackedOrder?.email ||
          (typeof (rawData?.["payer"] as Record<string, unknown> | undefined)?.["email"] === "string"
            ? String((rawData?.["payer"] as Record<string, unknown>)["email"])
            : "");
        const name =
          trackedOrder?.name ||
          (typeof (rawData?.["payer"] as Record<string, unknown> | undefined)?.["name"] === "string"
            ? String((rawData?.["payer"] as Record<string, unknown>)["name"])
            : undefined);
        const amount =
          trackedOrder?.amount ??
          (Number.isFinite(Number(rawData?.["amount"])) ? Number(rawData?.["amount"]) : 0);
        const code = trackedOrder?.code || String(rawData?.["external_id"] ?? id).slice(0, 40);
        const items = trackedOrder?.items ?? [];

        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: email,
            customerName: name,
            orderCode: code,
            transactionId: id,
            amount,
            items,
            method: "pix",
          }),
          sendXPurchase({
            conversionId: id,
            value: Number.isFinite(amount) && amount > 0 ? amount : 0,
            contents: [],
            sourceUrl: trackedOrder?.sourceUrl || `${url.origin}/checkout`,
            identifiers: {
              twclid: validTw || trackedOrder?.twclid,
              email: email || undefined,
              ip: clientIp,
              userAgent,
            },
          }),
        ]);
      };

      const tracked = getTrackedLiberPayStatus(id);
      if (tracked && tracked !== "PENDING") {
        markAttributedOrderStatus(id, tracked);
        if (tracked === "PAID") {
          await fireLiberPayPaidSideEffects();
        }
        return json({ status: tracked });
      }

      let statusHeaders: Record<string, string>;
      try {
        statusHeaders = await liberPayAuthHeaders(gateway);
      } catch {
        return json({ status: tracked ?? "PENDING" });
      }
      const res = await fetch(liberPayStatusUrl(gateway, id), {
        headers: { accept: "application/json", ...statusHeaders },
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 429) return json({ status: "PENDING" });
      if (!res.ok) {
        if (tracked) return json({ status: tracked });
        return json({ error: "Não encontrado." }, res.status === 404 ? 404 : 424);
      }
      const status = parseLiberPayStatusResponse(data);
      registerLiberPayTransaction(id, status);
      if (status !== "PENDING") {
        markAttributedOrderStatus(id, status);
      }
      if (status === "PAID") {
        const inner =
          data && typeof data === "object"
            ? ((data as Record<string, unknown>)["data"] as Record<string, unknown> | undefined) ??
              (data as Record<string, unknown>)
            : undefined;
        await fireLiberPayPaidSideEffects(inner);
      }
      return json({ status });
    }

    if (gateway.provider === "syncpay") {
      const spTracked = getTrackedLiberPayStatus(id);
      const spOrder = getTrackedLiberPayOrder(id);
      const fireSyncPaid = async () => {
        const amt = spOrder?.amount ?? 0;
        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: spOrder?.email || "",
            customerName: spOrder?.name,
            orderCode: spOrder?.code || id.slice(0, 40),
            transactionId: id,
            amount: amt,
            items: spOrder?.items ?? [],
            method: "pix",
          }),
          sendXPurchase({
            conversionId: id,
            value: amt > 0 ? amt : 0,
            contents: [],
            sourceUrl: spOrder?.sourceUrl || `${url.origin}/checkout`,
            identifiers: { twclid: validTw || spOrder?.twclid, email: spOrder?.email || undefined, ip: clientIp, userAgent },
          }),
        ]);
      };
      if (spTracked && spTracked !== "PENDING") {
        markAttributedOrderStatus(id, spTracked);
        if (spTracked === "PAID") await fireSyncPaid();
        return json({ status: spTracked });
      }
      // A SyncPay limita a 5 consultas por transação; o webhook é o caminho principal.
      if (!allowSyncPayStatusPoll(id)) return json({ status: spTracked ?? "PENDING" });
      try {
        const res = await fetch(`${gateway.apiBaseUrl}/transaction/${encodeURIComponent(id)}`, {
          headers: { accept: "application/json", ...(await syncPayAuthHeaders(gateway)) },
        });
        if (!res.ok) return json({ status: spTracked ?? "PENDING" });
        const st = parseSyncPayStatusResponse(await res.json().catch(() => ({})));
        registerLiberPayTransaction(id, st);
        if (st !== "PENDING") markAttributedOrderStatus(id, st);
        if (st === "PAID") await fireSyncPaid();
        return json({ status: st });
      } catch {
        return json({ status: spTracked ?? "PENDING" });
      }
    }

    // VizzionPay: answer from the webhook/cache; query only to confirm a webhook or on a slow, capped
    // schedule (VizzionPay blocks frequent polling). Paid side effects run once, on the confirming query.
    const status = await confirmVizzionTransaction(id, gateway, url.origin, { twclid: validTw, ip: clientIp, ua: userAgent });
    return json({ status });
  } catch (err) {
    if ((err as { status?: number } | null)?.status === 404) return json({ error: "Não encontrado." }, 404);
    return json({ error: "Tente novamente." }, 424);
  }
}

async function handleLiberPayWebhookPost(request: Request): Promise<Response> {
  const deliveryId = request.headers.get("x-liberpay-delivery-id")?.trim().slice(0, 120) || null;
  const headerEvent = request.headers.get("x-liberpay-event")?.trim().slice(0, 80) || "";

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return okText();
  }

  const parsed = WebhookPayload.safeParse(raw);
  if (!parsed.success) return okText();

  const eventName = parsed.data.event || headerEvent;
  const txId = parsed.data.data?.transaction_id || parsed.data.data?.transactionId || "";
  if (!eventName || !txId || !/^[A-Za-z0-9_-]{4,120}$/.test(txId)) {
    return okText();
  }

  const mapped = mapLiberPayWebhookEventToStatus(eventName, parsed.data.data?.status);
  if (!mapped) return okText();

  const outcome = recordLiberPayWebhookDelivery(deliveryId, txId, mapped);
  if (outcome.updated && mapped !== "PENDING") {
    markAttributedOrderStatus(txId, mapped);
    if (mapped === "PAID") {
      const tracked = getTrackedLiberPayOrder(txId);
      if (tracked) {
        const amount = tracked.amount ?? parsed.data.data?.amount ?? 0;
        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: tracked.email || "",
            customerName: tracked.name,
            orderCode: tracked.code || txId.slice(0, 40),
            transactionId: txId,
            amount,
            items: tracked.items ?? [],
            method: "pix",
          }),
          sendXPurchase({
            conversionId: txId,
            value: Number.isFinite(amount) && amount > 0 ? amount : 0,
            contents: [],
            sourceUrl: tracked.sourceUrl || `${new URL(request.url).origin}/checkout`,
            identifiers: {
              twclid: tracked.twclid,
              email: tracked.email || undefined,
            },
          }),
        ]);
      }
    }
  }

  return okText();
}

async function handleSyncPayWebhookPost(request: Request): Promise<Response> {
  const secret = readEnv("SYNCPAY_WEBHOOK_SECRET");
  const rawBody = await request.text().catch(() => "");
  if (!secret || !verifySyncPaySignature(request.headers.get("x-syncpay-signature"), rawBody, secret)) {
    return new Response("invalid signature", { status: 401 });
  }
  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return okText();
  }
  const tx = body?.transaction ?? {};
  const txId = String(tx.reference_id ?? "");
  if (!/^[A-Za-z0-9_-]{4,120}$/.test(txId)) return okText();
  const mapped = mapSyncPayStatus(tx.status);
  const outcome = recordLiberPayWebhookDelivery(typeof body?.event_id === "string" ? `sp-${body.event_id}`.slice(0, 120) : null, txId, mapped);
  if (outcome.updated && mapped !== "PENDING") {
    markAttributedOrderStatus(txId, mapped);
    if (mapped === "PAID") {
      const tracked = getTrackedLiberPayOrder(txId);
      if (tracked) {
        const amount = tracked.amount ?? Number(tx.amount) ?? 0;
        await Promise.all([
          syncPaidOrderAndSendConfirmation({
            customerEmail: tracked.email || "",
            customerName: tracked.name,
            orderCode: tracked.code || txId.slice(0, 40),
            transactionId: txId,
            amount,
            items: tracked.items ?? [],
            method: "pix",
          }),
          sendXPurchase({
            conversionId: txId,
            value: Number.isFinite(amount) && amount > 0 ? amount : 0,
            contents: [],
            sourceUrl: tracked.sourceUrl || `${new URL(request.url).origin}/checkout`,
            identifiers: { twclid: tracked.twclid, email: tracked.email || undefined },
          }),
        ]);
      }
    }
  }
  return okText();
}

async function handleHideFyWebhookPost(request: Request): Promise<Response> {
  const secret = readEnv("HIDEFY_WEBHOOK_SECRET");
  const rawBody = await request.text().catch(() => "");
  if (!secret || !verifyHideFySignature(request.headers.get("x-hidefy-signature"), rawBody, secret)) {
    return new Response("invalid signature", { status: 401 });
  }

  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return okText();
  }

  const deliveryId =
    request.headers.get("x-hidefy-delivery-id")?.trim().slice(0, 120) ||
    (typeof body?.id === "string" ? body.id.trim().slice(0, 120) : null);
  if (!claimHideFyDeliveryId(deliveryId)) {
    return okText();
  }

  const eventType =
    request.headers.get("x-hidefy-event")?.trim().slice(0, 80) ||
    (typeof body?.type === "string" ? body.type.trim().slice(0, 80) : "");
  const charge = body?.data && typeof body.data === "object" ? (body.data as Record<string, unknown>) : null;
  const mapped = mapHideFyWebhookEventToStatus(eventType, charge?.["status"]);
  if (!mapped || !charge) return okText();

  const txId = typeof charge["id"] === "string" ? charge["id"].trim() : "";
  if (!/^[A-Za-z0-9_-]{4,120}$/.test(txId)) return okText();

  const currentStatus = getTrackedLiberPayStatus(txId);
  if (!shouldApplyHideFyStatusTransition(currentStatus, mapped, eventType)) {
    return okText();
  }

  const tracked = getTrackedLiberPayOrder(txId);
  const cust =
    charge["customer"] && typeof charge["customer"] === "object"
      ? (charge["customer"] as Record<string, unknown>)
      : undefined;
  const trackObj =
    charge["track"] && typeof charge["track"] === "object"
      ? (charge["track"] as Record<string, unknown>)
      : undefined;
  const rawAmountCents = Number(charge["amount_cents"]);
  const amount =
    tracked?.amount ??
    (Number.isFinite(rawAmountCents) && rawAmountCents > 0 ? rawAmountCents / 100 : 0);
  const email = tracked?.email || (typeof cust?.["email"] === "string" ? cust["email"].trim() : "");
  const name = tracked?.name || (typeof cust?.["name"] === "string" ? cust["name"].trim() : undefined);
  const phone = typeof cust?.["phone"] === "string" ? cust["phone"].trim() : undefined;
  const code = tracked?.code || String(charge["external_id"] ?? txId).slice(0, 40);
  const rawItems = Array.isArray(charge["items"]) ? (charge["items"] as any[]).slice(0, 30) : [];
  const items =
    tracked?.items && tracked.items.length > 0
      ? tracked.items
      : rawItems.map((it) => ({
          name: String(it?.name ?? "Crocá").slice(0, 120),
          quantity: Number(it?.quantity) || 1,
          price: Number.isFinite(Number(it?.unit_price_cents)) ? Number(it.unit_price_cents) / 100 : 0,
        }));
  const rawTw = typeof trackObj?.["twclid"] === "string" ? trackObj["twclid"].trim() : undefined;
  const safeTw = tracked?.twclid || (rawTw && /^[A-Za-z0-9_-]{1,200}$/.test(rawTw) ? rawTw : undefined);
  const clientIp = typeof charge["client_ip"] === "string" ? charge["client_ip"].trim().slice(0, 45) : undefined;
  const clientUa = typeof charge["client_ua"] === "string" ? charge["client_ua"].trim().slice(0, 300) : undefined;

  registerLiberPayTransaction(txId, mapped, {
    code,
    email,
    name,
    amount,
    items,
    sourceUrl: tracked?.sourceUrl || `${new URL(request.url).origin}/checkout`,
    twclid: safeTw,
  });

  if (mapped !== "PENDING") {
    markAttributedOrderStatus(txId, mapped);
  }

  if (mapped === "PAID") {
    await Promise.all([
      syncPaidOrderAndSendConfirmation({
        customerEmail: email,
        customerName: name,
        customerPhone: phone,
        orderCode: code,
        transactionId: txId,
        amount,
        items,
        method: "pix",
      }),
      sendXPurchase({
        conversionId: txId,
        value: Number.isFinite(amount) && amount > 0 ? amount : 0,
        contents: rawItems.map((it, idx) => ({
          id: String(it?.id ?? `item-${idx + 1}`).slice(0, 80),
          name: String(it?.name ?? "Crocá").slice(0, 120),
          price: Number.isFinite(Number(it?.unit_price_cents)) ? Number(it.unit_price_cents) / 100 : 0,
          quantity: Number(it?.quantity) || 1,
        })),
        sourceUrl: tracked?.sourceUrl || `${new URL(request.url).origin}/checkout`,
        identifiers: {
          twclid: safeTw,
          email: email || undefined,
          phone,
          ip: clientIp,
          userAgent: clientUa,
        },
      }),
    ]);
  }

  return okText();
}

async function handleVtxPagWebhookPost(request: Request): Promise<Response> {
  const secret = readEnv("VTXPAG_WEBHOOK_SECRET") || readEnv("FLUXA_WEBHOOK_SECRET");
  const rawBody = await request.text().catch(() => "");
  if (
    !secret ||
    !verifyVtxPagSignature(
      request.headers.get("x-vtxpag-signature"),
      request.headers.get("x-vtxpag-timestamp"),
      rawBody,
      secret,
    )
  ) {
    return new Response("invalid signature", { status: 401 });
  }

  let body: any;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return okText();
  }

  const deliveryId = request.headers.get("x-vtxpag-delivery")?.trim().slice(0, 120) || null;
  if (!claimVtxPagDeliveryId(deliveryId)) {
    return okText();
  }

  const eventType =
    request.headers.get("x-vtxpag-event")?.trim().slice(0, 80) ||
    (typeof body?.event === "string" ? body.event.trim().slice(0, 80) : "") ||
    (typeof body?.type === "string" ? body.type.trim().slice(0, 80) : "");
  const payload =
    body?.data && typeof body.data === "object"
      ? (body.data as Record<string, unknown>)
      : body?.transaction && typeof body.transaction === "object"
        ? (body.transaction as Record<string, unknown>)
        : body && typeof body === "object"
          ? (body as Record<string, unknown>)
          : null;

  const mapped = mapVtxPagWebhookEventToStatus(eventType, payload?.["status"]);
  if (!mapped || !payload) return okText();

  const rawId = payload["id"] ?? payload["transaction_id"];
  const txId = typeof rawId === "string" ? rawId.trim() : "";
  if (!/^[A-Za-z0-9_-]{4,120}$/.test(txId)) return okText();

  const currentStatus = getTrackedLiberPayStatus(txId);
  if (!shouldApplyVtxPagStatusTransition(currentStatus, mapped, eventType)) {
    return okText();
  }

  const tracked = getTrackedLiberPayOrder(txId);
  const cust =
    payload["customer"] && typeof payload["customer"] === "object"
      ? (payload["customer"] as Record<string, unknown>)
      : undefined;
  const rawReais = Number(payload["amount"] ?? payload["total"]);
  const rawCents = Number(payload["amount_cents"] ?? payload["total_cents"]);
  const amount =
    tracked?.amount ??
    (Number.isFinite(rawReais) && rawReais > 0
      ? rawReais
      : Number.isFinite(rawCents) && rawCents > 0
        ? rawCents / 100
        : 0);
  const email = tracked?.email || (typeof cust?.["email"] === "string" ? cust["email"].trim() : "");
  const name = tracked?.name || (typeof cust?.["name"] === "string" ? cust["name"].trim() : undefined);
  const phone = typeof cust?.["phone"] === "string" ? cust["phone"].trim() : undefined;
  const code = tracked?.code || String(payload["external_id"] ?? txId).slice(0, 40);
  const items = tracked?.items ?? [];

  registerLiberPayTransaction(txId, mapped, {
    provider: "vtxpag",
    code,
    email,
    name,
    amount,
    items,
    sourceUrl: tracked?.sourceUrl || `${new URL(request.url).origin}/checkout`,
    twclid: tracked?.twclid,
  });

  if (mapped !== "PENDING") {
    markAttributedOrderStatus(txId, mapped);
  }

  if (mapped === "PAID") {
    await Promise.all([
      syncPaidOrderAndSendConfirmation({
        customerEmail: email,
        customerName: name,
        customerPhone: phone,
        orderCode: code,
        transactionId: txId,
        amount,
        items,
        method: "pix",
      }),
      sendXPurchase({
        conversionId: txId,
        value: Number.isFinite(amount) && amount > 0 ? amount : 0,
        contents: [],
        sourceUrl: tracked?.sourceUrl || `${new URL(request.url).origin}/checkout`,
        identifiers: {
          twclid: tracked?.twclid,
          email: email || undefined,
          phone,
        },
      }),
    ]);
  }

  return okText();
}

export async function handlePaymentRouter(request: Request): Promise<Response | null> {
  const pathname = new URL(request.url).pathname;
  if (pathname === "/api/public/payment") {
    if (request.method === "GET") return handlePaymentGet();
    if (request.method === "POST") return handlePaymentPost(request);
    return null;
  }
  if (pathname === "/api/public/payment-status" && request.method === "GET") {
    return handlePaymentStatusGet(request);
  }
  if (pathname === "/api/public/vtxpag-webhook" && request.method === "POST") {
    return handleVtxPagWebhookPost(request);
  }
  if (pathname === "/api/public/hidefy-webhook" && request.method === "POST") {
    return handleHideFyWebhookPost(request);
  }
  if (pathname === "/api/public/syncpay-webhook" && request.method === "POST") {
    return handleSyncPayWebhookPost(request);
  }
  if (pathname === "/api/public/liberpay-webhook" && request.method === "POST") {
    return handleLiberPayWebhookPost(request);
  }
  return null;
}
