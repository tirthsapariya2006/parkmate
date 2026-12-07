import { pgEnum } from "drizzle-orm/pg-core";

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

export const vehicleEnum = pgEnum("vehicalType", [
    "Car",
    "Bike",
])

export const staffShift = pgEnum("shift", [
    "1",
    "2",
    "3",
])
