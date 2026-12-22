// Server-only payment gateway configuration supporting multiple providers (vtxpag, HideFy, SyncPay, LiberPay, VizzionPay).
// Reads credentials strictly from process.env (Settings -> Secrets) — never hardcode keys here,
// never import this module in client/browser bundles, and never log or return credentials.

export type PaymentProvider = "vtxpag" | "hidefy" | "liberpay" | "vizzionpay" | "syncpay";
export type GatewayPreference = "auto" | PaymentProvider;
export type LiberPayAuthMode = "basic" | "headers" | "client-headers" | "bearer";

export type VizzionPayConfig = {
  provider: "vizzionpay";
  publicKey: string;
  secretKey: string;
};

export type LiberPayConfig = {
  provider: "liberpay";
  clientId: string;
  clientSecret: string;
  apiBaseUrl: string;
  pixCreatePath: string;
  statusPathTemplate: string;
  authMode: LiberPayAuthMode;
  // Optional fixed-IP relay (LIBERPAY_PROXY_URL + LIBERPAY_PROXY_SECRET): LiberPay only accepts whitelisted IPs.
  proxySecret?: string;
};

export type SyncPayConfig = {
  provider: "syncpay";
  clientId: string;
  clientSecret: string;
  apiBaseUrl: string;
};

export type HideFyConfig = {
  provider: "hidefy";
  apiKey: string;
  apiBaseUrl: string;
  webhookSecret?: string;
  mode: "live" | "test";
};

export type VtxPagSplitConfig =
  | { account_id: string; amount_cents: number }
  | { account_id: string; percent: number };

export type VtxPagConfig = {
  provider: "vtxpag";
  apiKey: string;
  apiBaseUrl: string;
  productCode?: string;
  webhookSecret?: string;
  splits?: VtxPagSplitConfig[];
};

export type PaymentGatewayConfig = VtxPagConfig | HideFyConfig | VizzionPayConfig | LiberPayConfig | SyncPayConfig;

export type PaymentGatewaysStatus = {
  activeProvider: PaymentProvider | null;
  selectionSource: "admin" | "env" | "auto";
  adminOverride: PaymentProvider | null;
  envProvider: PaymentProvider | null;
  providers: {
    vtxpag: {
      configured: boolean;
      apiBaseUrl: string | null;
      productCodeConfigured: boolean;
      webhookSecretConfigured: boolean;
      splitsCount: number;
      supportsPix: true;
      supportsCard: false;
    };
    hidefy: {
      configured: boolean;
      apiBaseUrl: string | null;
      mode: "live" | "test" | null;
      webhookSecretConfigured: boolean;
      supportsPix: true;
      supportsCard: false;
    };
    liberpay: {
      configured: boolean;
      apiBaseUrl: string | null;
      authMode: LiberPayAuthMode | null;
      pixCreatePath: string | null;
      supportsPix: true;
      supportsCard: false;
    };
    vizzionpay: {
      configured: boolean;
      supportsPix: true;
      supportsCard: true;
    };
    syncpay: {
      configured: boolean;
      supportsPix: true;
      supportsCard: false;
    };
  };
};

const ALLOWED_LIBERPAY_HOSTS = new Set([
  "api.liberpay.pro",
  "app.liberpay.pro",
  "api.liberpay.com",
  "api.liberpay.com.br",
  "app.liberpay.com.br",
]);

const ALLOWED_HIDEFY_HOSTS = new Set([
  "app.hidefypagamentos.com",
  "api.hidefypagamentos.com",
]);

export const DEFAULT_HIDEFY_API_BASE = "https://app.hidefypagamentos.com/api/v1";

const ALLOWED_VTXPAG_HOSTS = new Set([
  "vtxpag.com",
  "api.vtxpag.com",
  "app.vtxpag.com",
]);

export const DEFAULT_VTXPAG_API_BASE = "https://vtxpag.com/api/v1";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|::1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+|169\.254\.\d+\.\d+|fc[0-9a-f]{2}:|fd[0-9a-f]{2}:|fe80:)$/i;

