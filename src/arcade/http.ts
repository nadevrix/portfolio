import "server-only";

const productionOrigins = new Set([
  "https://arcade.nadevrix.dpdns.org",
  "https://compute-arcade.vercel.app",
]);
const developmentOrigins = new Set([
  "http://127.0.0.1:4173",
  "http://localhost:4173",
]);
const MAX_JSON_BYTES = 32 * 1024;

export class ArcadeHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ArcadeHttpError";
  }
}

function isAllowedOrigin(origin: string) {
  return productionOrigins.has(origin) ||
    (process.env.NODE_ENV !== "production" && developmentOrigins.has(origin));
}

export function getArcadeOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !isAllowedOrigin(origin)) {
    throw new ArcadeHttpError(403, "Origin is not allowed");
  }
  return origin;
}

export function arcadeCorsHeaders(origin: string) {
  return {
    "Access-Control-Allow-Headers": "Authorization, Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Origin": origin,
    "Cache-Control": "no-store",
    Vary: "Origin",
    "X-Content-Type-Options": "nosniff",
  };
}

export function arcadeJson(
  origin: string,
  body: Record<string, unknown>,
  status = 200,
) {
  return Response.json(body, {
    status,
    headers: arcadeCorsHeaders(origin),
  });
}

export function arcadeOptions(request: Request) {
  try {
    const origin = getArcadeOrigin(request);
    return new Response(null, { status: 204, headers: arcadeCorsHeaders(origin) });
  } catch (error) {
    const status = error instanceof ArcadeHttpError ? error.status : 500;
    return new Response(null, { status });
  }
}

export async function readArcadeJson(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";", 1)[0];
  if (contentType !== "application/json") {
    throw new ArcadeHttpError(415, "Content-Type must be application/json");
  }
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_JSON_BYTES) {
    throw new ArcadeHttpError(413, "Request body is too large");
  }
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > MAX_JSON_BYTES) {
    throw new ArcadeHttpError(413, "Request body is too large");
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new ArcadeHttpError(400, "Request body is not valid JSON");
  }
}

export function arcadeError(origin: string, error: unknown) {
  if (error instanceof ArcadeHttpError) {
    return arcadeJson(origin, { ok: false, error: error.message }, error.status);
  }
  console.error("[arcade-api] unexpected error", {
    reason: error instanceof Error ? error.message : "unknown",
  });
  return arcadeJson(origin, { ok: false, error: "Service unavailable" }, 503);
}
