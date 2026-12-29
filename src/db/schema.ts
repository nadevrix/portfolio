import { sql } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

/*
 * Cloudflare D1 (SQLite) has four storage types, so the richer ones live here:
 * - dates are integers in milliseconds since 1970 (UTC), and compare as numbers;
 * - booleans are 0 or 1, JSON is text, and UUIDs are text made by the app;
 * - each list below is checked by TypeScript, not by the database: validate any
 *   outside value before writing it.
 */

export const ownershipValues = [
  "independent",
  "team",
] as const;

export const categoryValues = [
  "products",
  "protocols",
  "games",
  "infrastructure",
  "agents",
  "applications",
] as const;

export const evidenceTypeValues = [
  "repository",
  "deployment",
  "award",
  "documentation",
  "contract",
  "transaction",
] as const;

export const deploymentEnvironmentValues = [
  "demo",
  "testnet",
  "mainnet_demo",
  "production",
] as const;

export const verificationStatusValues = [
  "planned",
  "pending",
  "verified",
  "failed",
] as const;

export const arcadeGameValues = [
  "labyrinth",
  "raylab",
  "colony",
  "hashrush",
  "pixelforge",
] as const;

export const arcadePlayerStatusValues = [
  "active",
  "hidden",
  "banned",
] as const;

export const arcadeApiActionValues = [
  "profile",
  "submit",
] as const;

export const contactInquiryTypeValues = [
  "product",
  "collaboration",
  "web3",
  "other",
] as const;

export const contactInquiryStatusValues = [
  "new",
  "reviewing",
  "replied",
  "archived",
  "spam",
] as const;

/** Current time in milliseconds, the same unit Drizzle writes for a `Date`. */
const nowMs = sql`(cast(unixepoch('subsec') * 1000 as integer))`;

const uuidPrimaryKey = (name: string) =>
  text(name)
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const timestamps = {
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(nowMs)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(nowMs)
    .notNull(),
};

export const profiles = sqliteTable(
  "profiles",
  {
    id: text("id").primaryKey(),
    handle: text("handle").notNull(),
    displayName: text("display_name").notNull(),
    headlineEs: text("headline_es").notNull(),
    headlineEn: text("headline_en").notNull(),
    bioEs: text("bio_es").notNull(),
    bioEn: text("bio_en").notNull(),
    location: text("location").notNull(),
    currentFocusEs: text("current_focus_es"),
    currentFocusEn: text("current_focus_en"),
    available: integer("available", { mode: "boolean" }).default(true).notNull(),
    ...timestamps,
  },
  (table) => [uniqueIndex("profiles_handle_unique").on(table.handle)],
);

export const socialLinks = sqliteTable(
  "social_links",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    url: text("url").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    published: integer("published", { mode: "boolean" }).default(true).notNull(),
    ...timestamps,
  },
  (table) => [index("social_links_profile_idx").on(table.profileId)],
);

export const portfolioProjects = sqliteTable(
  "projects",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    ownership: text("ownership", { enum: ownershipValues }).notNull(),
    category: text("category", { enum: categoryValues }).notNull(),
    kindEs: text("kind_es").notNull(),
    kindEn: text("kind_en").notNull(),
    descriptionEs: text("description_es").notNull(),
    descriptionEn: text("description_en").notNull(),
    roleEs: text("role_es").notNull(),
    roleEn: text("role_en").notNull(),
    stageEs: text("stage_es").notNull(),
    stageEn: text("stage_en").notNull(),
    contextEs: text("context_es").notNull(),
    contextEn: text("context_en").notNull(),
    statusNoteEs: text("status_note_es").notNull(),
    statusNoteEn: text("status_note_en").notNull(),
    proofEs: text("proof_es"),
    proofEn: text("proof_en"),
    network: text("network"),
    previewSrc: text("preview_src"),
    previewAltEs: text("preview_alt_es"),
    previewAltEn: text("preview_alt_en"),
    sortOrder: integer("sort_order").default(0).notNull(),
    featured: integer("featured", { mode: "boolean" }).default(false).notNull(),
    published: integer("published", { mode: "boolean" }).default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index("projects_published_sort_idx").on(table.published, table.sortOrder),
    index("projects_ownership_idx").on(table.ownership),
    index("projects_category_idx").on(table.category),
  ],
);

export const projectLinks = sqliteTable(
  "project_links",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    labelEs: text("label_es").notNull(),
    labelEn: text("label_en").notNull(),
    href: text("href").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    ...timestamps,
  },
  (table) => [index("project_links_project_idx").on(table.projectId)],
);