// Runtime override selectable by an authenticated admin in /admin/recuperacao.
// Keeps configured gateways ready so the store owner can switch back and forth anytime.
let runtimePaymentProviderOverride: PaymentProvider | null = null;

export function getRuntimePaymentProviderOverride(): PaymentProvider | null {
  return runtimePaymentProviderOverride;
}

export function setRuntimePaymentProviderOverride(provider: PaymentProvider | null): void {
  runtimePaymentProviderOverride = provider;
}

/**
 * Validates that a configured gateway base URL uses HTTPS, points to an allowlisted
 * public gateway host, and cannot target loopback, private, or metadata addresses.
 */
export function validateGatewayBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("URL base do gateway inválida.");
  }
  if (parsed.protocol !== "https:") {
    throw new Error("URL base do gateway deve usar HTTPS.");
  }
  const host = parsed.hostname.toLowerCase();
  if (PRIVATE_HOST_RE.test(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Host do gateway não permitido.");
  }
  if (!ALLOWED_LIBERPAY_HOSTS.has(host)) {
    throw new Error("Domínio do gateway LiberPay não autorizado.");
  }
  return `${parsed.origin}${parsed.pathname.replace(/\/+$/, "")}`;
}

export function validateHideFyBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("URL base da HideFy inválida.");
  }
  if (parsed.protocol !== "https:") {
    throw new Error("URL base da HideFy deve usar HTTPS.");
  }
  const host = parsed.hostname.toLowerCase();
  if (PRIVATE_HOST_RE.test(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Host da HideFy não permitido.");
  }
  if (!ALLOWED_HIDEFY_HOSTS.has(host)) {
    throw new Error("Domínio da HideFy não autorizado.");
  }
  const normalizedPath = parsed.pathname.replace(/\/+$/, "") || "/api/v1";
  return `${parsed.origin}${normalizedPath}`;
}

export function validateVtxPagBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("URL base da vtxpag inválida.");
  }
  if (parsed.protocol !== "https:") {
    throw new Error("URL base da vtxpag deve usar HTTPS.");
  }
  const host = parsed.hostname.toLowerCase();
  if (PRIVATE_HOST_RE.test(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Host da vtxpag não permitido.");
  }
  if (!ALLOWED_VTXPAG_HOSTS.has(host)) {
    throw new Error("Domínio da vtxpag não autorizado.");
  }
  const normalizedPath = parsed.pathname.replace(/\/+$/, "") || "/api/v1";
  return `${parsed.origin}${normalizedPath}`;
}

/**
 * Parses and validates optional server-configured vtxpag splits (VTXPAG_SPLITS_JSON).
 * Docs: max 5 recipients, valid non-duplicate UUID account_id, and strictly one of
 * integer amount_cents >= 1 or percent in (0, 100] with at most 2 decimals.
 */
export function parseVtxPagSplitsEnv(raw: string | undefined): VtxPagSplitConfig[] | undefined {
  const trimmed = (raw || "").trim();
  if (!trimmed) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new Error("VTXPAG_SPLITS_JSON inválido (JSON malformado).");
  }
  if (!Array.isArray(parsed) || parsed.length === 0 || parsed.length > 5) {
    throw new Error("VTXPAG_SPLITS_JSON deve conter entre 1 e 5 recebedores.");
  }
  const seen = new Set<string>();
  const out: VtxPagSplitConfig[] = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object") {
      throw new Error("Item inválido em VTXPAG_SPLITS_JSON.");
    }
    const r = item as Record<string, unknown>;
    const accountId = typeof r["account_id"] === "string" ? r["account_id"].trim() : "";
    if (!UUID_RE.test(accountId) || seen.has(accountId.toLowerCase())) {
      throw new Error("account_id inválido ou duplicado em VTXPAG_SPLITS_JSON.");
    }
    seen.add(accountId.toLowerCase());
    const hasAmount = r["amount_cents"] !== undefined;
    const hasPercent = r["percent"] !== undefined;
    if (hasAmount === hasPercent) {
      throw new Error("Cada split da vtxpag deve informar exatamente amount_cents ou percent.");
    }
    if (hasAmount) {
      const cents = Number(r["amount_cents"]);
      if (!Number.isInteger(cents) || cents < 1) {
        throw new Error("amount_cents em VTXPAG_SPLITS_JSON deve ser inteiro >= 1.");
      }
      out.push({ account_id: accountId, amount_cents: cents });
    } else {
      const pct = Number(r["percent"]);
      if (!Number.isFinite(pct) || pct <= 0 || pct > 100 || Math.round(pct * 100) !== pct * 100) {
        throw new Error("percent em VTXPAG_SPLITS_JSON deve estar em (0, 100] com até 2 casas decimais.");
      }
      out.push({ account_id: accountId, percent: pct });
    }
  }
  return out;
}

