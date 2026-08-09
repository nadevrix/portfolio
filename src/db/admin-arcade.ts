import "server-only";

import { desc, eq } from "drizzle-orm";
import { requireAdminSession } from "@/auth/admin";
import { getDatabase } from "./client";
import { arcadePlayers, arcadeRuns } from "./schema";

export const arcadePlayerStatuses = ["active", "hidden", "banned"] as const;
export type ArcadePlayerStatus = (typeof arcadePlayerStatuses)[number];

export function isArcadePlayerStatus(value: string): value is ArcadePlayerStatus {
  return arcadePlayerStatuses.includes(value as ArcadePlayerStatus);
}

export async function listAdminArcadeRuns() {
  await requireAdminSession();
  return getDatabase()
    .select({
      alias: arcadePlayers.alias,
      game: arcadeRuns.game,
      playerId: arcadePlayers.id,
      playerStatus: arcadePlayers.status,
      proofHash: arcadeRuns.proofHash,
      published: arcadeRuns.published,
      runId: arcadeRuns.id,
      score: arcadeRuns.score,
      variantProof: arcadeRuns.proof,
      verifiedAt: arcadeRuns.verifiedAt,
    })
    .from(arcadeRuns)
    .innerJoin(arcadePlayers, eq(arcadePlayers.id, arcadeRuns.playerId))
    .orderBy(desc(arcadeRuns.verifiedAt))
    .limit(100);
}

export async function updateAdminArcadePlayerStatus(
  playerId: string,
  status: ArcadePlayerStatus,
) {
  await requireAdminSession();
  const [updated] = await getDatabase()
    .update(arcadePlayers)
    .set({ status, updatedAt: new Date() })
    .where(eq(arcadePlayers.id, playerId))
    .returning({ id: arcadePlayers.id });
  if (!updated) throw new Error("Arcade player not found");
}

export async function updateAdminArcadeRunVisibility(
  runId: string,
  published: boolean,
) {
  await requireAdminSession();
  const [updated] = await getDatabase()
    .update(arcadeRuns)
    .set({ published, updatedAt: new Date() })
    .where(eq(arcadeRuns.id, runId))
    .returning({ id: arcadeRuns.id });
  if (!updated) throw new Error("Arcade run not found");
}
