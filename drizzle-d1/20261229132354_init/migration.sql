CREATE TABLE `admin_oauth_states` (
	`state_hash` text PRIMARY KEY,
	`code_verifier` text NOT NULL,
	`locale` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `admin_sessions` (
	`token_hash` text PRIMARY KEY,
	`github_user_id` integer NOT NULL,
	`github_login` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `arcade_api_events` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`fingerprint_hash` text NOT NULL,
	`action` text NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `arcade_chain_evidence` (
	`id` text PRIMARY KEY,
	`run_id` text NOT NULL,
	`network` text NOT NULL,
	`chain_id` integer NOT NULL,
	`contract_address` text NOT NULL,
	`transaction_hash` text NOT NULL,
	`block_number` integer NOT NULL,
	`status` text DEFAULT 'verified' NOT NULL,
	`attested_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_arcade_chain_evidence_run_id_arcade_runs_id_fk` FOREIGN KEY (`run_id`) REFERENCES `arcade_runs`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `arcade_players` (
	`id` text PRIMARY KEY,
	`alias` text NOT NULL,
	`alias_key` text NOT NULL,
	`token_hash` text NOT NULL,
	`locale` text DEFAULT 'es' NOT NULL,
	`status` text DEFAULT 'active' NOT NULL,
	`last_seen_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `arcade_runs` (
	`id` text PRIMARY KEY,
	`player_id` text NOT NULL,
	`game` text NOT NULL,
	`engine_version` text NOT NULL,
	`seed` text NOT NULL,
	`proof` text NOT NULL,
	`proof_hash` text NOT NULL,
	`score` integer NOT NULL,
	`result_fingerprint` text NOT NULL,
	`request_fingerprint_hash` text NOT NULL,
	`verified_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`published` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_arcade_runs_player_id_arcade_players_id_fk` FOREIGN KEY (`player_id`) REFERENCES `arcade_players`(`id`) ON DELETE RESTRICT
);
--> statement-breakpoint
CREATE TABLE `chain_attestations` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`network` text NOT NULL,
	`contract_id` text,
	`transaction_hash` text,
	`content_hash` text NOT NULL,
	`status` text DEFAULT 'planned' NOT NULL,
	`recorded_at` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_chain_attestations_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `contact_inquiries` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`organization` text,
	`type` text NOT NULL,
	`message` text NOT NULL,
	`locale` text NOT NULL,
	`consent_at` integer NOT NULL,
	`fingerprint_hash` text NOT NULL,
	`dedupe_hash` text NOT NULL,
	`status` text DEFAULT 'new' NOT NULL,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `contributors` (
	`id` text PRIMARY KEY,
	`display_name` text NOT NULL,
	`profile_url` text,
	`github_handle` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `deployments` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`environment` text NOT NULL,
	`network` text,
	`url` text,
	`repository_url` text,
	`contract_address` text,
	`status` text DEFAULT 'planned' NOT NULL,
	`deployed_at` integer,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_deployments_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `evidence` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`type` text NOT NULL,
	`title_es` text NOT NULL,
	`title_en` text NOT NULL,
	`source_name` text NOT NULL,
	`url` text NOT NULL,
	`checksum` text,
	`observed_at` integer,
	`verified_at` integer,
	`published` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_evidence_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `projects` (
	`id` text PRIMARY KEY,
	`name` text NOT NULL,
	`ownership` text NOT NULL,
	`category` text NOT NULL,
	`kind_es` text NOT NULL,
	`kind_en` text NOT NULL,
	`description_es` text NOT NULL,
	`description_en` text NOT NULL,
	`role_es` text NOT NULL,
	`role_en` text NOT NULL,
	`stage_es` text NOT NULL,
	`stage_en` text NOT NULL,
	`context_es` text NOT NULL,
	`context_en` text NOT NULL,
	`status_note_es` text NOT NULL,
	`status_note_en` text NOT NULL,
	`proof_es` text,
	`proof_en` text,
	`network` text,
	`preview_src` text,
	`preview_alt_es` text,
	`preview_alt_en` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`featured` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`id` text PRIMARY KEY,
	`handle` text NOT NULL,
	`display_name` text NOT NULL,
	`headline_es` text NOT NULL,
	`headline_en` text NOT NULL,
	`bio_es` text NOT NULL,
	`bio_en` text NOT NULL,
	`location` text NOT NULL,
	`current_focus_es` text,
	`current_focus_en` text,
	`available` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `project_architecture` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`text_es` text NOT NULL,
	`text_en` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_project_architecture_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `project_contributions` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`text_es` text NOT NULL,
	`text_en` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_project_contributions_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `project_contributors` (
	`project_id` text NOT NULL,
	`contributor_id` text NOT NULL,
	`role_es` text NOT NULL,
	`role_en` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	CONSTRAINT `project_contributors_pk` PRIMARY KEY(`project_id`, `contributor_id`),
	CONSTRAINT `fk_project_contributors_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_project_contributors_contributor_id_contributors_id_fk` FOREIGN KEY (`contributor_id`) REFERENCES `contributors`(`id`) ON DELETE RESTRICT
);
--> statement-breakpoint
CREATE TABLE `project_links` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`project_id` text NOT NULL,
	`label_es` text NOT NULL,
	`label_en` text NOT NULL,
	`href` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_project_links_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `project_technologies` (
	`project_id` text NOT NULL,
	`technology_id` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	CONSTRAINT `project_technologies_pk` PRIMARY KEY(`project_id`, `technology_id`),
	CONSTRAINT `fk_project_technologies_project_id_projects_id_fk` FOREIGN KEY (`project_id`) REFERENCES `projects`(`id`) ON DELETE CASCADE,
	CONSTRAINT `fk_project_technologies_technology_id_technologies_id_fk` FOREIGN KEY (`technology_id`) REFERENCES `technologies`(`id`) ON DELETE RESTRICT
);
--> statement-breakpoint
CREATE TABLE `social_links` (
	`id` integer PRIMARY KEY AUTOINCREMENT,
	`profile_id` text NOT NULL,
	`label` text NOT NULL,
	`url` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`published` integer DEFAULT true NOT NULL,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	CONSTRAINT `fk_social_links_profile_id_profiles_id_fk` FOREIGN KEY (`profile_id`) REFERENCES `profiles`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `technologies` (
	`id` text PRIMARY KEY,
	`label` text NOT NULL,
	`official_url` text,
	`license` text,
	`created_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL,
	`updated_at` integer DEFAULT (cast(unixepoch('subsec') * 1000 as integer)) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `admin_oauth_states_expires_idx` ON `admin_oauth_states` (`expires_at`);--> statement-breakpoint
CREATE INDEX `admin_sessions_user_idx` ON `admin_sessions` (`github_user_id`);--> statement-breakpoint
CREATE INDEX `admin_sessions_expires_idx` ON `admin_sessions` (`expires_at`);--> statement-breakpoint
CREATE INDEX `arcade_api_events_fingerprint_action_idx` ON `arcade_api_events` (`fingerprint_hash`,`action`,`created_at`);--> statement-breakpoint
CREATE INDEX `arcade_api_events_expires_idx` ON `arcade_api_events` (`expires_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `arcade_chain_evidence_transaction_unique` ON `arcade_chain_evidence` (`transaction_hash`);--> statement-breakpoint
CREATE INDEX `arcade_chain_evidence_run_idx` ON `arcade_chain_evidence` (`run_id`);--> statement-breakpoint
CREATE INDEX `arcade_chain_evidence_network_block_idx` ON `arcade_chain_evidence` (`network`,`block_number`);--> statement-breakpoint
CREATE UNIQUE INDEX `arcade_players_alias_key_unique` ON `arcade_players` (`alias_key`);--> statement-breakpoint
CREATE UNIQUE INDEX `arcade_players_token_hash_unique` ON `arcade_players` (`token_hash`);--> statement-breakpoint
CREATE INDEX `arcade_players_status_created_idx` ON `arcade_players` (`status`,`created_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `arcade_runs_player_proof_unique` ON `arcade_runs` (`player_id`,`proof_hash`);--> statement-breakpoint
CREATE INDEX `arcade_runs_game_score_idx` ON `arcade_runs` (`game`,`score`,`verified_at`);--> statement-breakpoint
CREATE INDEX `arcade_runs_player_created_idx` ON `arcade_runs` (`player_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `arcade_runs_published_created_idx` ON `arcade_runs` (`published`,`created_at`);--> statement-breakpoint
CREATE INDEX `chain_attestations_project_idx` ON `chain_attestations` (`project_id`);--> statement-breakpoint
CREATE UNIQUE INDEX `chain_attestations_content_hash_unique` ON `chain_attestations` (`content_hash`);--> statement-breakpoint
CREATE UNIQUE INDEX `contact_inquiries_dedupe_unique` ON `contact_inquiries` (`dedupe_hash`);--> statement-breakpoint
CREATE INDEX `contact_inquiries_fingerprint_created_idx` ON `contact_inquiries` (`fingerprint_hash`,`created_at`);--> statement-breakpoint
CREATE INDEX `contact_inquiries_status_created_idx` ON `contact_inquiries` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `contact_inquiries_expires_idx` ON `contact_inquiries` (`expires_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `contributors_github_handle_unique` ON `contributors` (`github_handle`);--> statement-breakpoint
CREATE INDEX `deployments_project_idx` ON `deployments` (`project_id`);--> statement-breakpoint
CREATE INDEX `evidence_project_idx` ON `evidence` (`project_id`);--> statement-breakpoint
CREATE INDEX `evidence_published_idx` ON `evidence` (`published`);--> statement-breakpoint
CREATE INDEX `projects_published_sort_idx` ON `projects` (`published`,`sort_order`);--> statement-breakpoint
CREATE INDEX `projects_ownership_idx` ON `projects` (`ownership`);--> statement-breakpoint
CREATE INDEX `projects_category_idx` ON `projects` (`category`);--> statement-breakpoint
CREATE UNIQUE INDEX `profiles_handle_unique` ON `profiles` (`handle`);--> statement-breakpoint
CREATE INDEX `project_architecture_project_idx` ON `project_architecture` (`project_id`);--> statement-breakpoint
CREATE INDEX `project_contributions_project_idx` ON `project_contributions` (`project_id`);--> statement-breakpoint
CREATE INDEX `project_contributors_project_idx` ON `project_contributors` (`project_id`);--> statement-breakpoint
CREATE INDEX `project_links_project_idx` ON `project_links` (`project_id`);--> statement-breakpoint
CREATE INDEX `project_technologies_project_idx` ON `project_technologies` (`project_id`);--> statement-breakpoint
CREATE INDEX `social_links_profile_idx` ON `social_links` (`profile_id`);