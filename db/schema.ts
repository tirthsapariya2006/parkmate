import { date, numeric, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const roleEnum = pgEnum("role", [
    "Admin",
    "Staff",
    "Customer"
]);

const slotStatus = pgEnum("status", [
    "Empty",
    "Parked",
    "Booked"
]);

const vehicalEnum = pgEnum("vehicalType", [
    "Car",
    "Bike",
])

const staffShift = pgEnum("shift", [
    "1",
    "2",
    "3",
])

export const user = pgTable("user", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").unique(),
    password: text("password").notNull(),
    phone: numeric("phone").notNull(),
    role: roleEnum("role").default("Customer").notNull(),
});

export const admin = pgTable("Admin", {
    id : uuid("id").primaryKey().defaultRandom(),
    userId : uuid("user_id").references(() => user.id).notNull().unique(),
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
    slot: text("slot").notNull(),
})

export const billSchema = pgTable("bill_schema", {
    id: uuid("id").defaultRandom(),
    name: text("name").references(() => user.name).notNull(),
    phone: numeric("phone").references(() => user.phone).notNull(),
    parkingTime: numeric("time").notNull(),
    fees: numeric("fees").notNull(),
    date: date("date").notNull(),
    vehicalType: vehicalEnum("vehical_tye").references(() => customer.vehicalType),
    vehicalNumber: text("ehical_number").references(() => customer.vehicalNumber).notNull(),
    slot: text("slot").references(() => customer.slot),
})

export const carSlot = pgTable("car_slot", {
    id: uuid("id").defaultRandom(),
    name: text("name").notNull(),
    status : slotStatus("status").default("Empty"),
})

export const bikeSlot = pgTable("bike_slot", {
    id: uuid("id").defaultRandom(),
    name: text("name").notNull(),
    status : slotStatus("status").default("Empty"),
})