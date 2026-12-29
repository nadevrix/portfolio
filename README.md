# Nadevrix portfolio

The portfolio of Rodrigo Ricaldez Martinez: services, finished products with
their video, and results anyone can check. In Spanish and English.

The site is one descent through Bolivia, from the summit of Huayna Potosí
(6,088 m) to Santa Cruz de la Sierra (416 m). Each section is a real photo of
that place, and the poster type gets wider as you go down.

## Where things live

| What | Where |
| --- | --- |
| Services, products and results | `src/data/showcase.ts` (code only, no seed needed) |
| Project archive | `src/data/projects.ts`, served from the database after `npm run db:seed:remote` |
| Photos and their credits | `src/data/photos.ts`, files in `public/fotos/` |
| One page per result, with its own canonical URL | `/es/proof/scf-45`, `/es/proof/the-bridge`, `/es/proof/dev3pack` (and `/en`) |
| Styles | `src/styles/`, private area in `src/app/[locale]/admin/admin.css` |

After changing a credit, run `node scripts/credits.ts` to rewrite
`public/creditos/CREDITOS.txt`.

## Current stack

- Next.js 16 with App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Cloudflare D1 with Drizzle ORM
- Cloudflare Workers through OpenNext, behind a Pages project

A small Stellar/Soroban registry remains planned for selected project
attestations. When the database is missing or temporarily unavailable, the public
application uses its reviewed static content automatically.

## Getting started

Reproduce the audited dependency tree from the committed lockfile, then run the
development server:

```bash
npm ci
npm run db:migrate:local
npm run db:seed:local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

The data lives in Cloudflare D1 (SQLite), in the database `nadevrix-portfolio`.
There is no connection string: the Worker gets it as the binding `DB`, declared
in `wrangler.jsonc`. The schema is `src/db/schema.ts`, its migrations are in
`drizzle-d1/`, and they are applied by Wrangler, not by Drizzle.

| Command | What it does |
| --- | --- |
| `npm run db:generate` | Writes a new migration after a change in the schema |
| `npm run db:migrate:local` / `db:migrate:remote` | Applies the pending migrations |
| `npm run db:seed:local` / `db:seed:remote` | Loads `src/data/projects.ts` |

"Local" is a copy on this computer, under `.wrangler/state`. `npm run dev`, the
preview and the build use it. "Remote" is the real database and needs a
Wrangler session (`npx wrangler login`).

Things to know before touching it:

- Do not run `drizzle-kit push`. The same database holds the `revalidations`
  table of OpenNext, which is not in our schema, and `push` would drop it.
- D1 has no interactive transactions. Writes that must go together use
  `db.batch([...])`.
- Use `getDatabase()` in route handlers, server actions and dynamic pages, and
  `getDatabaseAsync()` in anything a prerendered page can reach. Never keep the
  client in a global variable; `src/db/client.ts` explains why.
- Dates are integers in milliseconds. Drizzle converts them to `Date`.

The seed is idempotent and runs all or nothing. The application keeps using the
complete reviewed static catalog if the database is unavailable or contains only
a partial baseline.

Until December 2026 this was a Neon (Postgres) database. Its migrations stay in
`drizzle-postgres-legacy/` as history and are not applied anywhere.
`scripts/migrate-neon-to-d1.ts` made the copy of the visitors' data and can go
once the Neon project is closed.

## Contact intake

The bilingual contact form writes validated requests to D1 through a Server
Action. It uses a honeypot, HMAC-based rate limiting, hourly deduplication, and
stores no raw IP address. Requests expire after 90 days; a daily Cron
Trigger (`custom-worker.ts`) removes expired rows through the private retention
endpoint.

Set these two Worker secrets with `npx wrangler secret put <NAME>`, and the same
names in `.env.local` for the build:

- `CONTACT_HASH_SALT`: a random secret of at least 32 characters;
- `CRON_SECRET`: a separate random secret of at least 16 characters, sent as a
  Bearer token by the daily cleanup job.

The form renders as unavailable unless both the D1 binding and the contact hash
salt are present. The pages that show it are prerendered, so the salt has to be
there during the build too. `CRON_SECRET` authorizes only the scheduled cleanup route.

## Private administration

`/es/admin` and `/en/admin` provide a private request inbox. Authentication uses
a dedicated GitHub OAuth App with state, PKCE, an immutable numeric owner ID,
database-backed sessions, and secure HTTP-only cookies. The temporary GitHub
access token is revoked immediately after identity verification. No new npm
authentication dependency is required.

Create the GitHub OAuth App with:

- Homepage URL: `https://nadevrix.pages.dev`
- Authorization callback URL:
  `https://nadevrix.pages.dev/api/auth/github/callback`

The panel signs in through the site address, `https://nadevrix.pages.dev`
(`SITE_URL`). To move it, change the callback in the GitHub OAuth App and set
`ADMIN_URL` to the same address in the same step.

Then configure these as Worker secrets:

- `GITHUB_OAUTH_CLIENT_ID`
- `GITHUB_OAUTH_CLIENT_SECRET`
- `ADMIN_GITHUB_USER_ID=230274501`

The admin routes are dynamic, excluded from indexing, and return private
no-store response headers. Every read, status update, and deletion revalidates
the database session inside the server-only data access layer.

## Quality checks

```bash
npm run lint
npm run build
npm run db:check
```

## Dependency security

Dependency versions are pinned, install-time lifecycle scripts are disabled,
packages younger than seven days are rejected, and the three packages whose newer
versions were affected by ChainDrop are held to reviewed versions. See
[SECURITY.md](./SECURITY.md) before adding or updating a dependency.

## Content policy

Results require a source from the organizer or competition platform, and are
written as participation. Products are shown as something you can try, never as an
award. Photos must be real, freely licensed and credited; none is AI-generated.
Team roles may use project-owned documentation.

## Deployment

```bash
npm run db:migrate:remote   # only if there are new migrations
npm run db:seed:remote      # only if src/data/projects.ts changed
npm run cf:deploy
```

`cf:deploy` builds the site, publishes the Worker `nadevrix-site` and then the
Pages project `nadevrix`, which is the public address and forwards to the Worker.

The build cannot reach the real database. `cf:build` first migrates and seeds the
local D1 and prerenders the pages from it; if that fails, the pages come from the
static catalog. Either way the live site reads the real database again as each
page refreshes, five minutes later at most.

To try a build before publishing it, run `npm run cf:preview`.

## The old Vercel address

The site runs on Cloudflare (`npm run cf:deploy`). The Vercel project that used
to host it is kept only so `nadevrix.vercel.app` links keep working:
`vercel.json` skips the build and redirects every path to
`https://nadevrix.pages.dev`.
