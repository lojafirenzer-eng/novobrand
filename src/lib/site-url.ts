// Endereço público oficial da loja. Usado para montar links absolutos nos metadados
// (og:image, og:url, canonical), que o X, o TikTok e o WhatsApp exigem absolutos.
export const SITE_URL = "https://www.croca.shop";

export function absUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return SITE_URL + (path.startsWith("/") ? path : `/${path}`);
}
