import { z } from "zod";

export const createParkingSessionSchema = z.object({
    vehicleId: z.string().uuid("Invalid vehicle ID"),
    slotId: z.string().uuid("Invalid parking slot ID"),
});

export const getAllParkingSessionsSchema = z.object({
    status: z.enum(["Active", "Completed"]).optional(),
    vehicleId: z.string().uuid("Invalid vehicle ID").optional(),
    slotId: z.string().uuid("Invalid parking slot ID").optional(),
});

export const createParkingSlotSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Slot name is required")
        .max(50, "Slot name must be less than 50 characters"),

    vehicleType: z.enum(["Car", "Bike"], {
        message: "Vehicle type must be Car or Bike",
    }),
});

export const getAllParkingSlotsSchema = z.object({
    status: z.enum(["Empty", "Occupied"]).optional(),
    vehicleType: z.enum(["Car", "Bike"]).optional(),
});

export type CreateParkingSessionInput = z.infer<
    typeof createParkingSessionSchema
>;

export type GetAllParkingSessionsInput = z.infer<
    typeof getAllParkingSessionsSchema
>;

export type CreateParkingSlotInput = z.infer<
    typeof createParkingSlotSchema
>;

export type GetAllParkingSlotsInput = z.infer<
    typeof getAllParkingSlotsSchema
>;