// The fixed-IP relay is our own server, so any public HTTPS host is accepted (never private addresses).
export function validateRelayBaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("URL do repassador inválida.");
  }
  const host = parsed.hostname.toLowerCase();
  if (parsed.protocol !== "https:" || PRIVATE_HOST_RE.test(host) || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("URL do repassador deve ser HTTPS e pública.");
  }
  return `${parsed.origin}${parsed.pathname.replace(/\/+$/, "")}`;
}

function sanitizePath(raw: string | undefined, fallback: string): string {
  const value = (raw || "").trim() || fallback;
  if (!value.startsWith("/") || value.includes("://") || value.includes("..")) {
    throw new Error("Caminho de endpoint do gateway inválido.");
  }
  return value;
}

function parseAuthMode(raw: string | undefined): LiberPayAuthMode {
  const mode = (raw || "").trim().toLowerCase();
  if (mode === "basic") return "basic";
  if (mode === "headers" || mode === "x-public-key") return "headers";
  if (mode === "client-headers" || mode === "client-id") return "client-headers";
  return "bearer";
}

function parseExplicitProvider(raw: string | undefined): PaymentProvider | null {
  const value = (raw || "").trim().toLowerCase();
  if (
    value === "vtxpag" ||
    value === "fluxa" ||
    value === "hidefy" ||
    value === "liberpay" ||
    value === "vizzionpay" ||
    value === "syncpay"
  ) {
    return value === "fluxa" ? "vtxpag" : value;
  }
  return null;
}

function defaultEnv(): Record<string, string | undefined> {
  try {
    if (typeof process !== "undefined" && process.env) {
      return process.env;
    }
  } catch {
    /* edge runtime without process.env */
  }
  return {};
}

