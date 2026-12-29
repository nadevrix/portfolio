import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { D1Database } from "@cloudflare/workers-types";
import { drizzle } from "drizzle-orm/d1";
import { cache } from "react";

declare global {
  // Bindings declared in wrangler.jsonc, on top of the ones OpenNext knows.
  interface CloudflareEnv {
    DB?: D1Database;
  }
}

/*
 * A Worker may not share a database handle between requests, so nothing here is
 * global: React's `cache` keeps one client per request.
 *
 * There are two ways in, because static pages are rendered in two places. In
 * the Worker (requests, and pages refreshed after they go stale) the binding is
 * already there. During `next build` there is no Worker: the async functions
 * ask Wrangler for the local D1 instead, the one filled by `npm run cf:build`.
 * Pages that can be prerendered must use the async functions.
 */

function createClient(binding: D1Database | undefined) {
  if (!binding) throw new Error("The D1 binding DB is not configured");
  return drizzle(binding);
}

function getBinding(): D1Database | undefined {
  try {
    return getCloudflareContext().env.DB;
  } catch {
    // No Worker around this code: `next build`, `next start` or a plain script.
    return undefined;
  }
}

// Only ever set in Node.js. Prerendering asks for several pages at once, and
// without this each one would start its own copy of the Workers runtime.
let localContext: Promise<CloudflareEnv | null> | undefined;

async function getBindingAsync(): Promise<D1Database | undefined> {
  const binding = getBinding();
  if (binding) return binding;

  localContext ??= getCloudflareContext({ async: true }).then(
    ({ env }) => env,
    (error: unknown) => {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error(`[portfolio-db] No D1 binding available: ${message}`);
      return null;
    },
  );
  return (await localContext)?.DB;
}

/** For route handlers, server actions and pages that are always dynamic. */
export const getDatabase = cache(() => createClient(getBinding()));

/** For anything that can run while a page is prerendered or refreshed. */
export const getDatabaseAsync = cache(async () =>
  createClient(await getBindingAsync()),
);

export function isDatabaseConfigured() {
  return getBinding() !== undefined;
}

export async function isDatabaseConfiguredAsync() {
  return (await getBindingAsync()) !== undefined;
}
