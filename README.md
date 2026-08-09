# Nadevrix portfolio

The new portfolio of Rodrigo Ricaldez Martínez. It is intentionally structured
around independent work, precise team contributions, and verifiable evidence.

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
3. Export the same `DATABASE_URL` in the shell that runs migration commands.
4. Apply the migration only after confirming the target Neon branch:

```bash
npm run db:check
npm run db:migrate
```

Never expose the connection string with a `NEXT_PUBLIC_` prefix and never commit
an `.env.local` file. Vercel should receive `DATABASE_URL` through Project
Settings → Environment Variables. A redeploy is required after adding it.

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

Awards and rankings require a source from the organizer or competition platform.
Team roles may use project-owned documentation. Rodrigo's personal social profiles
are not treated as evidence until they are updated.

InnovaHack and NASA Space Apps are intentionally excluded from this portfolio.
Orquevrix and VAIM-1 must not be modified while their GrantFox evaluation is in
progress.

## Deployment

Vercel is the primary deployment target. Render is reserved for a future
long-running indexer or worker if the on-chain integration needs one.
