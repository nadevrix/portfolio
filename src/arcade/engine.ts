import "server-only";

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  ARCADE_ENGINE_VERSION,
  isArcadeGame,
  type ArcadeSubmission,
  type VerifiedArcadeRun,
} from "@/arcade/types";

type ArcadeWasmExports = WebAssembly.Exports & {
  memory: WebAssembly.Memory;
  labyrinth_generate: (seedLow: number, seedHigh: number, width: number, height: number) => number;
  labyrinth_fingerprint_low: () => number;
  labyrinth_fingerprint_high: () => number;
  labyrinth_route_buffer: () => number;
  labyrinth_route_capacity: () => number;
  labyrinth_validate_route: (length: number) => number;
  raylab_generate: (seedLow: number, seedHigh: number) => number;
  raylab_mask: () => number;
  raylab_socket_count: () => number;
  raylab_toggle: (index: number) => number;
  raylab_hit_target: () => number;
  raylab_score: () => number;
  raylab_fingerprint_low: () => number;
  raylab_fingerprint_high: () => number;
  colony_generate: (seedLow: number, seedHigh: number) => number;
  colony_toggle: (index: number) => number;
  colony_step: (count: number) => number;
  colony_generation: () => number;
  colony_population: () => number;
  colony_score: (interventions: number) => number;
  colony_fingerprint_low: () => number;
  colony_fingerprint_high: () => number;
  hashrush_verify: (seedLow: number, seedHigh: number, nonce: number, difficulty: number) => number;
  hashrush_hash_low: (seedLow: number, seedHigh: number, nonce: number) => number;
  hashrush_hash_high: (seedLow: number, seedHigh: number, nonce: number) => number;
  hashrush_score: (difficulty: number, attemptsLow: number, attemptsHigh: number) => number;
  pixelforge_generate: (seedLow: number, seedHigh: number, symmetry: number, density: number) => number;
  pixelforge_score_guess: (
    expectedSymmetry: number,
    expectedDensity: number,
    guessedSymmetry: number,
    guessedDensity: number,
  ) => number;
  pixelforge_fingerprint_low: () => number;
  pixelforge_fingerprint_high: () => number;
};

const ENGINE_PATH = path.join(
  process.cwd(),
  "src",
  "arcade",
  "engine",
  "arcade_wasm.wasm",
);
const MAX_SEED_LENGTH = 80;
const HEX_64 = /^[0-9a-f]{16}$/;
const HASHRUSH_BATCH = 25_000;
let compiledEngine: Promise<WebAssembly.Module> | undefined;

export class ArcadeProofError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ArcadeProofError";
  }
}

function getCompiledEngine() {
  compiledEngine ??= readFile(ENGINE_PATH).then((bytes) => WebAssembly.compile(bytes));
  return compiledEngine;
}

async function instantiateEngine() {
  const instance = await WebAssembly.instantiate(await getCompiledEngine());
  return instance.exports as ArcadeWasmExports;
}

function asRecord(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ArcadeProofError(`${label} must be an object`);
  }
  return value as Record<string, unknown>;
}

function asInteger(
  value: unknown,
  label: string,
  minimum: number,
  maximum: number,
) {
  if (!Number.isInteger(value) || (value as number) < minimum || (value as number) > maximum) {
    throw new ArcadeProofError(`${label} is outside the accepted range`);
  }
  return value as number;
}

function asIntegerArray(
  value: unknown,
  label: string,
  maximumLength: number,
  minimum: number,
  maximum: number,
) {
  if (!Array.isArray(value) || value.length > maximumLength) {
    throw new ArcadeProofError(`${label} is invalid`);
  }
  return value.map((item, index) =>
    asInteger(item, `${label}[${index}]`, minimum, maximum),
  );
}

function normalizeSeed(value: unknown) {
  if (typeof value !== "string") throw new ArcadeProofError("seed is required");
  const seed = value.normalize("NFKC").trim();
  if (
    seed.length < 1 ||
    seed.length > MAX_SEED_LENGTH ||
    /[\u0000-\u001f\u007f]/u.test(seed)
  ) {
    throw new ArcadeProofError("seed is invalid");
  }
  return seed;
}

function normalizeFingerprint(value: unknown) {
  if (typeof value !== "string" || !HEX_64.test(value.toLowerCase())) {
    throw new ArcadeProofError("resultFingerprint is invalid");
  }
  return value.toLowerCase();
}