export const projectContributions = sqliteTable(
  "project_contributions",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    textEs: text("text_es").notNull(),
    textEn: text("text_en").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    ...timestamps,
  },
  (table) => [index("project_contributions_project_idx").on(table.projectId)],
);

export const projectArchitecture = sqliteTable(
  "project_architecture",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    textEs: text("text_es").notNull(),
    textEn: text("text_en").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    ...timestamps,
  },
  (table) => [index("project_architecture_project_idx").on(table.projectId)],
);

export const technologies = sqliteTable("technologies", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
  officialUrl: text("official_url"),
  license: text("license"),
  ...timestamps,
});

export const projectTechnologies = sqliteTable(
  "project_technologies",
  {
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    technologyId: text("technology_id")
      .notNull()
      .references(() => technologies.id, { onDelete: "restrict" }),
    sortOrder: integer("sort_order").default(0).notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.projectId, table.technologyId] }),
    index("project_technologies_project_idx").on(table.projectId),
  ],
);

export const contributors = sqliteTable(
  "contributors",
  {
    id: text("id").primaryKey(),
    displayName: text("display_name").notNull(),
    profileUrl: text("profile_url"),
    githubHandle: text("github_handle"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("contributors_github_handle_unique").on(table.githubHandle),
  ],
);

export const projectContributors = sqliteTable(
  "project_contributors",
  {
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    contributorId: text("contributor_id")
      .notNull()
      .references(() => contributors.id, { onDelete: "restrict" }),
    roleEs: text("role_es").notNull(),
    roleEn: text("role_en").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.projectId, table.contributorId] }),
    index("project_contributors_project_idx").on(table.projectId),
  ],
);

export const contactInquiries = sqliteTable(
  "contact_inquiries",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    organization: text("organization"),
    type: text("type", { enum: contactInquiryTypeValues }).notNull(),
    message: text("message").notNull(),
    locale: text("locale").notNull(),
    consentAt: integer("consent_at", { mode: "timestamp_ms" }).notNull(),
    fingerprintHash: text("fingerprint_hash").notNull(),
    dedupeHash: text("dedupe_hash").notNull(),
    status: text("status", { enum: contactInquiryStatusValues }).default("new").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("contact_inquiries_dedupe_unique").on(table.dedupeHash),
    index("contact_inquiries_fingerprint_created_idx").on(
      table.fingerprintHash,
      table.createdAt,
    ),
    index("contact_inquiries_status_created_idx").on(
      table.status,
      table.createdAt,
    ),
    index("contact_inquiries_expires_idx").on(table.expiresAt),
  ],
);

export const adminOauthStates = sqliteTable(
  "admin_oauth_states",
  {
    stateHash: text("state_hash").primaryKey(),
    codeVerifier: text("code_verifier").notNull(),
    locale: text("locale").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(nowMs)
      .notNull(),
  },
  (table) => [index("admin_oauth_states_expires_idx").on(table.expiresAt)],
);

export const adminSessions = sqliteTable(
  "admin_sessions",
  {
    tokenHash: text("token_hash").primaryKey(),
    githubUserId: integer("github_user_id").notNull(),
    githubLogin: text("github_login").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(nowMs)
      .notNull(),
  },
  (table) => [
    index("admin_sessions_user_idx").on(table.githubUserId),
    index("admin_sessions_expires_idx").on(table.expiresAt),
  ],
);

export const evidence = sqliteTable(
  "evidence",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    type: text("type", { enum: evidenceTypeValues }).notNull(),
    titleEs: text("title_es").notNull(),
    titleEn: text("title_en").notNull(),
    sourceName: text("source_name").notNull(),
    url: text("url").notNull(),
    checksum: text("checksum"),
    observedAt: integer("observed_at", { mode: "timestamp_ms" }),
    verifiedAt: integer("verified_at", { mode: "timestamp_ms" }),
    published: integer("published", { mode: "boolean" }).default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index("evidence_project_idx").on(table.projectId),
    index("evidence_published_idx").on(table.published),
  ],
);

export const deployments = sqliteTable(
  "deployments",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    environment: text("environment", { enum: deploymentEnvironmentValues }).notNull(),
    network: text("network"),
    url: text("url"),
    repositoryUrl: text("repository_url"),
    contractAddress: text("contract_address"),
    status: text("status", { enum: verificationStatusValues })
      .default("planned")
      .notNull(),
    deployedAt: integer("deployed_at", { mode: "timestamp_ms" }),
    ...timestamps,
  },
  (table) => [index("deployments_project_idx").on(table.projectId)],
);

