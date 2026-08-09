import {
  bigint,
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

export const ownershipEnum = pgEnum("project_ownership", [
  "independent",
  "team",
]);

export const categoryEnum = pgEnum("project_category", [
  "products",
  "protocols",
  "games",
  "infrastructure",
  "agents",
  "applications",
]);

export const evidenceTypeEnum = pgEnum("evidence_type", [
  "repository",
  "deployment",
  "award",
  "documentation",
  "contract",
  "transaction",
]);

export const deploymentEnvironmentEnum = pgEnum("deployment_environment", [
  "demo",
  "testnet",
  "mainnet_demo",
  "production",
]);

export const verificationStatusEnum = pgEnum("verification_status", [
  "planned",
  "pending",
  "verified",
  "failed",
]);

export const arcadeGameEnum = pgEnum("arcade_game", [
  "labyrinth",
  "raylab",
  "colony",
  "hashrush",
  "pixelforge",
]);

export const arcadePlayerStatusEnum = pgEnum("arcade_player_status", [
  "active",
  "hidden",
  "banned",
]);

export const arcadeApiActionEnum = pgEnum("arcade_api_action", [
  "profile",
  "submit",
]);

export const contactInquiryTypeEnum = pgEnum("contact_inquiry_type", [
  "product",
  "collaboration",
  "web3",
  "other",
]);

export const contactInquiryStatusEnum = pgEnum("contact_inquiry_status", [
  "new",
  "reviewing",
  "replied",
  "archived",
  "spam",
]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
};

export const profiles = pgTable(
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
    available: boolean("available").default(true).notNull(),
    ...timestamps,
  },
  (table) => [uniqueIndex("profiles_handle_unique").on(table.handle)],
);

export const socialLinks = pgTable(
  "social_links",
  {
    id: serial("id").primaryKey(),
    profileId: text("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    url: text("url").notNull(),
    sortOrder: integer("sort_order").default(0).notNull(),
    published: boolean("published").default(true).notNull(),
    ...timestamps,
  },
  (table) => [index("social_links_profile_idx").on(table.profileId)],
);

export const portfolioProjects = pgTable(
  "projects",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    ownership: ownershipEnum("ownership").notNull(),
    category: categoryEnum("category").notNull(),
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
    featured: boolean("featured").default(false).notNull(),
    published: boolean("published").default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index("projects_published_sort_idx").on(table.published, table.sortOrder),
    index("projects_ownership_idx").on(table.ownership),
    index("projects_category_idx").on(table.category),
  ],
);

