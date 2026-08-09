import { ArcadeHttpError, arcadeError, arcadeJson, arcadeOptions, getArcadeOrigin, readArcadeJson } from "@/arcade/http";
import {
  consumeArcadeRateLimit,
  createArcadeProfileToken,
  hashArcadeProfileToken,
} from "@/arcade/security";
import { getDatabase, isDatabaseConfigured } from "@/db/client";
import { arcadePlayers } from "@/db/schema";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function normalizeAlias(value: unknown) {
  if (typeof value !== "string") throw new ArcadeHttpError(400, "Alias is required");
  const alias = value.normalize("NFKC").trim();
  if (
    alias.length < 3 ||
    alias.length > 24 ||
    !/^[A-Za-z0-9](?:[A-Za-z0-9_-]*[A-Za-z0-9])?$/u.test(alias)
  ) {
    throw new ArcadeHttpError(
      400,
      "Alias must be 3-24 characters using letters, numbers, _ or -",
    );
  }
  return { alias, aliasKey: alias.toLocaleLowerCase("en-US") };
}

function isUniqueViolation(error: unknown) {
  return Boolean(
    error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "23505",
  );
}

export function OPTIONS(request: Request) {
  return arcadeOptions(request);
}

export async function POST(request: Request) {
  let origin = "https://compute-arcade.vercel.app";
  try {
    origin = getArcadeOrigin(request);
    if (!isDatabaseConfigured()) throw new ArcadeHttpError(503, "Database unavailable");
    const body = await readArcadeJson(request);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new ArcadeHttpError(400, "Request body is invalid");
    }
    const record = body as Record<string, unknown>;
    const { alias, aliasKey } = normalizeAlias(record.alias);
    const locale = record.locale === "en" ? "en" : "es";
    await consumeArcadeRateLimit(request, "profile");
    const token = createArcadeProfileToken();
    try {
      const [player] = await getDatabase()
        .insert(arcadePlayers)
        .values({
          alias,
          aliasKey,
          locale,
          tokenHash: hashArcadeProfileToken(token),
        })
        .returning({
          alias: arcadePlayers.alias,
          createdAt: arcadePlayers.createdAt,
          id: arcadePlayers.id,
        });
      return arcadeJson(
        origin,
        {
          ok: true,
          player: {
            alias: player.alias,
            createdAt: player.createdAt.toISOString(),
            id: player.id,
          },
          token,
        },
        201,
      );
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ArcadeHttpError(409, "Alias is already registered");
      }
      throw error;
    }
  } catch (error) {
    return arcadeError(origin, error);
  }
}
