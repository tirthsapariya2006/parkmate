import { date, numeric, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { roleEnum, sessionStatus, slotStatus, staffShift, vehicleEnum } from "./enums";
export { roleEnum, sessionStatus, slotStatus, staffShift, vehicleEnum };

export const users = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").unique().notNull(),
    password: text("password").notNull(),
    phone: text("phone").notNull().unique(),
    role: roleEnum("role").default("Customer").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const admin = pgTable("admin", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id).notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const staff = pgTable("staff", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id).notNull().unique(),
    joiningDate: date("joining_date").notNull(),
    salary: numeric("salary").notNull(),
    shift: staffShift("shift").default("1").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
})

export const customer = pgTable("customer", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => users.id).notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
    deletedAt: timestamp("deleted_at"),
})

export const billSchema = pgTable("bill_schema", {
    id: uuid("id").primaryKey().defaultRandom(),
    billNumber: text("bill_number").notNull().unique(),
    customerId: uuid("customer_id").references(() => customer.id).notNull(),
    parkingTime: numeric("time").notNull(),
    fees: numeric("fees").notNull(),
    date: date("date").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const parkingSlot = pgTable("parking_slot", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    vehicleType: vehicleEnum("vehicle_type").notNull(),
    status: slotStatus("status").default("Empty").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
})

export const vehicle = pgTable("vehicle", {
    id: uuid("id").primaryKey().defaultRandom(),
    customerId: uuid("customer_id")
        .references(() => customer.id, {
            onDelete: "cascade",
        })
        .notNull(),
    vehicleType: vehicleEnum("vehicle_type").notNull(),
    vehicleNumber: text("vehicle_number")
        .notNull()
        .unique(),
    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .notNull(),
})

export const parkingSession = pgTable("parking_session", {
    id: uuid("id").primaryKey().defaultRandom(),
    vehicleId: uuid("vehicle_id")
        .references(() => vehicle.id)
        .notNull(),
    slotId: uuid("slot_id")
        .references(() => parkingSlot.id)
        .notNull(),
    entryTime: timestamp("entry_time")
        .defaultNow()
        .notNull(),
    exitTime: timestamp("exit_time"),
    status: sessionStatus("status")
        .default("Active")
        .notNull(),
    createdAt: timestamp("created_at")
        .defaultNow()
        .notNull(),
});