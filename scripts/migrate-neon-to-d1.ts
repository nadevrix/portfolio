/**
 * One-time copy of the visitors' data from the old Neon (Postgres) database to
 * Cloudflare D1: contact messages, arcade players, scores and evidence, and any
 * other table the seed does not fill. Neon is only read, never changed.
 *
 *   node --env-file=.env.local scripts/migrate-neon-to-d1.ts --remote
 *
 * The old Neon DATABASE_URL must be in the env file passed to node (it is kept
 * outside the repo, in ../neon-respaldo.env, so builds do not bundle it). Rows that already exist in
 * D1 are left alone, so it can run again to pick up what arrived in between.
 * It prints how many rows there are and never what they say: they hold names
 * and emails.
 */
import { getColumns, getTableName } from "drizzle-orm";
import { getTableConfig, type SQLiteTable } from "drizzle-orm/sqlite-core";
import * as schema from "../src/db/schema.ts";
import {
  executeStatements,
  queryRows,
  readTarget,
  toLiteral,
} from "./d1.mjs";

// Parents before children, so foreign keys hold while the rows go in.
const copiedTables: SQLiteTable[] = [
  schema.profiles,
  schema.socialLinks,
  schema.contributors,
  schema.projectContributors,
  schema.evidence,
  schema.deployments,
  schema.chainAttestations,
  schema.contactInquiries,
  schema.arcadePlayers,
  schema.arcadeRuns,
  schema.arcadeChainEvidence,
  schema.arcadeApiEvents,
];

// `npm run db:seed:remote` writes these from src/data/projects.ts.
const seededTables: SQLiteTable[] = [
  schema.portfolioProjects,
  schema.projectLinks,
  schema.projectContributions,
  schema.projectArchitecture,
  schema.technologies,
  schema.projectTechnologies,
];

// Sign-ins are short-lived: the owner just signs in again.
const skippedTables: SQLiteTable[] = [
  schema.adminOauthStates,
  schema.adminSessions,
];

type Value = string | number | null;

const target = readTarget();
const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL (Neon) is required");

const endpoint = new URL(connectionString);
const neonUrl = `https://${endpoint.hostname.replace(/^[^.]+\./, "api.")}/sql`;

/** Neon runs SQL over plain HTTPS, so the old driver is not needed. */
async function queryNeon(query: string): Promise<Record<string, Value>[]> {
  const response = await fetch(neonUrl, {
    method: "POST",
    headers: {
      "Neon-Connection-String": connectionString!,
      "Neon-Raw-Text-Output": "false",
      "Neon-Array-Mode": "false",
    },
    body: JSON.stringify({ query, params: [] }),
  });
  if (!response.ok) throw new Error(`Neon answered ${response.status}`);
  return ((await response.json()) as { rows: Record<string, Value>[] }).rows;
}

/** Asks Postgres for a column already in the form the D1 schema stores. */
function toStoredForm(name: string, columnType: string) {
  switch (columnType) {
    case "SQLiteTimestamp":
      return `floor(extract(epoch from "${name}") * 1000)::bigint::text AS "${name}"`;
    case "SQLiteBoolean":
      return `"${name}"::int::text AS "${name}"`;
    default:
      return `"${name}"::text AS "${name}"`;
  }
}

function describe(table: SQLiteTable) {
  const columns = Object.values(getColumns(table));
  const primaryKey = [
    ...columns.filter((column) => column.primary),
    ...getTableConfig(table).primaryKeys.flatMap((key) => key.columns),
  ].map((column) => column.name);
  return { name: getTableName(table), columns, primaryKey };
}

async function countNeon(name: string) {
  const [row] = await queryNeon(`SELECT count(*)::text AS total FROM "${name}"`);
  return Number(row.total);
}

function countD1(name: string) {
  return Number(queryRows(target, `SELECT count(*) AS total FROM "${name}"`)[0].total);
}

const report: Record<string, string | number>[] = [];
const statements: string[] = [];
const copied: {
  name: string;
  keys: string[];
  identities: string[];
}[] = [];

for (const table of copiedTables) {
  const { name, columns, primaryKey } = describe(table);
  const rows = await queryNeon(
    `SELECT ${columns.map((column) => toStoredForm(column.name, column.columnType)).join(", ")} FROM "${name}"`,
  );

  for (const row of rows) {
    const values = columns.map((column) => {
      const value = row[column.name];
      if (value === null || column.getSQLType() !== "integer") {
        return toLiteral(value);
      }
      const number = Number(value);
      if (!Number.isSafeInteger(number)) {
        throw new Error(`${name}.${column.name} does not fit in a safe integer`);
      }
      return toLiteral(number);
    });
    statements.push(
      `INSERT INTO "${name}" (${columns.map((column) => `"${column.name}"`).join(", ")}) ` +
        `VALUES (${values.join(", ")}) ON CONFLICT DO NOTHING`,
    );
  }

  // A row counts as copied when D1 has the same key with the same date: an
  // equal number of rows would not notice two databases reusing one id.
  const keys = columns.some((column) => column.name === "created_at")
    ? [...primaryKey, "created_at"]
    : primaryKey;
  copied.push({
    name,
    keys,
    identities: rows.map((row) => keys.map((key) => row[key]).join("|")),
  });
}

executeStatements(target, statements);

let missingTotal = 0;
for (const { name, keys, identities } of copied) {
  const stored =
    identities.length === 0
      ? []
      : queryRows(
          target,
          `SELECT ${keys.map((key) => `"${key}"`).join(", ")} FROM "${name}"`,
        );
  const found = new Set(stored.map((row) => keys.map((key) => row[key]).join("|")));
  const missing = identities.filter((identity) => !found.has(identity)).length;
  missingTotal += missing;
  report.push({
    table: name,
    neon: identities.length,
    d1: countD1(name),
    missing,
    how: "copied",
  });
}

for (const [tables, how] of [
  [seededTables, "seed"],
  [skippedTables, "not copied"],
] as const) {
  for (const table of tables) {
    const name = getTableName(table);
    report.push({
      table: name,
      neon: await countNeon(name),
      d1: countD1(name),
      missing: "-",
      how,
    });
  }
}

console.table(report);
if (missingTotal > 0) {
  console.error(`${missingTotal} rows from Neon are not in D1 (${target}).`);
  process.exitCode = 1;
}
