CREATE TYPE "contact_inquiry_status" AS ENUM('new', 'reviewing', 'replied', 'archived', 'spam');--> statement-breakpoint
CREATE TYPE "contact_inquiry_type" AS ENUM('product', 'collaboration', 'web3', 'other');--> statement-breakpoint
CREATE TABLE "contact_inquiries" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"organization" text,
	"type" "contact_inquiry_type" NOT NULL,
	"message" text NOT NULL,
	"locale" text NOT NULL,
	"consent_at" timestamp with time zone NOT NULL,
	"fingerprint_hash" text NOT NULL,
	"dedupe_hash" text NOT NULL,
	"status" "contact_inquiry_status" DEFAULT 'new'::"contact_inquiry_status" NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "contact_inquiries_dedupe_unique" ON "contact_inquiries" ("dedupe_hash");--> statement-breakpoint
CREATE INDEX "contact_inquiries_fingerprint_created_idx" ON "contact_inquiries" ("fingerprint_hash","created_at");--> statement-breakpoint
CREATE INDEX "contact_inquiries_status_created_idx" ON "contact_inquiries" ("status","created_at");--> statement-breakpoint
CREATE INDEX "contact_inquiries_expires_idx" ON "contact_inquiries" ("expires_at");