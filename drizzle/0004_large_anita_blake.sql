CREATE TABLE "parking_session" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"vehicle_id" uuid NOT NULL,
	"slot_id" uuid NOT NULL,
	"entry_time" timestamp DEFAULT now() NOT NULL,
	"exit_time" timestamp,
	"status" text DEFAULT 'Active' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vehicle" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"vehicle_type" "vehicalType" NOT NULL,
	"vehicle_number" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "vehicle_vehicle_number_unique" UNIQUE("vehicle_number")
);
--> statement-breakpoint
ALTER TABLE "Customer" DROP CONSTRAINT "Customer_vehical_number_unique";--> statement-breakpoint
ALTER TABLE "Customer" DROP CONSTRAINT "Customer_slot_parking_slot_id_fk";
--> statement-breakpoint
ALTER TABLE "user" ALTER COLUMN "email" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "parking_session" ADD CONSTRAINT "parking_session_vehicle_id_vehicle_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."vehicle"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "parking_session" ADD CONSTRAINT "parking_session_slot_id_parking_slot_id_fk" FOREIGN KEY ("slot_id") REFERENCES "public"."parking_slot"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle" ADD CONSTRAINT "vehicle_customer_id_Customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."Customer"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Customer" DROP COLUMN "vehical_type";--> statement-breakpoint
ALTER TABLE "Customer" DROP COLUMN "vehical_number";--> statement-breakpoint
ALTER TABLE "Customer" DROP COLUMN "entry_time";--> statement-breakpoint
ALTER TABLE "Customer" DROP COLUMN "exit_time";--> statement-breakpoint
ALTER TABLE "Customer" DROP COLUMN "slot";