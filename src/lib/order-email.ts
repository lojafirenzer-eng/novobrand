// Order confirmation e-mail, sent through Resend from server code only, right after a payment is confirmed
// (card approved in payment.ts, Pix paid in payment-status.ts).
// The key comes from the RESEND_API_KEY environment variable (never hard-code it). Without the key nothing is sent.
// Resend's Idempotency-Key (the transaction id) makes sure each order gets one e-mail even when the Pix
// screen asks for the status many times or the request lands on different server instances.
import { readEnv } from "@/lib/recovery/edge-crypto";
import { COMPANY_INFO as COMPANY } from "@/lib/company";

export const ORDER_EMAIL_FROM = "Crocá <vendas@croca.shop>";
const SITE = "https://www.croca.shop";

export type OrderEmailItem = { name: string; quantity: number; price: number };

export type OrderEmail = {
  to: string;
  name?: string | undefined;
  code: string;
  transactionId: string;
  amount: number; // BRL charged
  items: OrderEmailItem[];
  method: "pix" | "card";
};

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );

export function orderEmailHtml(o: OrderEmail): string {
  const first = esc((o.name || "").trim().split(/\s+/)[0] || "");
  const rows = o.items
    .map(
      (i) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #f0e6e0">${esc(i.name)} × ${i.quantity}</td><td style="padding:8px 0;border-bottom:1px solid #f0e6e0;text-align:right">${brl(i.price * i.quantity)}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#fbf7f4;font-family:Arial,Helvetica,sans-serif;color:#3b2620">
<div style="max-width:560px;margin:0 auto;padding:28px 20px">
<h1 style="font-size:24px;margin:0 0 6px;color:#6b1f2a">Pagamento confirmado!</h1>
<p style="margin:0 0 18px;font-size:15px">${first ? `Oi, ${first}! ` : ""}Recebemos o seu pedido <strong>${esc(o.code)}</strong> e já estamos separando os seus Crocás.</p>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}
<tr><td style="padding:10px 0;font-weight:bold">Total pago${o.method === "pix" ? " (Pix)" : " (cartão)"}</td><td style="padding:10px 0;text-align:right;font-weight:bold">${brl(o.amount)}</td></tr></table>
<p style="font-size:14px;line-height:1.5;margin:18px 0">Despachamos de São Paulo em até 24 horas úteis. O código de rastreio chega por e-mail assim que o pedido for postado.</p>
<p style="margin:22px 0"><a href="${SITE}/rastreio" style="background:#c8102e;color:#fff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;display:inline-block">Acompanhar meu pedido</a></p>
<p style="font-size:14px;margin:0 0 6px">Gostou? Experimente outro sabor:</p>
<p style="margin:0 0 22px"><a href="${SITE}/#comprar" style="color:#c8102e;font-weight:bold">Ver os 7 sabores da Crocá →</a></p>
<p style="font-size:12px;color:#8a6f66;margin:0">Dúvidas? Responda este e-mail ou escreva para ${esc(COMPANY.supportEmail)}.</p>
</div></body></html>`;
}

export function orderEmailText(o: OrderEmail): string {
  const lines = o.items
    .map((i) => `- ${i.name} x${i.quantity}: ${brl(i.price * i.quantity)}`)
    .join("\n");
  return `Pagamento confirmado!\n\nPedido ${o.code}\n${lines}\nTotal pago: ${brl(o.amount)}\n\nDespachamos de São Paulo em até 24 horas úteis. Acompanhe em ${SITE}/rastreio\n\nOutros sabores: ${SITE}/#comprar\nDúvidas: ${COMPANY.supportEmail}`;
}

// Never throws: an e-mail problem must not break the checkout.
export async function sendOrderEmail(o: OrderEmail): Promise<void> {
  const key = readEnv("RESEND_API_KEY")?.trim();
  if (!key || !o.to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.to)) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        "idempotency-key": `order-${o.transactionId}`.slice(0, 256),
      },
      body: JSON.stringify({
        from: ORDER_EMAIL_FROM,
        to: [o.to],
        reply_to: COMPANY.supportEmail,
        subject: `Pedido ${o.code} confirmado · Crocá`,
        html: orderEmailHtml(o),
        text: orderEmailText(o),
        tags: [{ name: "type", value: "order_confirmation" }],
      }),
    });
    if (!res.ok && res.status !== 409)
      console.error(
        "Resend order e-mail failed",
        res.status,
        (await res.text().catch(() => "")).slice(0, 200),
      );
  } catch (err) {
    console.error("Resend order e-mail error", err instanceof Error ? err.message : "");
  }
}
