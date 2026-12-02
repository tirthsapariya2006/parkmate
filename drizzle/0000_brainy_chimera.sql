CREATE TYPE "public"."role" AS ENUM('Admin', 'Staff', 'Customer');--> statement-breakpoint
CREATE TYPE "public"."status" AS ENUM('Empty', 'Parked', 'Booked');--> statement-breakpoint
CREATE TYPE "public"."shift" AS ENUM('1', '2', '3');--> statement-breakpoint
CREATE TYPE "public"."vehicalType" AS ENUM('Car', 'Bike');--> statement-breakpoint
CREATE TABLE "Admin" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	CONSTRAINT "Admin_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "bike_slot" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"status" "status" DEFAULT 'Empty'
);
--> statement-breakpoint
CREATE TABLE "bill_schema" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"customer_id" uuid NOT NULL,
	"time" numeric NOT NULL,
	"fees" numeric NOT NULL,
	"date" date NOT NULL
);
--> statement-breakpoint
CREATE TABLE "car_slot" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"status" "status" DEFAULT 'Empty'
);
--> statement-breakpoint
CREATE TABLE "Customer" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"vehical_type" "vehicalType" NOT NULL,
	"vehical_number" text NOT NULL,
	"entry_time" timestamp DEFAULT now(),
	"exit_time" timestamp,
	"slot" uuid,
	CONSTRAINT "Customer_user_id_unique" UNIQUE("user_id"),
	CONSTRAINT "Customer_vehical_number_unique" UNIQUE("vehical_number")
);
--> statement-breakpoint
CREATE TABLE "Staff" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"joining_date" date NOT NULL,
	"salary" numeric NOT NULL,
	"shift" "shift" DEFAULT '1',
	CONSTRAINT "Staff_user_id_unique" UNIQUE("user_id")
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"password" text NOT NULL,
	"phone" numeric NOT NULL,
	"role" "role" DEFAULT 'Customer' NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "Admin" ADD CONSTRAINT "Admin_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "bill_schema" ADD CONSTRAINT "bill_schema_customer_id_Customer_id_fk" FOREIGN KEY ("customer_id") REFERENCES "public"."Customer"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Customer" ADD CONSTRAINT "Customer_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "Staff" ADD CONSTRAINT "Staff_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE no action ON UPDATE no action;