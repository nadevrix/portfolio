import "server-only";

import { createHash, createHmac, randomBytes } from "node:crypto";
import { and, count, eq, gt, lt } from "drizzle-orm";
import { ArcadeHttpError } from "@/arcade/http";
import { getDatabase } from "@/db/client";
import { arcadeApiEvents, arcadePlayers } from "@/db/schema";

type ArcadeAction = "profile" | "submit";
const limits: Record<ArcadeAction, { maximum: number; windowMs: number }> = {
  profile: { maximum: 4, windowMs: 24 * 60 * 60 * 1_000 },
  submit: { maximum: 30, windowMs: 15 * 60 * 1_000 },
};
let lastCleanup = 0;

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function getRequestAddress(request: Request) {
  return (
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim() ??
    "unknown"
  );
}

function getArcadeSalt() {
  const salt = process.env.CONTACT_HASH_SALT;
  if (!salt || salt.length < 32) throw new Error("CONTACT_HASH_SALT is not configured");
  return salt;
}

export function arcadeRequestFingerprint(request: Request) {
  return createHmac("sha256", getArcadeSalt())
    .update(`arcade:v1:${getRequestAddress(request)}`)
    .digest("hex");
}

export async function consumeArcadeRateLimit(
  request: Request,
  action: ArcadeAction,
) {
  const now = new Date();
  const nowMs = now.getTime();
  const db = getDatabase();
  if (nowMs - lastCleanup > 60 * 60 * 1_000) {
    lastCleanup = nowMs;
    await db.delete(arcadeApiEvents).where(lt(arcadeApiEvents.expiresAt, now));
  }
  const fingerprintHash = arcadeRequestFingerprint(request);
  const limit = limits[action];
  const [usage] = await db
    .select({ total: count(arcadeApiEvents.id) })
    .from(arcadeApiEvents)
    .where(
      and(
        eq(arcadeApiEvents.fingerprintHash, fingerprintHash),
        eq(arcadeApiEvents.action, action),
        gt(arcadeApiEvents.expiresAt, now),
      ),
    );
  if ((usage?.total ?? 0) >= limit.maximum) {
    throw new ArcadeHttpError(429, "Rate limit exceeded");
  }
  await db.insert(arcadeApiEvents).values({
    action,
    expiresAt: new Date(nowMs + limit.windowMs),
    fingerprintHash,
  });
  return fingerprintHash;
}

export function createArcadeProfileToken() {
  return `ca_${randomBytes(32).toString("base64url")}`;
}

export function hashArcadeProfileToken(token: string) {
  return sha256(token);
}

export async function requireArcadePlayer(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ca_") || authorization.length > 128) {
    throw new ArcadeHttpError(401, "Player token is required");
  }
  const token = authorization.slice("Bearer ".length);
  const [player] = await getDatabase()
    .select({
      alias: arcadePlayers.alias,
      id: arcadePlayers.id,
      status: arcadePlayers.status,
    })
    .from(arcadePlayers)
    .where(eq(arcadePlayers.tokenHash, hashArcadeProfileToken(token)))
    .limit(1);
  if (!player || player.status !== "active") {
    throw new ArcadeHttpError(401, "Player token is invalid");
  }
  await getDatabase()
    .update(arcadePlayers)
    .set({ lastSeenAt: new Date(), updatedAt: new Date() })
    .where(eq(arcadePlayers.id, player.id));
  return player;
}