export const chainAttestations = sqliteTable(
  "chain_attestations",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    network: text("network").notNull(),
    contractId: text("contract_id"),
    transactionHash: text("transaction_hash"),
    contentHash: text("content_hash").notNull(),
    status: text("status", { enum: verificationStatusValues })
      .default("planned")
      .notNull(),
    recordedAt: integer("recorded_at", { mode: "timestamp_ms" }),
    ...timestamps,
  },
  (table) => [
    index("chain_attestations_project_idx").on(table.projectId),
    uniqueIndex("chain_attestations_content_hash_unique").on(table.contentHash),
  ],
);

export const arcadePlayers = sqliteTable(
  "arcade_players",
  {
    id: uuidPrimaryKey("id"),
    alias: text("alias").notNull(),
    aliasKey: text("alias_key").notNull(),
    tokenHash: text("token_hash").notNull(),
    locale: text("locale").default("es").notNull(),
    status: text("status", { enum: arcadePlayerStatusValues }).default("active").notNull(),
    lastSeenAt: integer("last_seen_at", { mode: "timestamp_ms" })
      .default(nowMs)
      .notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("arcade_players_alias_key_unique").on(table.aliasKey),
    uniqueIndex("arcade_players_token_hash_unique").on(table.tokenHash),
    index("arcade_players_status_created_idx").on(
      table.status,
      table.createdAt,
    ),
  ],
);

export const arcadeRuns = sqliteTable(
  "arcade_runs",
  {
    id: uuidPrimaryKey("id"),
    playerId: text("player_id")
      .notNull()
      .references(() => arcadePlayers.id, { onDelete: "restrict" }),
    game: text("game", { enum: arcadeGameValues }).notNull(),
    engineVersion: text("engine_version").notNull(),
    seed: text("seed").notNull(),
    proof: text("proof", { mode: "json" })
      .$type<Record<string, unknown>>()
      .notNull(),
    proofHash: text("proof_hash").notNull(),
    score: integer("score").notNull(),
    resultFingerprint: text("result_fingerprint").notNull(),
    requestFingerprintHash: text("request_fingerprint_hash").notNull(),
    verifiedAt: integer("verified_at", { mode: "timestamp_ms" })
      .default(nowMs)
      .notNull(),
    published: integer("published", { mode: "boolean" }).default(true).notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("arcade_runs_player_proof_unique").on(
      table.playerId,
      table.proofHash,
    ),
    index("arcade_runs_game_score_idx").on(
      table.game,
      table.score,
      table.verifiedAt,
    ),
    index("arcade_runs_player_created_idx").on(
      table.playerId,
      table.createdAt,
    ),
    index("arcade_runs_published_created_idx").on(
      table.published,
      table.createdAt,
    ),
  ],
);

export const arcadeChainEvidence = sqliteTable(
  "arcade_chain_evidence",
  {
    id: uuidPrimaryKey("id"),
    runId: text("run_id")
      .notNull()
      .references(() => arcadeRuns.id, { onDelete: "cascade" }),
    network: text("network").notNull(),
    chainId: integer("chain_id").notNull(),
    contractAddress: text("contract_address").notNull(),
    transactionHash: text("transaction_hash").notNull(),
    blockNumber: integer("block_number").notNull(),
    status: text("status", { enum: verificationStatusValues })
      .default("verified")
      .notNull(),
    attestedAt: integer("attested_at", { mode: "timestamp_ms" }).notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("arcade_chain_evidence_transaction_unique").on(
      table.transactionHash,
    ),
    index("arcade_chain_evidence_run_idx").on(table.runId),
    index("arcade_chain_evidence_network_block_idx").on(
      table.network,
      table.blockNumber,
    ),
  ],
);

export const arcadeApiEvents = sqliteTable(
  "arcade_api_events",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    fingerprintHash: text("fingerprint_hash").notNull(),
    action: text("action", { enum: arcadeApiActionValues }).notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: integer("created_at", { mode: "timestamp_ms" })
      .default(nowMs)
      .notNull(),
  },
  (table) => [
    index("arcade_api_events_fingerprint_action_idx").on(
      table.fingerprintHash,
      table.action,
      table.createdAt,
    ),
    index("arcade_api_events_expires_idx").on(table.expiresAt),
  ],
);
