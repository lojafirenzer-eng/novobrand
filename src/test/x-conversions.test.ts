import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendXPurchase, X_CONVERSION_API, X_CONVERSION_API_RON6X } from "../lib/x-conversions";

describe("sendXPurchase", () => {
  const originalFetch = globalThis.fetch;
  const originalRmwk8 = process.env["X_PIXEL_TOKEN"];
  const originalRon6x = process.env["X_PIXEL_TOKEN_RON6X"];

  beforeEach(() => {
    delete process.env["X_PIXEL_TOKEN"];
    delete process.env["X_PIXEL_TOKEN_RON6X"];
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalRmwk8 === undefined) delete process.env["X_PIXEL_TOKEN"];
    else process.env["X_PIXEL_TOKEN"] = originalRmwk8;
    if (originalRon6x === undefined) delete process.env["X_PIXEL_TOKEN_RON6X"];
    else process.env["X_PIXEL_TOKEN_RON6X"] = originalRon6x;
  });

  it("posts tw-ron6x-roq1i to pixel ron6x using X_PIXEL_TOKEN_RON6X and hashed identifiers", async () => {
    process.env["X_PIXEL_TOKEN_RON6X"] = "test-ron6x-token";
    const calls: Array<{ url: string; init: RequestInit }> = [];
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(input), init: init ?? {} });
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    await sendXPurchase({
      conversionId: "order-ron6x-test-1",
      value: 19.89,
      contents: [{ id: "mix-100g", name: "Mix Sortido 100g", price: 19.89, quantity: 1 }],
      sourceUrl: "https://www.croca.shop/checkout",
      identifiers: {
        email: "  Buyer@Example.com ",
        phone: "(11) 99999-8888",
        twclid: "abc123",
        ip: "192.0.2.1",
        userAgent: "TestAgent/1.0",
      },
    });

    expect(calls).toHaveLength(1);
    expect(calls[0]!.url).toBe(X_CONVERSION_API_RON6X);
    expect(new Headers(calls[0]!.init.headers).get("X-Pixel-Token")).toBe("test-ron6x-token");

    const body = JSON.parse(String(calls[0]!.init.body)) as {
      conversions: Array<{
        event_id: string;
        conversion_id: string;
        value: number;
        price_currency: string;
        event_source_url: string;
        identifiers: Array<Record<string, string>>;
      }>;
    };
    const conv = body.conversions[0]!;
    expect(conv.event_id).toBe("tw-ron6x-roq1i");
    expect(conv.conversion_id).toBe("order-ron6x-test-1");
    expect(conv.value).toBe(19.89);
    expect(conv.price_currency).toBe("BRL");
    expect(conv.event_source_url).toBe("https://www.croca.shop/checkout");
    expect(conv.identifiers[0]!["hashed_email"]).toMatch(/^[0-9a-f]{64}$/);
    expect(conv.identifiers[0]!["hashed_phone_number"]).toMatch(/^[0-9a-f]{64}$/);
    expect(conv.identifiers[0]!["twclid"]).toBe("abc123");
    expect(conv.identifiers[0]!["ip_address"]).toBe("192.0.2.1");
    expect(conv.identifiers[0]!["user_agent"]).toBe("TestAgent/1.0");
  });

  it("sends independently to both rmwk8 and ron6x when both tokens are configured", async () => {
    process.env["X_PIXEL_TOKEN"] = "test-rmwk8-token";
    process.env["X_PIXEL_TOKEN_RON6X"] = "test-ron6x-token";
    const calls: Array<{ url: string; eventId: string; token: string | null }> = [];
    globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as { conversions: Array<{ event_id: string }> };
      calls.push({
        url: String(input),
        eventId: body.conversions[0]!.event_id,
        token: new Headers(init?.headers).get("X-Pixel-Token"),
      });
      return new Response("{}", { status: 200 });
    }) as typeof fetch;

    await sendXPurchase({
      conversionId: "order-both-test-2",
      value: 49.9,
      contents: [],
      identifiers: { email: "test@example.com" },
    });

    expect(calls).toHaveLength(2);
    expect(calls).toEqual(
      expect.arrayContaining([
        { url: X_CONVERSION_API, eventId: "tw-rmwk8-rnm7h", token: "test-rmwk8-token" },
        { url: X_CONVERSION_API_RON6X, eventId: "tw-ron6x-roq1i", token: "test-ron6x-token" },
      ]),
    );
  });

  it("deduplicates repeated conversion_id per pixel", async () => {
    process.env["X_PIXEL_TOKEN_RON6X"] = "test-ron6x-token";
    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    globalThis.fetch = fetchMock as typeof fetch;

    const opts = {
      conversionId: "order-dedup-test-3",
      value: 19.89,
      contents: [],
      identifiers: { email: "dedup@example.com" },
    };
    await sendXPurchase(opts);
    await sendXPurchase(opts);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