export function getProviderConfig(
  provider: PaymentProvider,
  env: Record<string, string | undefined> = defaultEnv(),
): PaymentGatewayConfig | null {
  if (provider === "vtxpag") {
    const apiKey = (env["FLUXA_API_KEY"] || env["VTXPAG_API_KEY"] || "").trim();
    if (!apiKey) return null;
    const rawBase = (env["VTXPAG_BASE_URL"] || env["FLUXA_BASE_URL"] || DEFAULT_VTXPAG_API_BASE).trim();
    const rawProductCode = (env["VTXPAG_PRODUCT_CODE"] || env["FLUXA_PRODUCT_CODE"] || "").trim();
    const extractedProduct = rawProductCode.match(/\/c\/([A-Za-z0-9_-]{2,80})/)?.[1] ?? rawProductCode;
    const productCode = extractedProduct || undefined;
    const webhookSecret = (env["VTXPAG_WEBHOOK_SECRET"] || env["FLUXA_WEBHOOK_SECRET"] || "").trim() || undefined;
    const splits = parseVtxPagSplitsEnv(env["VTXPAG_SPLITS_JSON"] || env["FLUXA_SPLITS_JSON"]);
    return {
      provider: "vtxpag",
      apiKey,
      apiBaseUrl: validateVtxPagBaseUrl(rawBase),
      ...(productCode ? { productCode } : {}),
      ...(webhookSecret ? { webhookSecret } : {}),
      ...(splits ? { splits } : {}),
    };
  }

  if (provider === "hidefy") {
    const apiKey = (env["HIDEFY_SECRET_KEY"] || env["HIDEFY_API_KEY"] || "").trim();
    if (!apiKey) return null;
    const rawBase = (env["HIDEFY_BASE_URL"] || env["HIDEFY_API_BASE_URL"] || DEFAULT_HIDEFY_API_BASE).trim();
    const webhookSecret = (env["HIDEFY_WEBHOOK_SECRET"] || "").trim() || undefined;
    return {
      provider: "hidefy",
      apiKey,
      apiBaseUrl: validateHideFyBaseUrl(rawBase),
      ...(webhookSecret ? { webhookSecret } : {}),
      mode: apiKey.startsWith("sk_test_") ? "test" : "live",
    };
  }

  if (provider === "liberpay") {
    const authMode = parseAuthMode(env["LIBERPAY_AUTH_MODE"]);
    const liberId = (env["LIBERPAY_CLIENT_ID"] || "").trim();
    const liberSecret = (env["LIBERPAY_CLIENT_SECRET"] || "").trim();
    if (!liberSecret) return null;
    if (authMode !== "bearer" && !liberId) return null;
    const proxyUrl = (env["LIBERPAY_PROXY_URL"] || "").trim();
    const proxySecret = (env["LIBERPAY_PROXY_SECRET"] || "").trim();
    if (proxyUrl && proxySecret) {
      return {
        provider: "liberpay",
        clientId: liberId,
        clientSecret: liberSecret,
        apiBaseUrl: validateRelayBaseUrl(proxyUrl),
        pixCreatePath: sanitizePath(env["LIBERPAY_PIX_PATH"], "/payments/deposit"),
        statusPathTemplate: sanitizePath(env["LIBERPAY_STATUS_PATH"], "/payments/transactions/{id}/status?type=deposit"),
        authMode,
        proxySecret,
      };
    }
    const rawBase = (env["LIBERPAY_API_BASE_URL"] || "https://api.liberpay.pro").trim();
    return {
      provider: "liberpay",
      clientId: liberId,
      clientSecret: liberSecret,
      apiBaseUrl: validateGatewayBaseUrl(rawBase),
      pixCreatePath: sanitizePath(env["LIBERPAY_PIX_PATH"], "/payments/deposit"),
      statusPathTemplate: sanitizePath(env["LIBERPAY_STATUS_PATH"], "/payments/transactions/{id}/status?type=deposit"),
      authMode,
    };
  }

  if (provider === "syncpay") {
    const id = (env["SYNCPAY_CLIENT_ID"] || "").trim();
    const secret = (env["SYNCPAY_CLIENT_SECRET"] || "").trim();
    if (!id || !secret) return null;
    return { provider: "syncpay", clientId: id, clientSecret: secret, apiBaseUrl: "https://api.syncpayments.com.br/api/partner/v1" };
  }

  const vizzionPub = (env["VIZZIONPAY_PUBLIC_KEY"] || "").trim();
  const vizzionSec = (env["VIZZIONPAY_SECRET_KEY"] || "").trim();
  if (!vizzionPub || !vizzionSec) return null;
  return {
    provider: "vizzionpay",
    publicKey: vizzionPub,
    secretKey: vizzionSec,
  };
}

