import { registerArcadeChainEvidence } from "@/arcade/chain";
import {
  ArcadeHttpError,
  arcadeError,
  arcadeJson,
  arcadeOptions,
  getArcadeOrigin,
  readArcadeJson,
} from "@/arcade/http";
import { requireArcadePlayer } from "@/arcade/security";
import { isDatabaseConfigured } from "@/db/client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function OPTIONS(request: Request) {
  return arcadeOptions(request);
}

export async function POST(request: Request) {
  let origin = "https://compute-arcade.vercel.app";
  try {
    origin = getArcadeOrigin(request);
    if (!isDatabaseConfigured()) throw new ArcadeHttpError(503, "Database unavailable");
    const player = await requireArcadePlayer(request);
    const body = await readArcadeJson(request);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new ArcadeHttpError(400, "Request body is invalid");
    }
    const { runId, transactionHash } = body as Record<string, unknown>;
    if (typeof runId !== "string" || typeof transactionHash !== "string") {
      throw new ArcadeHttpError(400, "runId and transactionHash are required");
    }
    const evidence = await registerArcadeChainEvidence({
      playerId: player.id,
      runId,
      transactionHash,
    });
    return arcadeJson(origin, { evidence, ok: true }, 201);
  } catch (error) {
    return arcadeError(origin, error);
  }
}
