CREATE TYPE "arcade_api_action" AS ENUM('profile', 'submit');--> statement-breakpoint
CREATE TYPE "arcade_game" AS ENUM('labyrinth', 'raylab', 'colony', 'hashrush', 'pixelforge');--> statement-breakpoint
CREATE TYPE "arcade_player_status" AS ENUM('active', 'hidden', 'banned');--> statement-breakpoint
CREATE TABLE "arcade_api_events" (
	"id" serial PRIMARY KEY,
	"fingerprint_hash" text NOT NULL,
	"action" "arcade_api_action" NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arcade_chain_evidence" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"run_id" uuid NOT NULL,
	"network" text NOT NULL,
	"chain_id" integer NOT NULL,
	"contract_address" text NOT NULL,
	"transaction_hash" text NOT NULL,
	"block_number" bigint NOT NULL,
	"status" "verification_status" DEFAULT 'verified'::"verification_status" NOT NULL,
	"attested_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arcade_players" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"alias" text NOT NULL,
	"alias_key" text NOT NULL,
	"token_hash" text NOT NULL,
	"locale" text DEFAULT 'es' NOT NULL,
	"status" "arcade_player_status" DEFAULT 'active'::"arcade_player_status" NOT NULL,
	"last_seen_at" timestamp with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "arcade_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"player_id" uuid NOT NULL,
	"game" "arcade_game" NOT NULL,
	"engine_version" text NOT NULL,
	"seed" text NOT NULL,
	"proof" jsonb NOT NULL,
	"proof_hash" text NOT NULL,
	"score" integer NOT NULL,
	"result_fingerprint" text NOT NULL,
	"request_fingerprint_hash" text NOT NULL,
	"verified_at" timestamp with time zone DEFAULT now() NOT NULL,
	"published" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "arcade_api_events_fingerprint_action_idx" ON "arcade_api_events" ("fingerprint_hash","action","created_at");--> statement-breakpoint
CREATE INDEX "arcade_api_events_expires_idx" ON "arcade_api_events" ("expires_at");--> statement-breakpoint
CREATE UNIQUE INDEX "arcade_chain_evidence_transaction_unique" ON "arcade_chain_evidence" ("transaction_hash");--> statement-breakpoint
CREATE INDEX "arcade_chain_evidence_run_idx" ON "arcade_chain_evidence" ("run_id");--> statement-breakpoint
CREATE INDEX "arcade_chain_evidence_network_block_idx" ON "arcade_chain_evidence" ("network","block_number");--> statement-breakpoint
CREATE UNIQUE INDEX "arcade_players_alias_key_unique" ON "arcade_players" ("alias_key");--> statement-breakpoint
CREATE UNIQUE INDEX "arcade_players_token_hash_unique" ON "arcade_players" ("token_hash");--> statement-breakpoint
CREATE INDEX "arcade_players_status_created_idx" ON "arcade_players" ("status","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "arcade_runs_player_proof_unique" ON "arcade_runs" ("player_id","proof_hash");--> statement-breakpoint
CREATE INDEX "arcade_runs_game_score_idx" ON "arcade_runs" ("game","score","verified_at");--> statement-breakpoint
CREATE INDEX "arcade_runs_player_created_idx" ON "arcade_runs" ("player_id","created_at");--> statement-breakpoint
CREATE INDEX "arcade_runs_published_created_idx" ON "arcade_runs" ("published","created_at");--> statement-breakpoint
ALTER TABLE "arcade_chain_evidence" ADD CONSTRAINT "arcade_chain_evidence_run_id_arcade_runs_id_fkey" FOREIGN KEY ("run_id") REFERENCES "arcade_runs"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "arcade_runs" ADD CONSTRAINT "arcade_runs_player_id_arcade_players_id_fkey" FOREIGN KEY ("player_id") REFERENCES "arcade_players"("id") ON DELETE RESTRICT;