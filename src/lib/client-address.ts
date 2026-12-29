import "server-only";

/**
 * True only inside the Cloudflare Workers runtime. The runtime itself sets this
 * value, so unlike an environment variable it cannot be forgotten in a deploy
 * or copied to another host by mistake (Node.js reports "Node.js/<version>").
 */
function runsOnCloudflare() {
  return (
    typeof navigator !== "undefined" &&
    navigator.userAgent === "Cloudflare-Workers"
  );
}

/**
 * Address of the visitor, used only (hashed) for rate limits.
 *
 * `cf-connecting-ip` is written by Cloudflare on the way in, and a visitor
 * cannot forge it there. Anywhere else it is just another request header that
 * anyone can invent to dodge the limit, so it is ignored outside Workers.
 */
export function getClientAddress(headers: Pick<Headers, "get">): string {
  const cloudflareAddress = runsOnCloudflare()
    ? headers.get("cf-connecting-ip")?.trim()
    : undefined;

  return (
    cloudflareAddress ||
    headers.get("x-real-ip")?.trim() ||
    headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim() ||
    "unknown"
  );
}
