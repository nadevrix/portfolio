import "server-only";

import { and, desc, eq, gte } from "drizzle-orm";
import type { ArcadeGame, VerifiedArcadeRun } from "@/arcade/types";
import { getDatabase } from "@/db/client";
import {
  arcadeChainEvidence,
  arcadePlayers,
  arcadeRuns,
} from "@/db/schema";

export async function saveVerifiedArcadeRun(
  playerId: string,
  run: VerifiedArcadeRun,
  requestFingerprintHash: string,
) {
  const [stored] = await getDatabase()
    .insert(arcadeRuns)
    .values({
      engineVersion: run.engineVersion,
      game: run.game,
      playerId,
      proof: { ...run.proof, variant: run.variant },
      proofHash: run.proofHash,
      requestFingerprintHash,
      resultFingerprint: run.resultFingerprint,
      score: run.score,
      seed: run.seed,
    })
    .onConflictDoNothing({
      target: [arcadeRuns.playerId, arcadeRuns.proofHash],
    })
    .returning({
      createdAt: arcadeRuns.createdAt,
      id: arcadeRuns.id,
      score: arcadeRuns.score,
      verifiedAt: arcadeRuns.verifiedAt,
    });
  return stored ?? null;
}

export async function getArcadeRunForPlayer(runId: string, playerId: string) {
  const [run] = await getDatabase()
    .select({
      game: arcadeRuns.game,
      id: arcadeRuns.id,
      playerId: arcadeRuns.playerId,
      proof: arcadeRuns.proof,
      proofHash: arcadeRuns.proofHash,
      score: arcadeRuns.score,
      seed: arcadeRuns.seed,
    })
    .from(arcadeRuns)
    .where(and(eq(arcadeRuns.id, runId), eq(arcadeRuns.playerId, playerId)))
    .limit(1);
  return run ?? null;
}

export async function saveArcadeChainEvidence(input: {
  runId: string;
  contractAddress: string;
  transactionHash: string;
  blockNumber: number;
}) {
  const [stored] = await getDatabase()
    .insert(arcadeChainEvidence)
    .values({
      attestedAt: new Date(),
      blockNumber: input.blockNumber,
      chainId: 421614,
      contractAddress: input.contractAddress,
      network: "Arbitrum Sepolia",
      runId: input.runId,
      status: "verified",
      transactionHash: input.transactionHash,
    })
    .onConflictDoNothing({ target: arcadeChainEvidence.transactionHash })
    .returning({
      blockNumber: arcadeChainEvidence.blockNumber,
      chainId: arcadeChainEvidence.chainId,
      contractAddress: arcadeChainEvidence.contractAddress,
      transactionHash: arcadeChainEvidence.transactionHash,
    });
  return stored ?? null;
}

export async function getArcadeLeaderboard(options: {
  game: ArcadeGame;
  period: "week" | "all";
  variant?: string;
  limit: number;
}) {
  const conditions = [
    eq(arcadeRuns.game, options.game),
    eq(arcadeRuns.published, true),
    eq(arcadePlayers.status, "active"),
  ];
  if (options.period === "week") {
    conditions.push(gte(arcadeRuns.verifiedAt, new Date(Date.now() - 7 * 86_400_000)));
  }
  const rows = await getDatabase()
    .select({
      alias: arcadePlayers.alias,
      blockNumber: arcadeChainEvidence.blockNumber,
      chainId: arcadeChainEvidence.chainId,
      contractAddress: arcadeChainEvidence.contractAddress,
      engineVersion: arcadeRuns.engineVersion,
      playerId: arcadeRuns.playerId,
      proof: arcadeRuns.proof,
      proofHash: arcadeRuns.proofHash,
      runId: arcadeRuns.id,
      score: arcadeRuns.score,
      transactionHash: arcadeChainEvidence.transactionHash,
      verifiedAt: arcadeRuns.verifiedAt,
    })
    .from(arcadeRuns)
    .innerJoin(arcadePlayers, eq(arcadePlayers.id, arcadeRuns.playerId))
    .leftJoin(arcadeChainEvidence, eq(arcadeChainEvidence.runId, arcadeRuns.id))
    .where(and(...conditions))
    .orderBy(desc(arcadeRuns.score), arcadeRuns.verifiedAt)
    .limit(250);

  const seenPlayers = new Set<string>();
  const selected = [];
  for (const row of rows) {
    const variant =
      row.proof && typeof row.proof === "object" && "variant" in row.proof
        ? String(row.proof.variant)
        : "default";
    if (options.variant && variant !== options.variant) continue;
    if (seenPlayers.has(row.playerId)) continue;
    seenPlayers.add(row.playerId);
    selected.push({
      alias: row.alias,
      chain: row.transactionHash
        ? {
            blockNumber: row.blockNumber,
            chainId: row.chainId,
            contractAddress: row.contractAddress,
            transactionHash: row.transactionHash,
          }
        : null,
      engineVersion: row.engineVersion,
      proofHash: row.proofHash,
      runId: row.runId,
      score: row.score,
      variant,
      verifiedAt: row.verifiedAt.toISOString(),
    });
    if (selected.length >= options.limit) break;
  }
  return selected;
}
