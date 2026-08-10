import "server-only";

import { getArcadeRunForPlayer, saveArcadeChainEvidence } from "@/arcade/data";
import { ArcadeHttpError } from "@/arcade/http";
import type { VerifiedArcadeRun } from "@/arcade/types";

const ADDRESS = /^0x[0-9a-f]{40}$/i;
const TRANSACTION_HASH = /^0x[0-9a-f]{64}$/i;
const PROOF_ACCEPTED_TOPIC =
  "0xfbdb11d56c129657c5d9fff0e4554952472e84d9925efdc52612d68ec3119f43";
const ARBITRUM_SEPOLIA_RPC = "https://sepolia-rollup.arbitrum.io/rpc";

type RpcReceipt = {
  blockNumber: string;
  status: string;
  to: string | null;
  transactionHash: string;
  logs: Array<{ address: string; topics: string[] }>;
};

function contractAddress() {
  const value = process.env.ARCADE_STYLUS_CONTRACT?.trim();
  return value && ADDRESS.test(value) ? value.toLowerCase() : null;
}

function hashSeed(value: string) {
  let hash = 0xcbf2_9ce4_8422_2325n;
  for (const byte of new TextEncoder().encode(value)) {
    hash ^= BigInt(byte);
    hash = BigInt.asUintN(64, hash * 0x0000_0100_0000_01b3n);
  }
  return hash;
}

async function rpc<T>(method: string, params: unknown[]) {
  const response = await fetch(
    process.env.ARBITRUM_SEPOLIA_RPC_URL?.trim() || ARBITRUM_SEPOLIA_RPC,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: 1, jsonrpc: "2.0", method, params }),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    },
  );
  if (!response.ok) throw new ArcadeHttpError(503, "Arbitrum RPC is unavailable");
  const payload = (await response.json()) as { error?: unknown; result?: T };
  if (payload.error || payload.result === undefined) {
    throw new ArcadeHttpError(503, "Arbitrum RPC rejected the request");
  }
  return payload.result;
}

export function makeArcadeAnchorPayload(runId: string, run: VerifiedArcadeRun) {
  const contract = contractAddress();
  if (!contract || run.game !== "hashrush") return null;
  const proof = run.proof as { attempts: number; difficulty: number; nonce: number };
  return {
    attempts: proof.attempts,
    chainId: 421614,
    contractAddress: contract,
    difficulty: proof.difficulty,
    methodSelector: "0xa834d510",
    nonce: proof.nonce,
    proofId: `0x${run.proofHash}`,
    runId,
    score: run.score,
    seed: `0x${hashSeed(run.seed).toString(16).padStart(16, "0")}`,
  };
}

export async function registerArcadeChainEvidence(input: {
  playerId: string;
  runId: string;
  transactionHash: string;
}) {
  const contract = contractAddress();
  if (!contract) throw new ArcadeHttpError(503, "Stylus contract is not configured");
  if (!TRANSACTION_HASH.test(input.transactionHash)) {
    throw new ArcadeHttpError(400, "transactionHash is invalid");
  }

  const run = await getArcadeRunForPlayer(input.runId, input.playerId);
  if (!run) throw new ArcadeHttpError(404, "Verified run was not found");
  if (run.game !== "hashrush") {
    throw new ArcadeHttpError(422, "Only HashRush proofs are anchored in v0.1.0");
  }

  const transactionHash = input.transactionHash.toLowerCase();
  const receipt = await rpc<RpcReceipt | null>("eth_getTransactionReceipt", [
    transactionHash,
  ]);
  if (!receipt) throw new ArcadeHttpError(409, "Transaction is still pending");
  if (receipt.status !== "0x1" || receipt.to?.toLowerCase() !== contract) {
    throw new ArcadeHttpError(422, "Transaction did not execute the configured contract");
  }

  const blockNumber = Number.parseInt(receipt.blockNumber, 16);
  const latestBlock = Number.parseInt(await rpc<string>("eth_blockNumber", []), 16);
  if (!Number.isSafeInteger(blockNumber) || latestBlock - blockNumber + 1 < 2) {
    throw new ArcadeHttpError(409, "Transaction needs another confirmation");
  }

  const expectedProofTopic = `0x${run.proofHash}`.toLowerCase();
  const acceptedLog = receipt.logs.find(
    (log) =>
      log.address.toLowerCase() === contract &&
      log.topics[0]?.toLowerCase() === PROOF_ACCEPTED_TOPIC &&
      log.topics[1]?.toLowerCase() === expectedProofTopic,
  );
  if (!acceptedLog) {
    throw new ArcadeHttpError(422, "Transaction does not attest this verified proof");
  }

  const stored = await saveArcadeChainEvidence({
    blockNumber,
    contractAddress: contract,
    runId: run.id,
    transactionHash,
  });
  if (!stored) throw new ArcadeHttpError(409, "Transaction evidence already exists");
  return stored;
}
