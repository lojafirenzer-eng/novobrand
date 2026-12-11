import { createFileRoute } from "@tanstack/react-router";
import { VIZZIONPAY_API, screenStatus, vizzionHeaders } from "@/lib/vizzionpay";
import { readEnv } from "@/lib/recovery/edge-crypto";
import { markAttributedOrderStatus } from "@/lib/recovery/store";
import { sendXPurchase } from "@/lib/x-conversions";

// Tells the Pix / card screens whether their payment was confirmed, asking VizzionPay directly
// (GET /transactions?id=). Only the status is returned. If VizzionPay rate-limits the check
// (TOO_MANY_REQUESTS), we answer PENDING so the screen simply tries again later.
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export const Route = createFileRoute("/api/public/payment-status")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const id = new URL(request.url).searchParams.get("id") || "";
        if (!/^[A-Za-z0-9_-]{4,80}$/.test(id)) return json({ error: "Pedido inválido." }, 400);
        const publicKey = readEnv("VIZZIONPAY_PUBLIC_KEY")?.trim();
        const secretKey = readEnv("VIZZIONPAY_SECRET_KEY")?.trim();
        if (!publicKey || !secretKey) return json({ error: "Pagamentos indisponíveis." }, 503);
        try {
          const res = await fetch(`${VIZZIONPAY_API}/transactions?id=${encodeURIComponent(id)}`, {
            headers: { accept: "application/json", ...vizzionHeaders(publicKey, secretKey) },
          });
          const data = await res.json().catch(() => ({}));
          if (res.status === 429 || data?.error?.code === "TOO_MANY_REQUESTS") return json({ status: "PENDING" });
          if (!res.ok) return json({ error: "Não encontrado." }, res.status === 404 ? 404 : 424);
          const t = Array.isArray(data) ? data[0] : data?.data && typeof data.data === "object" ? data.data : data;
          const status = screenStatus(t?.status);
          if (status !== "PENDING") {
            markAttributedOrderStatus(id, status);
          }
          if (status === "PAID") {
            // Compra confirmada: Conversion API do X (mesmo conversion_id do pixel, o X conta uma vez).
            const value = Number(t?.amount);
            const tw = new URL(request.url).searchParams.get("tw") || "";
            await sendXPurchase({
              conversionId: id,
              value: Number.isFinite(value) && value > 0 ? value : 0,
              contents: [],
              sourceUrl: `${new URL(request.url).origin}/checkout`,
              identifiers: {
                twclid: /^[A-Za-z0-9_-]{1,200}$/.test(tw) ? tw : undefined,
                email: typeof t?.client?.email === "string" ? t.client.email : undefined,
                ip: ((request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim().slice(0, 45)) || undefined,
                userAgent: request.headers.get("user-agent") || undefined,
              },
            });
          }
          return json({ status });
        } catch {
          return json({ error: "Tente novamente." }, 424);
        }
      },
    },
  },
});
