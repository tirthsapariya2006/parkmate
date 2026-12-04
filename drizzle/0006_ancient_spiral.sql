CREATE TABLE "admin" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "admin_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "customer" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "customer_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "staff" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"joining_date" date NOT NULL,
	"salary" numeric NOT NULL,
	"shift" "shift" DEFAULT '1' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "staff_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
INSERT INTO "admin" ("id", "user_id", "created_at") SELECT "id", "user_id", "created_at" FROM "Admin";--> statement-breakpoint
INSERT INTO "customer" ("id", "user_id", "created_at", "updated_at") SELECT "id", "user_id", "created_at", "updated_at" FROM "Customer";--> statement-breakpoint
INSERT INTO "staff" ("id", "user_id", "joining_date", "salary", "shift", "created_at", "updated_at") SELECT "id", "user_id", "joining_date", "salary", "shift", "created_at", "updated_at" FROM "Staff";--> statement-breakpoint
ALTER TABLE "bill_schema" DROP CONSTRAINT "bill_schema_customer_id_Customer_id_fk";
--> statement-breakpoint
ALTER TABLE "vehicle" DROP CONSTRAINT "vehicle_customer_id_Customer_id_fk";
--> statement-breakpoint
ALTER TABLE "Admin" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "Customer" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "Staff" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "Admin" CASCADE;--> statement-breakpoint
DROP TABLE "Customer" CASCADE;--> statement-breakpoint
DROP TABLE "Staff" CASCADE;--> statement-breakpoint
ALTER TABLE "admin" ADD CONSTRAINT "admin_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer" ADD CONSTRAINT "customer_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "staff" ADD CONSTRAINT "staff_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bill_schema" ADD CONSTRAINT "bill_schema_customer_id_customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customer"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle" ADD CONSTRAINT "vehicle_customer_id_customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."customer"("id") ON DELETE cascade ON UPDATE no action;