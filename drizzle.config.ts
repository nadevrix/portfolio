import { defineConfig } from "drizzle-kit";

// Drizzle only writes the SQL files. Wrangler applies them (`db:migrate:local`
// and `db:migrate:remote`), so there are no database credentials here. Never use
// `drizzle-kit push`: it would drop the `revalidations` table, which belongs to
// OpenNext and is not in our schema.
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle-d1",
  dialect: "sqlite",
  strict: true,
  verbose: true,
});
