# Nadevrix portfolio

The new portfolio of Rodrigo Ricaldez Martínez. It is intentionally structured
around independent work, precise team contributions, and verifiable evidence.

## Current stack

- Next.js 16 with App Router
- React 19 and TypeScript
- Tailwind CSS 4
- Vercel-ready deployment

Planned additions are PostgreSQL with Drizzle ORM and a small Stellar/Soroban
registry for selected project attestations. No database credentials or blockchain
keys are required for the current static foundation.

## Getting started

Reproduce the audited dependency tree from the committed lockfile, then run the
development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run build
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
