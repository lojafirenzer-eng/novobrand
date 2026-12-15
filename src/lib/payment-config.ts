// Server-only payment gateway configuration supporting dual providers (LiberPay + VizzionPay).
// Reads credentials strictly from process.env (Settings -> Secrets) — never hardcode keys here,
// never import this module in client/browser bundles, and never log or return credentials.

export type PaymentProvider = "liberpay" | "vizzionpay" | "syncpay";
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

export type PaymentGatewayConfig = VizzionPayConfig | LiberPayConfig | SyncPayConfig;

export type PaymentGatewaysStatus = {
  activeProvider: PaymentProvider | null;
  selectionSource: "admin" | "env" | "auto";
  adminOverride: PaymentProvider | null;
  envProvider: PaymentProvider | null;
  providers: {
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

const PRIVATE_HOST_RE =
  /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|::1|\[::1\]|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+|169\.254\.\d+\.\d+|fc[0-9a-f]{2}:|fd[0-9a-f]{2}:|fe80:)$/i;

// Runtime override selectable by an authenticated admin in /admin/recuperacao.
// Keeps both LiberPay and VizzionPay ready so the store owner can switch back and forth anytime.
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
  if (value === "liberpay" || value === "vizzionpay" || value === "syncpay") return value;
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

  if (chosen === "liberpay") {
    return getProviderConfig("liberpay", env);
  }
  if (chosen === "vizzionpay") {
    return getProviderConfig("vizzionpay", env);
  }
  if (chosen === "syncpay") {
    return getProviderConfig("syncpay", env);
  }

  // Automatic mode: SyncPay when configured, then LiberPay, then VizzionPay.
  return getProviderConfig("syncpay", env) ?? getProviderConfig("liberpay", env) ?? getProviderConfig("vizzionpay", env);
}

/**
 * Secret-free gateway status payload for the authenticated admin dashboard.
 * Never returns API keys, secrets, or masked credential fragments.
 */
export function getPaymentGatewaysStatus(
  env: Record<string, string | undefined> = defaultEnv(),
  overrideProvider: PaymentProvider | null = runtimePaymentProviderOverride,
): PaymentGatewaysStatus {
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
