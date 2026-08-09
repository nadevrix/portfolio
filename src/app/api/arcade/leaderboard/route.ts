import { getArcadeLeaderboard } from "@/arcade/data";
import { ArcadeHttpError, arcadeError, arcadeJson, arcadeOptions, getArcadeOrigin } from "@/arcade/http";
import { isArcadeGame } from "@/arcade/types";
import { isDatabaseConfigured } from "@/db/client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function OPTIONS(request: Request) {
  return arcadeOptions(request);
}

export async function GET(request: Request) {
  let origin = "https://compute-arcade.vercel.app";
  try {
    origin = getArcadeOrigin(request);
    if (!isDatabaseConfigured()) throw new ArcadeHttpError(503, "Database unavailable");
    const url = new URL(request.url);
    const game = url.searchParams.get("game");
    if (!isArcadeGame(game)) throw new ArcadeHttpError(400, "Game is invalid");
    const period = url.searchParams.get("period") === "all" ? "all" : "week";
    const variantValue = url.searchParams.get("variant")?.trim();
    const variant = variantValue && variantValue.length <= 32 ? variantValue : undefined;
    const requestedLimit = Number(url.searchParams.get("limit") ?? 10);
    const limit = Number.isInteger(requestedLimit)
      ? Math.max(1, Math.min(requestedLimit, 25))
      : 10;
    const entries = await getArcadeLeaderboard({ game, limit, period, variant });
    return arcadeJson(origin, {
      entries,
      game,
      generatedAt: new Date().toISOString(),
      ok: true,
      period,
      variant: variant ?? null,
    });
  } catch (error) {
    return arcadeError(origin, error);
  }
}