export const projectLinks = pgTable(
  "project_links",
  {
    id: serial("id").primaryKey(),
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

export const projectContributions = pgTable(
  "project_contributions",
  {
    id: serial("id").primaryKey(),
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

export const projectArchitecture = pgTable(
  "project_architecture",
  {
    id: serial("id").primaryKey(),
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

export const technologies = pgTable("technologies", {
  id: text("id").primaryKey(),
  label: text("label").notNull(),
  officialUrl: text("official_url"),
  license: text("license"),
  ...timestamps,
});

export const projectTechnologies = pgTable(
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

export const contributors = pgTable(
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

export const projectContributors = pgTable(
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

export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    organization: text("organization"),
    type: contactInquiryTypeEnum("type").notNull(),
    message: text("message").notNull(),
    locale: text("locale").notNull(),
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),
    fingerprintHash: text("fingerprint_hash").notNull(),
    dedupeHash: text("dedupe_hash").notNull(),
    status: contactInquiryStatusEnum("status").default("new").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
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

export const adminOauthStates = pgTable(
  "admin_oauth_states",
  {
    stateHash: text("state_hash").primaryKey(),
    codeVerifier: text("code_verifier").notNull(),
    locale: text("locale").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("admin_oauth_states_expires_idx").on(table.expiresAt)],
);

export const adminSessions = pgTable(
  "admin_sessions",
  {
    tokenHash: text("token_hash").primaryKey(),
    githubUserId: bigint("github_user_id", { mode: "number" }).notNull(),
    githubLogin: text("github_login").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("admin_sessions_user_idx").on(table.githubUserId),
    index("admin_sessions_expires_idx").on(table.expiresAt),
  ],
);

export const evidence = pgTable(
  "evidence",
  {
    id: serial("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    type: evidenceTypeEnum("type").notNull(),
    titleEs: text("title_es").notNull(),
    titleEn: text("title_en").notNull(),
    sourceName: text("source_name").notNull(),
    url: text("url").notNull(),
    checksum: text("checksum"),
    observedAt: timestamp("observed_at", { withTimezone: true }),
    verifiedAt: timestamp("verified_at", { withTimezone: true }),
    published: boolean("published").default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index("evidence_project_idx").on(table.projectId),
    index("evidence_published_idx").on(table.published),
  ],
);

export const deployments = pgTable(
  "deployments",
  {
    id: serial("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    environment: deploymentEnvironmentEnum("environment").notNull(),
    network: text("network"),
    url: text("url"),
    repositoryUrl: text("repository_url"),
    contractAddress: text("contract_address"),
    status: verificationStatusEnum("status").default("planned").notNull(),
    deployedAt: timestamp("deployed_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [index("deployments_project_idx").on(table.projectId)],
);

export const chainAttestations = pgTable(
  "chain_attestations",
  {
    id: serial("id").primaryKey(),
    projectId: text("project_id")
      .notNull()
      .references(() => portfolioProjects.id, { onDelete: "cascade" }),
    network: text("network").notNull(),
    contractId: text("contract_id"),
    transactionHash: text("transaction_hash"),
    contentHash: text("content_hash").notNull(),
    status: verificationStatusEnum("status").default("planned").notNull(),
    recordedAt: timestamp("recorded_at", { withTimezone: true }),
    ...timestamps,
  },
  (table) => [
    index("chain_attestations_project_idx").on(table.projectId),
    uniqueIndex("chain_attestations_content_hash_unique").on(table.contentHash),
  ],
);

export const arcadePlayers = pgTable(
  "arcade_players",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    alias: text("alias").notNull(),
    aliasKey: text("alias_key").notNull(),
    tokenHash: text("token_hash").notNull(),
    locale: text("locale").default("es").notNull(),
    status: arcadePlayerStatusEnum("status").default("active").notNull(),
    lastSeenAt: timestamp("last_seen_at", { withTimezone: true })
      .defaultNow()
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

export const arcadeRuns = pgTable(
  "arcade_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    playerId: uuid("player_id")
      .notNull()
      .references(() => arcadePlayers.id, { onDelete: "restrict" }),
    game: arcadeGameEnum("game").notNull(),
    engineVersion: text("engine_version").notNull(),
    seed: text("seed").notNull(),
    proof: jsonb("proof").$type<Record<string, unknown>>().notNull(),
    proofHash: text("proof_hash").notNull(),
    score: integer("score").notNull(),
    resultFingerprint: text("result_fingerprint").notNull(),
    requestFingerprintHash: text("request_fingerprint_hash").notNull(),
    verifiedAt: timestamp("verified_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    published: boolean("published").default(true).notNull(),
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

export const arcadeChainEvidence = pgTable(
  "arcade_chain_evidence",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    runId: uuid("run_id")
      .notNull()
      .references(() => arcadeRuns.id, { onDelete: "cascade" }),
    network: text("network").notNull(),
    chainId: integer("chain_id").notNull(),
    contractAddress: text("contract_address").notNull(),
    transactionHash: text("transaction_hash").notNull(),
    blockNumber: bigint("block_number", { mode: "number" }).notNull(),
    status: verificationStatusEnum("status").default("verified").notNull(),
    attestedAt: timestamp("attested_at", { withTimezone: true }).notNull(),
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

export const arcadeApiEvents = pgTable(
  "arcade_api_events",
  {
    id: serial("id").primaryKey(),
    fingerprintHash: text("fingerprint_hash").notNull(),
    action: arcadeApiActionEnum("action").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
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