function hashSeed(value: string) {
  let hash = 0xcbf2_9ce4_8422_2325n;
  for (const byte of new TextEncoder().encode(value)) {
    hash ^= BigInt(byte);
    hash = BigInt.asUintN(64, hash * 0x0000_0100_0000_01b3n);
  }
  return {
    value: hash,
    high: Number((hash >> 32n) & 0xffff_ffffn),
    low: Number(hash & 0xffff_ffffn),
  };
}

function hex64(high: number, low: number) {
  return `${(high >>> 0).toString(16).padStart(8, "0")}${(low >>> 0)
    .toString(16)
    .padStart(8, "0")}`;
}

function stableJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  const record = value as Record<string, unknown>;
  return `{${Object.keys(record)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${stableJson(record[key])}`)
    .join(",")}}`;
}

function assertClaimedResult(
  submission: ArcadeSubmission,
  score: number,
  fingerprint: string,
) {
  if (submission.score !== score || submission.resultFingerprint !== fingerprint) {
    throw new ArcadeProofError("claimed result does not match the Rust engine");
  }
  if (score <= 0 || score > 10_000) {
    throw new ArcadeProofError("score is not eligible for the leaderboard");
  }
}

function finalize(
  submission: ArcadeSubmission,
  proof: Record<string, unknown>,
  score: number,
  fingerprint: string,
  variant: string,
): VerifiedArcadeRun {
  assertClaimedResult(submission, score, fingerprint);
  const canonical = {
    engineVersion: ARCADE_ENGINE_VERSION,
    game: submission.game,
    seed: submission.seed,
    proof,
    resultFingerprint: fingerprint,
    score,
  } as const;
  return {
    ...canonical,
    variant,
    proofHash: createHash("sha256").update(stableJson(canonical)).digest("hex"),
  };
}

async function verifyLabyrinth(submission: ArcadeSubmission) {
  const proof = asRecord(submission.proof, "proof");
  const side = asInteger(proof.side, "proof.side", 7, 31);
  if (side % 2 === 0) throw new ArcadeProofError("proof.side must be odd");
  const route = asIntegerArray(proof.route, "proof.route", 3_844, 0, 3);
  const seed = hashSeed(submission.seed);
  const engine = await instantiateEngine();

  if ((engine.labyrinth_generate(seed.low, seed.high, side, side) >>> 0) !== 1) {
    throw new ArcadeProofError("labyrinth generation failed");
  }
  if (route.length > (engine.labyrinth_route_capacity() >>> 0)) {
    throw new ArcadeProofError("route is too long");
  }
  const pointer = engine.labyrinth_route_buffer() >>> 0;
  new Uint8Array(engine.memory.buffer, pointer, route.length).set(route);
  const score = engine.labyrinth_validate_route(route.length) >>> 0;
  const fingerprint = hex64(
    engine.labyrinth_fingerprint_high(),
    engine.labyrinth_fingerprint_low(),
  );
  return finalize(submission, { side, route }, score, fingerprint, `${side}x${side}`);
}

async function verifyRayLab(submission: ArcadeSubmission) {
  const proof = asRecord(submission.proof, "proof");
  const finalMask = asInteger(proof.finalMask, "proof.finalMask", 0, 255);
  const seed = hashSeed(submission.seed);
  const engine = await instantiateEngine();
  engine.raylab_generate(seed.low, seed.high);
  const initialMask = engine.raylab_mask() >>> 0;
  const socketCount = engine.raylab_socket_count() >>> 0;

  if (finalMask >= 2 ** socketCount) {
    throw new ArcadeProofError("proof.finalMask exceeds the puzzle size");
  }
  for (let index = 0; index < socketCount; index += 1) {
    if (((initialMask ^ finalMask) & (1 << index)) !== 0) engine.raylab_toggle(index);
  }
  if ((engine.raylab_hit_target() >>> 0) !== 1) {
    throw new ArcadeProofError("the submitted mirror mask misses the target");
  }
  const score = engine.raylab_score() >>> 0;
  const fingerprint = hex64(
    engine.raylab_fingerprint_high(),
    engine.raylab_fingerprint_low(),
  );
  return finalize(submission, { finalMask }, score, fingerprint, "8-mirrors");
}

async function verifyColony(submission: ArcadeSubmission) {
  const proof = asRecord(submission.proof, "proof");
  const interventions = asIntegerArray(
    proof.interventions,
    "proof.interventions",
    12,
    0,
    1_023,
  );
  const seed = hashSeed(submission.seed);
  const engine = await instantiateEngine();
  engine.colony_generate(seed.low, seed.high);

  for (const index of interventions) {
    if ((engine.colony_toggle(index) >>> 0) !== 1) {
      throw new ArcadeProofError("proof.interventions contains an invalid cell");
    }
  }
  engine.colony_step(100);
  if ((engine.colony_generation() >>> 0) !== 100 || (engine.colony_population() >>> 0) === 0) {
    throw new ArcadeProofError("the colony did not survive 100 generations");
  }
  const score = engine.colony_score(interventions.length) >>> 0;
  const fingerprint = hex64(
    engine.colony_fingerprint_high(),
    engine.colony_fingerprint_low(),
  );
  return finalize(
    submission,
    { interventions },
    score,
    fingerprint,
    "100-generations",
  );
}

async function verifyHashRush(submission: ArcadeSubmission) {
  const proof = asRecord(submission.proof, "proof");
  const difficulty = asInteger(proof.difficulty, "proof.difficulty", 14, 20);
  const nonce = asInteger(proof.nonce, "proof.nonce", 0, 25_000_000);
  const attempts = asInteger(proof.attempts, "proof.attempts", 1, 25_025_000);
  const expectedAttempts = Math.ceil((nonce + 1) / HASHRUSH_BATCH) * HASHRUSH_BATCH;
  if (attempts !== expectedAttempts) {
    throw new ArcadeProofError("proof.attempts is not the canonical batch count");
  }
  const seed = hashSeed(submission.seed);
  const engine = await instantiateEngine();
  if ((engine.hashrush_verify(seed.low, seed.high, nonce, difficulty) >>> 0) !== 1) {
    throw new ArcadeProofError("nonce does not satisfy the challenge");
  }
  const score = engine.hashrush_score(difficulty, attempts >>> 0, 0) >>> 0;
  const fingerprint = hex64(
    engine.hashrush_hash_high(seed.low, seed.high, nonce),
    engine.hashrush_hash_low(seed.low, seed.high, nonce),
  );
  return finalize(
    submission,
    { attempts, difficulty, nonce },
    score,
    fingerprint,
    `${difficulty}-bit`,
  );
}

async function verifyPixelForge(submission: ArcadeSubmission) {
  const proof = asRecord(submission.proof, "proof");
  const guessedSymmetry = asInteger(
    proof.guessedSymmetry,
    "proof.guessedSymmetry",
    0,
    2,
  );
  const guessedDensity = asInteger(
    proof.guessedDensity,
    "proof.guessedDensity",
    25,
    70,
  );
  if (![25, 40, 55, 70].includes(guessedDensity)) {
    throw new ArcadeProofError("proof.guessedDensity is invalid");
  }
  const seed = hashSeed(submission.seed);
  const densities = [25, 40, 55, 70];
  const expectedSymmetry = Number(seed.value % 3n);
  const expectedDensity = densities[Number((seed.value >> 8n) % 4n)];
  const engine = await instantiateEngine();
  if (
    (engine.pixelforge_generate(
      seed.low,
      seed.high,
      guessedSymmetry,
      guessedDensity,
    ) >>> 0) !== 1
  ) {
    throw new ArcadeProofError("candidate generation failed");
  }
  const score = engine.pixelforge_score_guess(
    expectedSymmetry,
    expectedDensity,
    guessedSymmetry,
    guessedDensity,
  ) >>> 0;
  const fingerprint = hex64(
    engine.pixelforge_fingerprint_high(),
    engine.pixelforge_fingerprint_low(),
  );
  return finalize(
    submission,
    { guessedDensity, guessedSymmetry },
    score,
    fingerprint,
    "procedural-memory",
  );
}

export async function verifyArcadeSubmission(value: unknown) {
  const input = asRecord(value, "submission");
  if (!isArcadeGame(input.game)) throw new ArcadeProofError("game is invalid");
  if (input.engineVersion !== ARCADE_ENGINE_VERSION) {
    throw new ArcadeProofError("engineVersion is unsupported");
  }
  const submission: ArcadeSubmission = {
    game: input.game,
    engineVersion: ARCADE_ENGINE_VERSION,
    seed: normalizeSeed(input.seed),
    score: asInteger(input.score, "score", 1, 10_000),
    resultFingerprint: normalizeFingerprint(input.resultFingerprint),
    proof: asRecord(input.proof, "proof"),
  };

  switch (submission.game) {
    case "labyrinth":
      return verifyLabyrinth(submission);
    case "raylab":
      return verifyRayLab(submission);
    case "colony":
      return verifyColony(submission);
    case "hashrush":
      return verifyHashRush(submission);
    case "pixelforge":
      return verifyPixelForge(submission);
  }
}
