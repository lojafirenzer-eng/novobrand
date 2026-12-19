import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleVizzionWebhookPost } from "@/lib/vizzionpay-webhook";
import { _resetVizzionStatusStore } from "@/lib/vizzionpay-status";

const post = (body: unknown) =>
  handleVizzionWebhookPost(
    new Request("https://www.croca.shop/api/public/vizzionpay-webhook", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    }),
  );

describe("webhook VizzionPay -> pedido pago no painel", () => {
  let calls: string[] = [];
  beforeEach(() => {
    _resetVizzionStatusStore();
    calls = [];
    vi.stubEnv("VIZZIONPAY_PUBLIC_KEY", "pk_test");
    vi.stubEnv("VIZZIONPAY_SECRET_KEY", "sk_test");
    vi.stubEnv("VIZZIONPAY_WEBHOOK_TOKEN", "tok123");
    vi.stubEnv("SUPABASE_URL", "https://exemplo.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const u = String(input);
        calls.push(u);
        if (u.includes("/transactions?id=")) {
          return new Response(
            JSON.stringify({ id: "tx_abc123", status: "COMPLETED", amount: 35.89, identifier: "PSTEST0001", client: { name: "Cliente Teste", email: "cliente@exemplo.com" }, products: [] }),
            { status: 200 },
          );
        }
        return new Response("[]", { status: 200 });
      }),
    );
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("recusa token errado", async () => {
    const res = await post({ token: "errado", transaction: { id: "tx_abc123", status: "COMPLETED" } });
    expect(res?.status).toBe(401);
    expect(calls).toHaveLength(0);
  });

  it("confirma com a VizzionPay e grava no Supabase quando pago", async () => {
    const res = await post({ event: "TRANSACTION_PAID", token: "tok123", transaction: { id: "tx_abc123", status: "COMPLETED" } });
    expect(res?.status).toBe(200);
    expect(calls.some((u) => u.includes("/transactions?id=tx_abc123"))).toBe(true);
    expect(calls.some((u) => u.includes("exemplo.supabase.co/rest/v1/pedidos"))).toBe(true);
  });

  it("ignora aviso que não é de pagamento", async () => {
    const res = await post({ token: "tok123", transaction: { id: "tx_abc123", status: "PENDING" } });
    expect(res?.status).toBe(200);
    expect(calls).toHaveLength(0);
  });
});
