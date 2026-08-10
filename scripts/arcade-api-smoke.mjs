import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import { neon } from "@neondatabase/serverless";

const apiBase = process.env.ARCADE_TEST_API ?? "http://127.0.0.1:3000/api/arcade";
const origin = process.env.ARCADE_TEST_ORIGIN ?? "http://127.0.0.1:4173";
const connectionString = process.env.DATABASE_URL;
assert.ok(connectionString, "DATABASE_URL is required for smoke-test cleanup");
const sql = neon(connectionString);
const alias = `test_${randomBytes(5).toString("hex")}`;
const testAddress = `198.51.100.${1 + (randomBytes(1)[0] % 250)}`;
let playerId;

function hashSeed(value) {
  let hash = 0xcbf2_9ce4_8422_2325n;
  for (const byte of new TextEncoder().encode(value)) {
    hash ^= BigInt(byte);
    hash = BigInt.asUintN(64, hash * 0x0000_0100_0000_01b3n);
  }
  return {
    high: Number((hash >> 32n) & 0xffff_ffffn),
    low: Number(hash & 0xffff_ffffn),
    value: hash,
  };
}

function hex64(high, low) {
  return `${(high >>> 0).toString(16).padStart(8, "0")}${(low >>> 0)
    .toString(16)
    .padStart(8, "0")}`;
}

