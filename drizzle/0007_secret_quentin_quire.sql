CREATE TYPE "public"."session_status" AS ENUM('Active', 'Completed');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'Customer'::text;--> statement-breakpoint
DROP TYPE "public"."role";--> statement-breakpoint
CREATE TYPE "public"."role" AS ENUM('Admin', 'Customer');--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'Customer'::"public"."role";--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "role" SET DATA TYPE "public"."role" USING "role"::"public"."role";--> statement-breakpoint
ALTER TABLE "parking_session" ALTER COLUMN "status" DROP DEFAULT;--> statement-breakpoint
ALTER TABLE "parking_session" ALTER COLUMN "status" SET DATA TYPE "public"."session_status" USING "status"::"public"."session_status";--> statement-breakpoint
ALTER TABLE "parking_session" ALTER COLUMN "status" SET DEFAULT 'Active'::"public"."session_status";--> statement-breakpoint
ALTER TABLE "bill_schema" ADD COLUMN "bill_number" text;--> statement-breakpoint
UPDATE "bill_schema" SET "bill_number" = 'PKT-' || EXTRACT(YEAR FROM COALESCE("created_at", now()))::int || '-' || UPPER(SUBSTRING(REPLACE("id"::text, '-', '') FROM 1 FOR 8)) WHERE "bill_number" IS NULL;--> statement-breakpoint
ALTER TABLE "bill_schema" ALTER COLUMN "bill_number" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "bill_schema" ADD CONSTRAINT "bill_schema_bill_number_unique" UNIQUE("bill_number");