import { DrizzleQueryError } from "drizzle-orm";

/**
 * What D1 itself said about a failed query, safe to write to the logs.
 *
 * Drizzle wraps the original error in one whose message repeats every value of
 * the query (names, emails, messages…). That text must not reach the logs, so
 * only the innermost cause is read; D1 mentions tables and columns, not values.
 */
export function getDatabaseErrorReason(error: unknown): string {
  let current = error;
  for (let depth = 0; depth < 5; depth += 1) {
    if (!(current instanceof Error) || current.cause === undefined) break;
    current = current.cause;
  }
  return current instanceof Error && !(current instanceof DrizzleQueryError)
    ? current.message
    : "unknown";
}

/**
 * True when a write was refused because the row already exists. D1 has no error
 * codes: the reason only comes as "UNIQUE constraint failed: table.column".
 */
export function isUniqueViolation(error: unknown): boolean {
  return getDatabaseErrorReason(error).includes("UNIQUE constraint failed");
}