async function request(path, options = {}) {
  const response = await fetch(`${apiBase}${path}`, {
    ...options,
    headers: {
      Origin: origin,
      "X-Forwarded-For": testAddress,
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });
  return { payload: await response.json(), response };
}

function labyrinthProof(engine) {
  const seedText = "nadevrix-labyrinth-api-test";
  const seed = hashSeed(seedText);
  const side = 21;
  assert.equal(engine.labyrinth_generate(seed.low, seed.high, side, side), 1);
  const start = engine.labyrinth_start() >>> 0;
  const goal = engine.labyrinth_goal() >>> 0;
  const queue = [start];
  const parent = new Map([[start, null]]);
  for (let read = 0; read < queue.length && !parent.has(goal); read += 1) {
    const position = queue[read];
    for (let direction = 0; direction < 4; direction += 1) {
      const next = engine.labyrinth_move(position, direction) >>> 0;
      if (next === 0xffff_ffff || parent.has(next)) continue;
      parent.set(next, { direction, position });
      queue.push(next);
    }
  }
  const route = [];
  for (let cursor = goal; cursor !== start; ) {
    const step = parent.get(cursor);
    assert.ok(step);
    route.push(step.direction);
    cursor = step.position;
  }
  route.reverse();
  new Uint8Array(
    engine.memory.buffer,
    engine.labyrinth_route_buffer(),
    route.length,
  ).set(route);
  return {
    engineVersion: "0.1.0",
    game: "labyrinth",
    proof: { route, side },
    resultFingerprint: hex64(
      engine.labyrinth_fingerprint_high(),
      engine.labyrinth_fingerprint_low(),
    ),
    score: engine.labyrinth_validate_route(route.length) >>> 0,
    seed: seedText,
  };
}

function rayLabProof(engine) {
  const seedText = "nadevrix-raylab-api-test";
  const seed = hashSeed(seedText);
  engine.raylab_generate(seed.low, seed.high);
  let finalMask;
  for (let candidate = 0; candidate < 256; candidate += 1) {
    const current = engine.raylab_mask() >>> 0;
    for (let bit = 0; bit < engine.raylab_socket_count(); bit += 1) {
      if (((current ^ candidate) & (1 << bit)) !== 0) engine.raylab_toggle(bit);
    }
    if ((engine.raylab_hit_target() >>> 0) === 1) {
      finalMask = candidate;
      break;
    }
  }
  assert.notEqual(finalMask, undefined);
  return {
    engineVersion: "0.1.0",
    game: "raylab",
    proof: { finalMask },
    resultFingerprint: hex64(
      engine.raylab_fingerprint_high(),
      engine.raylab_fingerprint_low(),
    ),
    score: engine.raylab_score() >>> 0,
    seed: seedText,
  };
}

function colonyProof(engine) {
  for (let candidate = 0; candidate < 64; candidate += 1) {
    const seedText = `nadevrix-colony-api-${candidate}`;
    const seed = hashSeed(seedText);
    engine.colony_generate(seed.low, seed.high);
    engine.colony_step(100);
    const score = engine.colony_score(0) >>> 0;
    if (score === 0) continue;
    return {
      engineVersion: "0.1.0",
      game: "colony",
      proof: { interventions: [] },
      resultFingerprint: hex64(
        engine.colony_fingerprint_high(),
        engine.colony_fingerprint_low(),
      ),
      score,
      seed: seedText,
    };
  }
  throw new Error("No surviving Colony smoke-test seed found");
}

function hashRushProof(engine) {
  const seedText = "nadevrix-hashrush-api-test";
  const seed = hashSeed(seedText);
  const difficulty = 16;
  const nonce = engine.hashrush_search(seed.low, seed.high, 0, 500_000, difficulty) >>> 0;
  assert.notEqual(nonce, 0xffff_ffff);
  const attempts = Math.ceil((nonce + 1) / 25_000) * 25_000;
  return {
    engineVersion: "0.1.0",
    game: "hashrush",
    proof: { attempts, difficulty, nonce },
    resultFingerprint: hex64(
      engine.hashrush_hash_high(seed.low, seed.high, nonce),
      engine.hashrush_hash_low(seed.low, seed.high, nonce),
    ),
    score: engine.hashrush_score(difficulty, attempts, 0) >>> 0,
    seed: seedText,
  };
}

function pixelForgeProof(engine) {
  const seedText = "nadevrix-pixelforge-api-test";
  const seed = hashSeed(seedText);
  const densities = [25, 40, 55, 70];
  const guessedSymmetry = Number(seed.value % 3n);
  const guessedDensity = densities[Number((seed.value >> 8n) % 4n)];
  engine.pixelforge_generate(seed.low, seed.high, guessedSymmetry, guessedDensity);
  return {
    engineVersion: "0.1.0",
    game: "pixelforge",
    proof: { guessedDensity, guessedSymmetry },
    resultFingerprint: hex64(
      engine.pixelforge_fingerprint_high(),
      engine.pixelforge_fingerprint_low(),
    ),
    score: engine.pixelforge_score_guess(
      guessedSymmetry,
      guessedDensity,
      guessedSymmetry,
      guessedDensity,
    ) >>> 0,
    seed: seedText,
  };
}

try {
  const profile = await request("/profile", {
    body: JSON.stringify({ alias, locale: "es" }),
    method: "POST",
  });
  assert.equal(profile.response.status, 201);
  assert.equal(profile.payload.ok, true);
  assert.equal(profile.payload.player.alias, alias);
  assert.match(profile.payload.token, /^ca_/);
  playerId = profile.payload.player.id;

  const bytes = await readFile(
    new URL("../src/arcade/engine/arcade_wasm.wasm", import.meta.url),
  );
  const { instance } = await WebAssembly.instantiate(bytes);
  const engine = instance.exports;
  const submissions = [
    labyrinthProof(engine),
    rayLabProof(engine),
    colonyProof(engine),
    hashRushProof(engine),
    pixelForgeProof(engine),
  ];

  for (const submission of submissions) {
    const run = await request("/runs", {
      body: JSON.stringify(submission),
      headers: { Authorization: `Bearer ${profile.payload.token}` },
      method: "POST",
    });
    assert.equal(run.response.status, 201, JSON.stringify(run.payload));
    assert.equal(run.payload.run.score, submission.score);
    const leaderboard = await request(
      `/leaderboard?game=${submission.game}&period=all&limit=25`,
    );
    assert.equal(leaderboard.response.status, 200);
    assert.ok(leaderboard.payload.entries.some((entry) => entry.alias === alias));
  }

  const duplicate = await request("/runs", {
    body: JSON.stringify(submissions[0]),
    headers: { Authorization: `Bearer ${profile.payload.token}` },
    method: "POST",
  });
  assert.equal(duplicate.response.status, 409);

  const invalid = await request("/runs", {
    body: JSON.stringify({ ...submissions[4], score: submissions[4].score - 1 }),
    headers: { Authorization: `Bearer ${profile.payload.token}` },
    method: "POST",
  });
  assert.equal(invalid.response.status, 422);

  const status = await request("/status");
  assert.equal(status.response.status, 200);
  assert.equal(status.payload.database, "connected");
  assert.equal(status.payload.engineVersion, "0.1.0");

  console.log(
    JSON.stringify({
      duplicateRejected: true,
      gamesRevalidated: submissions.map(({ game, score }) => ({ game, score })),
      invalidClaimRejected: true,
      leaderboardsVisible: 5,
      profileCreated: true,
    }),
  );
} finally {
  if (playerId) {
    await sql`DELETE FROM arcade_runs WHERE player_id = ${playerId}`;
    await sql`DELETE FROM arcade_players WHERE id = ${playerId}`;
  }
}
