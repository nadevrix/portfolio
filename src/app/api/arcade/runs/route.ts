import { makeArcadeAnchorPayload } from "@/arcade/chain";
import { saveVerifiedArcadeRun } from "@/arcade/data";
import { ArcadeProofError, verifyArcadeSubmission } from "@/arcade/engine";
import { ArcadeHttpError, arcadeError, arcadeJson, arcadeOptions, getArcadeOrigin, readArcadeJson } from "@/arcade/http";
import { consumeArcadeRateLimit, requireArcadePlayer } from "@/arcade/security";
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
    const requestFingerprintHash = await consumeArcadeRateLimit(request, "submit");
    const player = await requireArcadePlayer(request);
    const body = await readArcadeJson(request);
    let verified;
    try {
      verified = await verifyArcadeSubmission(body);
    } catch (error) {
      if (error instanceof ArcadeProofError) {
        throw new ArcadeHttpError(422, error.message);
      }
      throw error;
    }
    const stored = await saveVerifiedArcadeRun(
      player.id,
      verified,
      requestFingerprintHash,
    );
    if (!stored) throw new ArcadeHttpError(409, "Proof was already submitted");
    return arcadeJson(
      origin,
      {
        ok: true,
        run: {
          alias: player.alias,
          anchor: makeArcadeAnchorPayload(stored.id, verified),
          game: verified.game,
          id: stored.id,
          proofHash: verified.proofHash,
          score: stored.score,
          variant: verified.variant,
          verifiedAt: stored.verifiedAt.toISOString(),
        },
      },
      201,
    );
  } catch (error) {
    return arcadeError(origin, error);
  }
}
