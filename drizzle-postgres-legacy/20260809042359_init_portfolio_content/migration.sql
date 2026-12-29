CREATE TYPE "project_category" AS ENUM('products', 'protocols', 'games', 'infrastructure', 'agents', 'applications');--> statement-breakpoint
CREATE TYPE "deployment_environment" AS ENUM('demo', 'testnet', 'mainnet_demo', 'production');--> statement-breakpoint
CREATE TYPE "evidence_type" AS ENUM('repository', 'deployment', 'award', 'documentation', 'contract', 'transaction');--> statement-breakpoint
CREATE TYPE "project_ownership" AS ENUM('independent', 'team');--> statement-breakpoint
CREATE TYPE "verification_status" AS ENUM('planned', 'pending', 'verified', 'failed');--> statement-breakpoint
CREATE TABLE "chain_attestations" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"network" text NOT NULL,
	"contract_id" text,
	"transaction_hash" text,
	"content_hash" text NOT NULL,
	"status" "verification_status" DEFAULT 'planned'::"verification_status" NOT NULL,
	"recorded_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contributors" (
	"id" text PRIMARY KEY,
	"display_name" text NOT NULL,
	"profile_url" text,
	"github_handle" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "deployments" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"environment" "deployment_environment" NOT NULL,
	"network" text,
	"url" text,
	"repository_url" text,
	"contract_address" text,
	"status" "verification_status" DEFAULT 'planned'::"verification_status" NOT NULL,
	"deployed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "evidence" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"type" "evidence_type" NOT NULL,
	"title_es" text NOT NULL,
	"title_en" text NOT NULL,
	"source_name" text NOT NULL,
	"url" text NOT NULL,
	"checksum" text,
	"observed_at" timestamp with time zone,
	"verified_at" timestamp with time zone,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "projects" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"ownership" "project_ownership" NOT NULL,
	"category" "project_category" NOT NULL,
	"kind_es" text NOT NULL,
	"kind_en" text NOT NULL,
	"description_es" text NOT NULL,
	"description_en" text NOT NULL,
	"role_es" text NOT NULL,
	"role_en" text NOT NULL,
	"stage_es" text NOT NULL,
	"stage_en" text NOT NULL,
	"context_es" text NOT NULL,
	"context_en" text NOT NULL,
	"status_note_es" text NOT NULL,
	"status_note_en" text NOT NULL,
	"proof_es" text,
	"proof_en" text,
	"network" text,
	"preview_src" text,
	"preview_alt_es" text,
	"preview_alt_en" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"featured" boolean DEFAULT false NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "profiles" (
	"id" text PRIMARY KEY,
	"handle" text NOT NULL,
	"display_name" text NOT NULL,
	"headline_es" text NOT NULL,
	"headline_en" text NOT NULL,
	"bio_es" text NOT NULL,
	"bio_en" text NOT NULL,
	"location" text NOT NULL,
	"current_focus_es" text,
	"current_focus_en" text,
	"available" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_architecture" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"text_es" text NOT NULL,
	"text_en" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_contributions" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"text_es" text NOT NULL,
	"text_en" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_contributors" (
	"project_id" text,
	"contributor_id" text,
	"role_es" text NOT NULL,
	"role_en" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "project_contributors_pkey" PRIMARY KEY("project_id","contributor_id")
);
--> statement-breakpoint
CREATE TABLE "project_links" (
	"id" serial PRIMARY KEY,
	"project_id" text NOT NULL,
	"label_es" text NOT NULL,
	"label_en" text NOT NULL,
	"href" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "project_technologies" (
	"project_id" text,
	"technology_id" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "project_technologies_pkey" PRIMARY KEY("project_id","technology_id")
);
--> statement-breakpoint
CREATE TABLE "social_links" (
	"id" serial PRIMARY KEY,
	"profile_id" text NOT NULL,
	"label" text NOT NULL,
	"url" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "technologies" (
	"id" text PRIMARY KEY,
	"label" text NOT NULL,
	"official_url" text,
	"license" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "chain_attestations_project_idx" ON "chain_attestations" ("project_id");--> statement-breakpoint
CREATE UNIQUE INDEX "chain_attestations_content_hash_unique" ON "chain_attestations" ("content_hash");--> statement-breakpoint
CREATE UNIQUE INDEX "contributors_github_handle_unique" ON "contributors" ("github_handle");--> statement-breakpoint
CREATE INDEX "deployments_project_idx" ON "deployments" ("project_id");--> statement-breakpoint
CREATE INDEX "evidence_project_idx" ON "evidence" ("project_id");--> statement-breakpoint
CREATE INDEX "evidence_published_idx" ON "evidence" ("published");--> statement-breakpoint
CREATE INDEX "projects_published_sort_idx" ON "projects" ("published","sort_order");--> statement-breakpoint
CREATE INDEX "projects_ownership_idx" ON "projects" ("ownership");--> statement-breakpoint
CREATE INDEX "projects_category_idx" ON "projects" ("category");--> statement-breakpoint
CREATE UNIQUE INDEX "profiles_handle_unique" ON "profiles" ("handle");--> statement-breakpoint
CREATE INDEX "project_architecture_project_idx" ON "project_architecture" ("project_id");--> statement-breakpoint
CREATE INDEX "project_contributions_project_idx" ON "project_contributions" ("project_id");--> statement-breakpoint
CREATE INDEX "project_contributors_project_idx" ON "project_contributors" ("project_id");--> statement-breakpoint
CREATE INDEX "project_links_project_idx" ON "project_links" ("project_id");--> statement-breakpoint
CREATE INDEX "project_technologies_project_idx" ON "project_technologies" ("project_id");--> statement-breakpoint
CREATE INDEX "social_links_profile_idx" ON "social_links" ("profile_id");--> statement-breakpoint
ALTER TABLE "chain_attestations" ADD CONSTRAINT "chain_attestations_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "deployments" ADD CONSTRAINT "deployments_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "evidence" ADD CONSTRAINT "evidence_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_architecture" ADD CONSTRAINT "project_architecture_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_contributions" ADD CONSTRAINT "project_contributions_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_contributors" ADD CONSTRAINT "project_contributors_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_contributors" ADD CONSTRAINT "project_contributors_contributor_id_contributors_id_fkey" FOREIGN KEY ("contributor_id") REFERENCES "contributors"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "project_links" ADD CONSTRAINT "project_links_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_technologies" ADD CONSTRAINT "project_technologies_project_id_projects_id_fkey" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "project_technologies" ADD CONSTRAINT "project_technologies_technology_id_technologies_id_fkey" FOREIGN KEY ("technology_id") REFERENCES "technologies"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "social_links" ADD CONSTRAINT "social_links_profile_id_profiles_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profiles"("id") ON DELETE CASCADE;