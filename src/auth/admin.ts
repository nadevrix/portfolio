import "server-only";

import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { and, count, eq, gt, lt } from "drizzle-orm";
import { cookies } from "next/headers";
import type { Locale } from "@/data/projects";
import { getDatabase, isDatabaseConfigured } from "@/db/client";
import { adminOauthStates, adminSessions } from "@/db/schema";
import { SITE_URL } from "@/lib/site";

const ADMIN_SESSION_COOKIE = "__Host-nadevrix_admin_session";
const OAUTH_STATE_COOKIE = "__Host-nadevrix_admin_oauth";
const OAUTH_STATE_TTL_SECONDS = 10 * 60;
const ADMIN_SESSION_TTL_SECONDS = 12 * 60 * 60;
const GITHUB_API_VERSION = "2022-11-28";

/**
 * Dirección por la que se entra al panel: la del sitio, salvo que `ADMIN_URL`
 * diga otra. La app de OAuth de GitHub tiene registrada la vuelta a esta, y las
 * cookies de sesión valen para una sola dirección. Para mudar el panel hay que
 * cambiar la vuelta en GitHub y esta dirección a la vez.
 */
export const ADMIN_URL =
  process.env.ADMIN_URL?.replace(/\/+$/, "") || SITE_URL;
const OAUTH_CALLBACK_URL = `${ADMIN_URL}/api/auth/github/callback`;

type AdminAuthConfig = {
  clientId: string;
  clientSecret: string;
  githubUserId: number;
};

export type AdminSession = {
  githubUserId: number;
  githubLogin: string;
  expiresAt: Date;
};

export class AdminAuthenticationError extends Error {
  constructor() {
    super("Admin authentication required");
    this.name = "AdminAuthenticationError";
  }
}

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function base64UrlSha256(value: string) {
  return createHash("sha256").update(value).digest("base64url");
}

function randomToken() {
  return randomBytes(32).toString("base64url");
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return (
    leftBuffer.length === rightBuffer.length &&
    timingSafeEqual(leftBuffer, rightBuffer)
  );
}

function normalizeLocale(value: string): Locale {
  return value === "en" ? "en" : "es";
}

function getAdminAuthConfig(): AdminAuthConfig | null {
  const clientId = process.env.GITHUB_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GITHUB_OAUTH_CLIENT_SECRET;
  const githubUserId = Number(process.env.ADMIN_GITHUB_USER_ID);

  if (
    !isDatabaseConfigured() ||
    !clientId ||
    !clientSecret ||
    !Number.isSafeInteger(githubUserId) ||
    githubUserId <= 0
  ) {
    return null;
  }

  return { clientId, clientSecret, githubUserId };
}

export function isAdminAuthConfigured() {
  return getAdminAuthConfig() !== null;
}

export async function beginAdminOAuth(localeValue: string) {
  const config = getAdminAuthConfig();
  if (!config) throw new Error("Admin OAuth is not configured");

  const locale = normalizeLocale(localeValue);
  const state = randomToken();
  const codeVerifier = randomToken();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + OAUTH_STATE_TTL_SECONDS * 1000);
  const db = getDatabase();

  await db.delete(adminOauthStates).where(lt(adminOauthStates.expiresAt, now));
  const [activeStates] = await db
    .select({ total: count(adminOauthStates.stateHash) })
    .from(adminOauthStates);

  if ((activeStates?.total ?? 0) >= 50) {
    throw new Error("Too many active OAuth requests");
  }

  await db.insert(adminOauthStates).values({
    stateHash: sha256(state),
    codeVerifier,
    locale,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: OAUTH_STATE_TTL_SECONDS,
    path: "/",
    priority: "high",
  });

  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", config.clientId);
  authorizeUrl.searchParams.set("redirect_uri", OAUTH_CALLBACK_URL);
  authorizeUrl.searchParams.set("state", state);
  authorizeUrl.searchParams.set("code_challenge", base64UrlSha256(codeVerifier));
  authorizeUrl.searchParams.set("code_challenge_method", "S256");
  authorizeUrl.searchParams.set("login", "nadevrix");
  authorizeUrl.searchParams.set("allow_signup", "false");

  return authorizeUrl;
}

async function consumeOAuthState(state: string) {
  const cookieStore = await cookies();
  const cookieState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;
  cookieStore.delete(OAUTH_STATE_COOKIE);

  if (!cookieState || !safeEqual(cookieState, state)) return null;

  const [stored] = await getDatabase()
    .delete(adminOauthStates)
    .where(
      and(
        eq(adminOauthStates.stateHash, sha256(state)),
        gt(adminOauthStates.expiresAt, new Date()),
      ),
    )
    .returning({
      codeVerifier: adminOauthStates.codeVerifier,
      locale: adminOauthStates.locale,
    });

  return stored
    ? {
        codeVerifier: stored.codeVerifier,
        locale: normalizeLocale(stored.locale),
      }
    : null;
}

