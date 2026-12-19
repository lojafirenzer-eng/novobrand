import { getProviderConfig } from "@/lib/payment-config";
import { VIZZIONPAY_API, screenStatus, vizzionHeaders } from "@/lib/vizzionpay";
import { recordVizzionWebhook } from "@/lib/vizzionpay-status";
import { isSupabaseConfigured, upsertPedidoFromCheckout } from "@/lib/orders/store";
import { sendPedidoEtapaEmail } from "@/lib/orders/email-automation";

// POST /api/public/vizzionpay-webhook
// Recebe o callbackUrl de cada Pix e o webhook "Transação paga" do painel da VizzionPay.
// O corpo é só um aviso: confirma com uma consulta à VizzionPay antes de gravar o pedido como
// pago no Supabase (/admin) e enviar a confirmação (uma só por transação, via idempotência).
// Não mexe no cache de status: a tela do cliente continua confirmando e disparando o X Purchase.

const text = (body: string, status = 200) =>
  new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

export async function handleVizzionWebhookPost(request: Request): Promise<Response> {
  const body = await request.json().catch(() => null);
  const expected = (typeof process !== "undefined" ? process.env["VIZZIONPAY_WEBHOOK_TOKEN"] : "")?.trim() || undefined;
  const result = recordVizzionWebhook(body, expected);
  if (!result.ok) return result.reason === "token" ? text("refused", 401) : text("ok");
  if (result.hint !== "PAID") return text("ok");

  try {
    const gateway = getProviderConfig("vizzionpay");
    if (!gateway || gateway.provider !== "vizzionpay" || !isSupabaseConfigured()) return text("ok");
    const res = await fetch(`${VIZZIONPAY_API}/transactions?id=${encodeURIComponent(result.id)}`, {
      headers: { accept: "application/json", ...vizzionHeaders(gateway.publicKey, gateway.secretKey) },
    });
    if (!res.ok) return text("ok");
    const data = await res.json().catch(() => ({}));
    const t = Array.isArray(data) ? data[0] : data?.data && typeof data.data === "object" ? data.data : data;
    if (screenStatus(t?.status) !== "PAID") return text("ok");

    const order = vizzionPaidOrder(t, result.id);
    const now = Date.now();
    const saved = await upsertPedidoFromCheckout({
      externalOrderId: order.orderCode,
      clienteNome: order.customerName,
      clienteEmail: order.customerEmail,
      clienteTelefone: order.customerPhone,
      amount: order.amount,
      statusPagamento: "Pago",
      dataPagamentoIso: new Date(now).toISOString(),
    });
    const alreadySent = saved.email_logs.some((l) => l.etapa === "confirmacao" && l.status === "enviado");
    if (!alreadySent && saved.cliente_email) {
      await sendPedidoEtapaEmail(saved, "confirmacao", {
        trigger: "auto",
        now,
        items: order.items,
        method: "pix",
        idempotencyOverride: `order-${result.id}`,
      });
    }
  } catch (err) {
    console.error("VizzionPay webhook error", err instanceof Error ? err.message : "");
  }
  return text("ok");
}

export function vizzionPaidOrder(t: any, id: string) {
  const value = Number(t?.amount);
  const items = (Array.isArray(t?.products) ? t.products : [])
    .map((p: any) => ({
      name: String(p?.name ?? "Crocá").slice(0, 120),
      quantity: Number(p?.quantity) || 1,
      price: Number(p?.price) || 0,
    }))
    .slice(0, 30);
  return {
    customerEmail: typeof t?.client?.email === "string" ? t.client.email : "",
    customerName: typeof t?.client?.name === "string" ? t.client.name : undefined,
    customerPhone: typeof t?.client?.phone === "string" ? t.client.phone : undefined,
    orderCode: String(t?.identifier ?? t?.metadata?.orderId ?? id).slice(0, 40),
    amount: Number.isFinite(value) ? value : 0,
    items,
  };
}
