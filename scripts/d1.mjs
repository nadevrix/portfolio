// Runs SQL on the portfolio's D1 database through Wrangler, for the scripts in
// this folder. "local" is the copy under .wrangler/state that `next build` and
// the preview read; "remote" is the real one.
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const wrangler = `${root}node_modules/wrangler/bin/wrangler.js`;
const workDir = `${root}.wrangler/tmp`;

/** @typedef {"local" | "remote"} Target */

/**
 * Reads --local or --remote from the command line. There is no default, so
 * nobody writes to the real database by accident.
 * @returns {Target}
 */
export function readTarget() {
  const local = process.argv.includes("--local");
  const remote = process.argv.includes("--remote");
  if (local === remote) throw new Error("Pass either --local or --remote");
  return local ? "local" : "remote";
}

/**
 * @param {Target} target
 * @param {string[]} args
 */
function execute(target, args) {
  const result = spawnSync(
    process.execPath,
    [wrangler, "d1", "execute", "DB", `--${target}`, "--yes", "--json", ...args],
    {
      cwd: root,
      encoding: "utf8",
      env: { ...process.env, WRANGLER_HIDE_BANNER: "true" },
      maxBuffer: 64 * 1024 * 1024,
    },
  );
  if (result.status !== 0) {
    // Wrangler's own output is left out: it can repeat pieces of the SQL, and
    // some of these scripts carry personal data.
    const code = /SQLITE_[A-Z_]+|\[code: \d+\]/.exec(result.stdout + result.stderr);
    throw new Error(
      `wrangler d1 execute failed on the ${target} database (${code?.[0] ?? `exit ${result.status}`})`,
    );
  }
  return result.stdout;
}

/**
 * Runs one read query and returns its rows.
 * @param {Target} target
 * @param {string} query
 * @returns {Record<string, string | number | null>[]}
 */
export function queryRows(target, query) {
  const output = execute(target, ["--command", query]);
  return JSON.parse(output.slice(output.indexOf("[")))[0].results;
}

/**
 * Runs many statements at once, all or nothing. They travel in a private file
 * that is deleted afterwards.
 * @param {Target} target
 * @param {string[]} statements
 */
export function executeStatements(target, statements) {
  if (statements.length === 0) return;
  mkdirSync(workDir, { recursive: true });
  const file = `${workDir}/d1-${process.pid}.sql`;
  try {
    writeFileSync(file, `${statements.join(";\n")};\n`, { mode: 0o600 });
    execute(target, ["--file", file]);
  } finally {
    rmSync(file, { force: true });
  }
}

/**
 * Writes a value as SQLite text, number or NULL.
 * @param {unknown} value
 */
export function toLiteral(value) {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "boolean") return value ? "1" : "0";
  if (typeof value === "string" && !value.includes("\0")) {
    return `'${value.replaceAll("'", "''")}'`;
  }
  throw new Error(`Cannot write a ${typeof value} as a SQL literal`);
}
