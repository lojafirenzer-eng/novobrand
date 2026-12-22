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
  registerLiberPayTransaction,
} from "@/lib/liberpay";
import {
  getPaymentGatewayConfig,
  type PaymentGatewayConfig,
  type PaymentProvider,
} from "@/lib/payment-config";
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
import { readEnv } from "@/lib/recovery/edge-crypto";
import { markAttributedOrderStatus, recordAttributedOrder, redeemRecoveryToken, validateRecoveryToken } from "@/lib/recovery/store";
import type { RecoveryCycleId } from "@/lib/recovery/types";
// @ts-expect-error plain browser module without type declarations
import { buildOrder, isSellableKit, isValidCpf, isValidPhone, isValidCep, normalizeCoupon, MAX_INSTALLMENTS, MAX_ORDER_VALUE } from "../../public/cart/cart-core.js";

// Centralized server-side payment router (vtxpag only):
//   - GET / POST /api/public/payment
//   - GET /api/public/payment-status
//   - POST /api/public/vtxpag-webhook
// Legacy gateways (HideFy, SyncPay, LiberPay, VizzionPay) are disabled and return 410.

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

async function syncPaidOrderAndSendConfirmation(params: {
  orderCode: string;
  transactionId: string;
  customerEmail: string;
  customerName?: string | undefined;
  customerPhone?: string | undefined;
  amount: number;
  items: { name: string; quantity: number; price: number }[];
  method: "pix" | "card";
}): Promise<void> {
  try {
    const now = Date.now();
    if (!isSupabaseConfigured()) {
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
  return json({ cardEnabled: false, xCompraServidor: Boolean(readEnv("X_PIXEL_TOKEN")) });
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

  if (isCard) {
    return json(
      {
        error:
          "No momento o checkout está aceitando apenas Pix com aprovação imediata. Escolha Pix para finalizar seu pedido.",
      },
      424,
    );
  }

  let validatedRecovery: Extract<ReturnType<typeof validateRecoveryToken>, { valid: true }> | null = null;
  if (recovery?.token) {
    const check = validateRecoveryToken({ token: recovery.token, items, method });
    if (check.valid) validatedRecovery = check;
  }

  const effectiveCoupon = validatedRecovery ? null : normalizeCoupon(coupon);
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
    activeGateway = getPaymentGatewayConfig();
  } catch (err) {
    console.error("Payment gateway config invalid", err instanceof Error ? err.message : "");
    return json({ error: "Configuração do gateway de pagamento inválida. Revise as variáveis de ambiente." }, 503);
  }

  if (!activeGateway || activeGateway.provider !== "vtxpag") {
    const hasPublicKeyOnly = Boolean(
      readEnv("VTXPAG_PUBLIC_KEY")?.trim() ||
        readEnv("FLUXA_PUBLIC_KEY")?.trim() ||
        readEnv("PUBLIC_KEY")?.trim(),
    );
    return json(
      {
        error: hasPublicKeyOnly
          ? "A API da vtxpag não usa chave pública — cadastre a chave secreta (sk_...) na variável FLUXA_API_KEY e faça um Redeploy."
          : "Os pagamentos via vtxpag estão sendo configurados (configure a chave secreta sk_... em FLUXA_API_KEY nas variáveis de ambiente e faça Redeploy).",
      },
      503,
    );
  }

  if (/^pk_/i.test(activeGateway.apiKey)) {
    return json(
      {
        error:
          "Você cadastrou uma chave pública (pk_...) em FLUXA_API_KEY. A API da vtxpag exige a chave secreta (sk_...).",
      },
      424,
    );
  }

  const code = "PS" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();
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
    // On 502 acquirer_error or pix_error, retry once with a fresh external_id to avoid 409 duplicate_external_id.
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

async function handlePaymentStatusGet(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const id = url.searchParams.get("id") || "";
  if (!/^[A-Za-z0-9_-]{4,80}$/.test(id)) return json({ error: "Pedido inválido." }, 400);

  let gateway: PaymentGatewayConfig | null = null;
  try {
    gateway = getPaymentGatewayConfig();
  } catch {
    return json({ error: "Pagamentos indisponíveis." }, 503);
  }

  if (!gateway || gateway.provider !== "vtxpag") return json({ error: "Pagamentos indisponíveis." }, 503);

  const tw = url.searchParams.get("tw") || "";
  const validTw = /^[A-Za-z0-9_-]{1,200}$/.test(tw) ? tw : undefined;
  const clientIp =
    ((request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim().slice(0, 45)) ||
    undefined;
  const userAgent = request.headers.get("user-agent") || undefined;

  try {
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
  } catch (err) {
    if ((err as { status?: number } | null)?.status === 404) return json({ error: "Não encontrado." }, 404);
    return json({ error: "Tente novamente." }, 424);
  }
}

async function handleVtxPagWebhookPost(request: Request): Promise<Response> {
  const secret =
    readEnv("VTXPAG_WEBHOOK_SECRET") ||
    readEnv("FLUXA_WEBHOOK_SECRET") ||
    readEnv("VTX_WEBHOOK_SECRET");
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
  if (
    (pathname === "/api/public/hidefy-webhook" ||
      pathname === "/api/public/syncpay-webhook" ||
      pathname === "/api/public/liberpay-webhook" ||
      pathname === "/api/public/vizzionpay-webhook") &&
    request.method === "POST"
  ) {
    return json({ error: "Gateway desativada. Somente vtxpag está ativa." }, 410);
  }
  return null;
}
