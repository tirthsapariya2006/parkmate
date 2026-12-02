import { date, numeric, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", [
    "Admin",
    "Staff",
    "Customer"
]);

export const slotStatus = pgEnum("status", [
    "Empty",
    "Parked",
    "Booked"
]);

export const vehicalEnum = pgEnum("vehicalType", [
    "Car",
    "Bike",
])

export const staffShift = pgEnum("shift", [
    "1",
    "2",
    "3",
])

export const user = pgTable("user", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").unique(),
    password: text("password").notNull(),
    phone: text("phone").notNull(),
    role: roleEnum("role").default("Customer").notNull(),
});

export const admin = pgTable("Admin", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => user.id).notNull().unique(),
})

export const staff = pgTable("Staff", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => user.id).notNull().unique(),
    joiningDate: date("joining_date").notNull(),
    salary: numeric("salary").notNull(),
    shift: staffShift("shift").default("1"),
})

export const customer = pgTable("Customer", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").references(() => user.id).notNull().unique(),
    vehicalType: vehicalEnum("vehical_type").notNull(),
    vehicalNumber: text("vehical_number").notNull().unique(),
    entryTime: timestamp("entry_time").defaultNow(),
    exitTime: timestamp("exit_time"),
    slot: uuid("slot"),
})

export const billSchema = pgTable("bill_schema", {
    id: uuid("id").primaryKey().defaultRandom(),
    customerId: uuid("customer_id").references(() => customer.id).notNull(),
    parkingTime: numeric("time").notNull(),
    fees: numeric("fees").notNull(),
    date: date("date").notNull(),
})

export const carSlot = pgTable("car_slot", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    status: slotStatus("status").default("Empty"),
})

export const bikeSlot = pgTable("bike_slot", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    status: slotStatus("status").default("Empty"),
})