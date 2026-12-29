# Dependency security policy

Last reviewed: 8 August 2026.

## Installation rules

- Use `npm ci`, never an unreviewed `npm install` or `npx` command.
- Keep `package-lock.json` committed and review every lockfile change.
- Dependency versions in `package.json` are exact.
- `.npmrc` disables dependency lifecycle scripts and rejects releases younger
  than seven days.
- Packages must resolve from `https://registry.npmjs.org/` with an integrity hash.
- Adding a package requires checking its owner, repository, publication history,
  scripts, registry signature, provenance when available, and current advisories.

## Verification commands

These commands query the official npm registry but do not update dependencies:

```bash
npm audit
npm audit signatures
npm outdated
```

## ChainDrop review

The lockfile was compared with the public Wiz ChainDrop IOC list. It contains no
malicious package/version match. Three transitive package names overlap with the
campaign, all on older reviewed versions:

| Package | Locked | Malicious version in IOC list |
| --- | ---: | ---: |
| `keyv` | `4.5.4` | `6.0.0` |
| `flat-cache` | `4.0.1` | `6.1.24` |
| `file-entry-cache` | `8.0.0` | `11.1.6` |

These versions are additionally pinned through `overrides`. Do not remove those
overrides until a new audit has been completed.

## Current install-script review

`unrs-resolver@1.12.2`, pulled only through the ESLint development toolchain, is
the sole dependency declaring a lifecycle script. Its optional native binding is
already represented in the lockfile, so its script is explicitly denied and all
dependency lifecycle scripts remain disabled globally.

## Neon and Drizzle review

Added 9 August 2026:

- `@neondatabase/serverless@1.0.2` from `neondatabase/serverless`;
- `drizzle-orm@1.0.0-rc.4` from `drizzle-team/drizzle-orm`;
- `drizzle-kit@1.0.0-rc.4` from the same Drizzle repository.

All three versions are exact, carry npm registry signatures, and have no install
lifecycle script. Both Drizzle packages publish npm provenance attestations.
`drizzle-orm@0.45.1` was rejected after `npm audit` identified
`GHSA-gpj5-g38j-94v9`; the selected RC is outside the affected range and the
resulting tree reports zero known vulnerabilities.

29 December 2026: the site moved to Cloudflare D1, so
`@neondatabase/serverless` was removed together with its transitive packages.
`@cloudflare/workers-types@5.20261217.1`, already installed by Wrangler, is now
listed as a development dependency because `src/db/client.ts` names its types.
