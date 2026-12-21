import { createFileRoute } from "@tanstack/react-router";
import { recordVizzionWebhook } from "@/lib/vizzionpay-status";
import { confirmVizzionFromWebhook } from "@/lib/payment-router";

// VizzionPay posts status changes here (callbackUrl). The body is stored only as a hint: the status
// route confirms it with one query to VizzionPay before telling the checkout the order was paid.
// If VIZZIONPAY_WEBHOOK_TOKEN is set (the webhookToken VizzionPay returns), other tokens are refused.
const reply = (status: number) => new Response(status === 200 ? "ok" : "refused", { status, headers: { "cache-control": "no-store" } });

export const Route = createFileRoute("/api/public/vizzionpay-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.json().catch(() => null);
        const expected = (typeof process !== "undefined" ? process.env["VIZZIONPAY_WEBHOOK_TOKEN"] : "")?.trim() || undefined;
        const result = recordVizzionWebhook(body, expected);
        if (!result.ok && result.reason === "token") return reply(401);
        // Pagamento anunciado: confirma na VizzionPay e registra a venda agora (pedido, e-mail e Compra no X),
        // mesmo que o cliente já tenha fechado a página do Pix.
        if (result.ok && result.hint === "PAID") await confirmVizzionFromWebhook(result.id, new URL(request.url).origin);
        // Unknown shapes (other events) are acknowledged so VizzionPay does not keep retrying them.
        return reply(200);
      },
    },
  },
});
