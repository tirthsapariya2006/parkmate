CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"password" text NOT NULL,
	"phone" text NOT NULL,
	"role" "role" DEFAULT 'Customer' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email"),
	CONSTRAINT "users_phone_unique" UNIQUE("phone")
);
--> statement-breakpoint
INSERT INTO "users" ("id", "name", "email", "password", "phone", "role", "created_at", "updated_at") SELECT "id", "name", "email", "password", "phone", "role", "created_at", "updated_at" FROM "user";--> statement-breakpoint
ALTER TABLE "Admin" DROP CONSTRAINT "Admin_user_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "Customer" DROP CONSTRAINT "Customer_user_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "Staff" DROP CONSTRAINT "Staff_user_id_user_id_fk";
--> statement-breakpoint
ALTER TABLE "user" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "user" CASCADE;--> statement-breakpoint
ALTER TABLE "Admin" ADD CONSTRAINT "Admin_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;