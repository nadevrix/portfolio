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
| Project archive | `src/data/projects.ts`, served from the database after `npm run db:seed` |
| Photos and their credits | `src/data/photos.ts`, files in `public/fotos/` |
| One page per result, with its own canonical URL | `/es/proof/scf-45`, `/es/proof/the-bridge`, `/es/proof/dev3pack` (and `/en`) |
| Styles | `src/styles/`, private area in `src/app/[locale]/admin/admin.css` |

After changing a credit, run `node scripts/credits.ts` to rewrite
`public/creditos/CREDITOS.txt`.

## Current stack

- Next.js 16 with App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Neon PostgreSQL with Drizzle ORM
- Vercel-ready deployment

A small Stellar/Soroban registry remains planned for selected project
attestations. Database credentials are optional: when `DATABASE_URL` is absent,
empty, or temporarily unavailable, the public application uses its reviewed
static content automatically.

## Getting started

Reproduce the audited dependency tree from the committed lockfile, then run the
development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Database

The codebase-first schema covers profiles, social links, localized projects,
contributors, technologies, evidence, deployments, and future chain
attestations. SQL migrations are committed under `drizzle/`.

1. Create a Neon project and copy its pooled connection string.
2. Copy `.env.example` to `.env.local` and replace the placeholder locally.
3. Confirm that `.env.local` points to the intended Neon branch.
4. Validate the migration, apply it, and load the reviewed public content:

```bash
npm run db:check
npm run db:migrate
npm run db:seed
```

The seed is idempotent. A project is marked as published only after its links,
contributions, architecture, and technologies have been written. The application
keeps using the complete reviewed static catalog if the database is unavailable
or contains only a partial baseline.

Never expose the connection string with a `NEXT_PUBLIC_` prefix and never commit
an `.env.local` file. Vercel should receive `DATABASE_URL` through Project
Settings → Environment Variables. A redeploy is required after adding it.

## Contact intake

The bilingual contact form writes validated requests to Neon through a Server
Action. It uses a honeypot, HMAC-based rate limiting, hourly deduplication, and
stores no raw IP address. Requests expire after 90 days; a daily authenticated
Vercel Cron removes expired rows through the private retention endpoint.

Set these server-only variables in Vercel Production and Preview:

- `DATABASE_URL`: the rotated pooled Neon connection string;
- `CONTACT_HASH_SALT`: a random secret of at least 32 characters.

Set `CRON_SECRET`, a separate random secret of at least 16 characters, in
Production. Vercel sends it automatically as a Bearer token when invoking the
daily cleanup job.

The form renders as unavailable unless both the database URL and contact hash
salt are configured. `CRON_SECRET` authorizes only the scheduled cleanup route.

## Private administration

`/es/admin` and `/en/admin` provide a private request inbox. Authentication uses
a dedicated GitHub OAuth App with state, PKCE, an immutable numeric owner ID,
database-backed sessions, and secure HTTP-only cookies. The temporary GitHub
access token is revoked immediately after identity verification. No new npm
authentication dependency is required.

Create the GitHub OAuth App with:

- Homepage URL: `https://nadevrix.dpdns.org`
- Authorization callback URL:
  `https://nadevrix.dpdns.org/api/auth/github/callback`

The public site lives at `https://nadevrix.vercel.app` (`SITE_URL`), but the
panel still signs in through `https://nadevrix.dpdns.org`, the address registered
in the OAuth App. Signing in from the public address first sends you to that one,
because the session cookies belong to a single host. To move the panel, change
the callback in the OAuth App and set `ADMIN_URL` to the same origin, together.

Then configure these server-only Vercel Production variables:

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

Vercel is the primary deployment target. Render is reserved for a future
long-running indexer or worker if the on-chain integration needs one.
