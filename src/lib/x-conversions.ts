// X Conversion API, called only from server code (never from the browser).
// The token comes from the X_PIXEL_TOKEN environment variable (never hard-code it).
// Event IDs (tw-rmwk8-xxxxx) live in public/x/x-core.js (X_EVENTS); an empty ID sends nothing.
// @ts-expect-error plain browser module without type declarations
import { X_PIXEL_ID, X_EVENTS, X_PIXEL_ID_RON6X, X_RON6X_EVENTS } from "../../public/x/x-core.js";
import { readEnv } from "@/lib/recovery/edge-crypto";

export const X_CONVERSION_API = `https://ads-api.x.com/12/measurement/conversions/${X_PIXEL_ID as string}`;
export const X_CONVERSION_API_RON6X = `https://ads-api.x.com/12/measurement/conversions/${X_PIXEL_ID_RON6X as string}`;

export type XIdentifiers = {
  twclid?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined; // any format; converted to E.164 before hashing
  ip?: string | undefined;
  userAgent?: string | undefined;
};

export type XContent = { id: string; name: string; price: number; quantity: number };

export async function sha256Hex(value: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Brazilian numbers (the store only sells in Brazil) become +55DDDNNNNNNNNN.
export function toE164(phone: string): string {
  const d = phone.replace(/\D/g, "");
  return `+${d.startsWith("55") && d.length >= 12 ? d : `55${d}`}`;
}

export async function buildIdentifier(id: XIdentifiers): Promise<Record<string, string> | null> {
  const out: Record<string, string> = {};
  if (id.twclid) out["twclid"] = id.twclid;
  if (id.email) out["hashed_email"] = await sha256Hex(id.email.trim().toLowerCase());
  if (id.phone) out["hashed_phone_number"] = await sha256Hex(toE164(id.phone));
  if (id.ip && id.userAgent) {
    out["ip_address"] = id.ip;
    out["user_agent"] = id.userAgent;
  }
  return Object.keys(out).length ? out : null;
}

type PixelTarget = {
  pixelId: string;
  apiUrl: string;
  tokenEnv: string;
  eventId: string;
};

const TARGETS: PixelTarget[] = [
  {
    pixelId: X_PIXEL_ID as string,
    apiUrl: X_CONVERSION_API,
    tokenEnv: "X_PIXEL_TOKEN",
    eventId: X_EVENTS.purchase as string,
  },
  {
    pixelId: X_PIXEL_ID_RON6X as string,
    apiUrl: X_CONVERSION_API_RON6X,
    tokenEnv: "X_PIXEL_TOKEN_RON6X",
    eventId: X_RON6X_EVENTS.conversionApi as string,
  },
];

// Conversion ids already sent per pixel by this server instance (best effort; X also dedups by conversion_id).
const sentByPixel = new Map<string, Set<string>>();

function getSentSet(pixelId: string): Set<string> {
  let set = sentByPixel.get(pixelId);
  if (!set) {
    set = new Set<string>();
    sentByPixel.set(pixelId, set);
  }
  return set;
}

async function sendToPixel(
  target: PixelTarget,
  opts: {
    conversionId: string;
    value: number;
    contents: XContent[];
    sourceUrl?: string;
  },
  identifier: Record<string, string>,
): Promise<void> {
  const token = readEnv(target.tokenEnv);
  const sent = getSentSet(target.pixelId);
  if (!token || !target.eventId || sent.has(opts.conversionId)) return;
  sent.add(opts.conversionId);
  try {
    const res = await fetch(target.apiUrl, {
      method: "POST",
      headers: { "X-Pixel-Token": token, "content-type": "application/json" },
      body: JSON.stringify({
        conversions: [
          {
            conversion_time: new Date().toISOString(),
            event_id: target.eventId,
            ...(opts.sourceUrl ? { event_source_url: opts.sourceUrl } : {}),
            conversion_id: opts.conversionId,
            value: Math.round(opts.value * 100) / 100,
            price_currency: "BRL",
            ...(opts.contents.length
              ? {
                  number_items: opts.contents.reduce((n, c) => n + c.quantity, 0),
                  contents: opts.contents.map((c) => ({
                    content_id: c.id,
                    content_name: c.name,
                    content_price: Math.round(c.price * 100) / 100,
                    num_items: c.quantity,
                  })),
                }
              : {}),
            identifiers: [identifier],
          },
        ],
      }),
    });
    if (!res.ok) {
      sent.delete(opts.conversionId);
      console.error(`X conversion failed (${target.pixelId})`, res.status);
    }
  } catch (err) {
    sent.delete(opts.conversionId);
    console.error(`X conversion error (${target.pixelId})`, err instanceof Error ? err.message : "");
  }
}

// Sends the Purchase event (card approved, or Pix confirmed as paid). conversion_id is the payment transaction
// id: the same one the web pixel sends, so X counts it once. Never throws: tracking must not break checkout.
export async function sendXPurchase(opts: {
  conversionId: string;
  value: number; // amount charged, in BRL
  contents: XContent[];
  sourceUrl?: string;
  identifiers: XIdentifiers;
}): Promise<void> {
  try {
    const identifier = await buildIdentifier(opts.identifiers);
    if (!identifier) return;
    await Promise.allSettled(TARGETS.map((target) => sendToPixel(target, opts, identifier)));
  } catch (err) {
    console.error("X conversion error", err instanceof Error ? err.message : "");
  }
}