export function getPaymentGatewayConfig(
  env: Record<string, string | undefined> = defaultEnv(),
  options?: { overrideProvider?: PaymentProvider | null },
): PaymentGatewayConfig | null {
  const override = options && "overrideProvider" in options ? options.overrideProvider ?? null : null;
  const envProvider = parseExplicitProvider(env["PAYMENT_PROVIDER"]);
  const chosen = override ?? envProvider;

  if (chosen === "vtxpag") {
    return getProviderConfig("vtxpag", env);
  }
  if (chosen === "hidefy") {
    return getProviderConfig("hidefy", env);
  }
  if (chosen === "liberpay") {
    return getProviderConfig("liberpay", env);
  }
  if (chosen === "vizzionpay") {
    return getProviderConfig("vizzionpay", env);
  }
  if (chosen === "syncpay") {
    return getProviderConfig("syncpay", env);
  }

  // Automatic mode: vtxpag when configured, then HideFy, then SyncPay, then LiberPay, then VizzionPay.
  return (
    getProviderConfig("vtxpag", env) ??
    getProviderConfig("hidefy", env) ??
    getProviderConfig("syncpay", env) ??
    getProviderConfig("liberpay", env) ??
    getProviderConfig("vizzionpay", env)
  );
}

/**
 * Secret-free gateway status payload for the authenticated admin dashboard.
 * Never returns API keys, secrets, or masked credential fragments.
 */
export function getPaymentGatewaysStatus(
  env: Record<string, string | undefined> = defaultEnv(),
  overrideProvider: PaymentProvider | null = runtimePaymentProviderOverride,
): PaymentGatewaysStatus {
  let vtxpagCfg: VtxPagConfig | null = null;
  try {
    const cfg = getProviderConfig("vtxpag", env);
    if (cfg && cfg.provider === "vtxpag") vtxpagCfg = cfg;
  } catch {
    vtxpagCfg = null;
  }

  let hidefyCfg: HideFyConfig | null = null;
  try {
    const cfg = getProviderConfig("hidefy", env);
    if (cfg && cfg.provider === "hidefy") hidefyCfg = cfg;
  } catch {
    hidefyCfg = null;
  }

  let liberCfg: LiberPayConfig | null = null;
  try {
    const cfg = getProviderConfig("liberpay", env);
    if (cfg && cfg.provider === "liberpay") liberCfg = cfg;
  } catch {
    liberCfg = null;
  }

  const vizzionCfg = getProviderConfig("vizzionpay", env);
  const syncCfg = getProviderConfig("syncpay", env);
  const envProvider = parseExplicitProvider(env["PAYMENT_PROVIDER"]);
  const activeCfg = (() => {
    try {
      return getPaymentGatewayConfig(env, { overrideProvider });
    } catch {
      return null;
    }
  })();

  const selectionSource: "admin" | "env" | "auto" = overrideProvider
    ? "admin"
    : envProvider
      ? "env"
      : "auto";

  return {
    activeProvider: activeCfg?.provider ?? null,
    selectionSource,
    adminOverride: overrideProvider,
    envProvider,
    providers: {
      vtxpag: {
        configured: Boolean(vtxpagCfg),
        apiBaseUrl: vtxpagCfg?.apiBaseUrl ?? null,
        productCodeConfigured: Boolean(vtxpagCfg?.productCode),
        webhookSecretConfigured: Boolean(vtxpagCfg?.webhookSecret),
        splitsCount: vtxpagCfg?.splits?.length ?? 0,
        supportsPix: true,
        supportsCard: false,
      },
      hidefy: {
        configured: Boolean(hidefyCfg),
        apiBaseUrl: hidefyCfg?.apiBaseUrl ?? null,
        mode: hidefyCfg?.mode ?? null,
        webhookSecretConfigured: Boolean(hidefyCfg?.webhookSecret),
        supportsPix: true,
        supportsCard: false,
      },
      liberpay: {
        configured: Boolean(liberCfg),
        apiBaseUrl: liberCfg?.apiBaseUrl ?? null,
        authMode: liberCfg?.authMode ?? null,
        pixCreatePath: liberCfg?.pixCreatePath ?? null,
        supportsPix: true,
        supportsCard: false,
      },
      vizzionpay: {
        configured: Boolean(vizzionCfg),
        supportsPix: true,
        supportsCard: true,
      },
      syncpay: {
        configured: Boolean(syncCfg),
        supportsPix: true,
        supportsCard: false,
      },
    },
  };
}