async function exchangeGithubCode(
  config: AdminAuthConfig,
  code: string,
  codeVerifier: string,
) {
  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "nadevrix-portfolio",
    },
    body: new URLSearchParams({
      client_id: config.clientId,
      client_secret: config.clientSecret,
      code,
      redirect_uri: OAUTH_CALLBACK_URL,
      code_verifier: codeVerifier,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const payload: unknown = await response.json();

  if (
    !response.ok ||
    !payload ||
    typeof payload !== "object" ||
    !("access_token" in payload) ||
    typeof payload.access_token !== "string"
  ) {
    throw new Error("GitHub token exchange failed");
  }

  return payload.access_token;
}

async function getGithubIdentity(accessToken: string) {
  const response = await fetch("https://api.github.com/user", {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": "nadevrix-portfolio",
      "X-GitHub-Api-Version": GITHUB_API_VERSION,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  const payload: unknown = await response.json();

  if (
    !response.ok ||
    !payload ||
    typeof payload !== "object" ||
    !("id" in payload) ||
    !("login" in payload) ||
    typeof payload.id !== "number" ||
    typeof payload.login !== "string"
  ) {
    throw new Error("GitHub identity lookup failed");
  }

  return { id: payload.id, login: payload.login };
}

async function revokeGithubToken(
  config: AdminAuthConfig,
  accessToken: string,
) {
  try {
    const response = await fetch(
      `https://api.github.com/applications/${encodeURIComponent(config.clientId)}/token`,
      {
        method: "DELETE",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Basic ${Buffer.from(`${config.clientId}:${config.clientSecret}`).toString("base64")}`,
          "Content-Type": "application/json",
          "User-Agent": "nadevrix-portfolio",
          "X-GitHub-Api-Version": GITHUB_API_VERSION,
        },
        body: JSON.stringify({ access_token: accessToken }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!response.ok && response.status !== 404) {
      console.error("[admin-auth] GitHub token revocation failed", {
        status: response.status,
      });
    }
  } catch {
    console.error("[admin-auth] GitHub token revocation failed", {
      status: "network-error",
    });
  }
}

async function createAdminSession(identity: { id: number; login: string }) {
  const token = randomToken();
  const expiresAt = new Date(Date.now() + ADMIN_SESSION_TTL_SECONDS * 1000);

  await getDatabase().insert(adminSessions).values({
    tokenHash: sha256(token),
    githubUserId: identity.id,
    githubLogin: identity.login,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
    path: "/",
    priority: "high",
  });
}

export async function completeAdminOAuth(code: string, state: string) {
  const config = getAdminAuthConfig();
  if (!config) return { ok: false as const, locale: "es" as const };

  const oauthState = await consumeOAuthState(state);
  if (!oauthState) return { ok: false as const, locale: "es" as const };

  try {
    const accessToken = await exchangeGithubCode(
      config,
      code,
      oauthState.codeVerifier,
    );
    let identity: Awaited<ReturnType<typeof getGithubIdentity>>;

    try {
      identity = await getGithubIdentity(accessToken);
    } finally {
      await revokeGithubToken(config, accessToken);
    }

    if (identity.id !== config.githubUserId) {
      return { ok: false as const, locale: oauthState.locale };
    }

    await createAdminSession(identity);
    return { ok: true as const, locale: oauthState.locale };
  } catch (error) {
    console.error("[admin-auth] OAuth callback failed", {
      reason: error instanceof Error ? error.message : "unknown",
    });
    return { ok: false as const, locale: oauthState.locale };
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const config = getAdminAuthConfig();
  if (!config) return null;

  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  const [session] = await getDatabase()
    .select({
      githubUserId: adminSessions.githubUserId,
      githubLogin: adminSessions.githubLogin,
      expiresAt: adminSessions.expiresAt,
    })
    .from(adminSessions)
    .where(
      and(
        eq(adminSessions.tokenHash, sha256(token)),
        eq(adminSessions.githubUserId, config.githubUserId),
        gt(adminSessions.expiresAt, new Date()),
      ),
    )
    .limit(1);

  return session ?? null;
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) throw new AdminAuthenticationError();
  return session;
}

export async function endAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (token && isDatabaseConfigured()) {
    await getDatabase()
      .delete(adminSessions)
      .where(eq(adminSessions.tokenHash, sha256(token)));
  }

  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function pruneExpiredAdminAuth(now = new Date()) {
  if (!isDatabaseConfigured()) return 0;

  const db = getDatabase();
  const [states, sessions] = await Promise.all([
    db
      .delete(adminOauthStates)
      .where(lt(adminOauthStates.expiresAt, now))
      .returning({ stateHash: adminOauthStates.stateHash }),
    db
      .delete(adminSessions)
      .where(lt(adminSessions.expiresAt, now))
      .returning({ tokenHash: adminSessions.tokenHash }),
  ]);

  return states.length + sessions.length;
}
