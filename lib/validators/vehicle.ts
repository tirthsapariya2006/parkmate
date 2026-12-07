import z from "zod";

export const vehicleValidation = z.object({
    vehicleNumber: z.string().length(10, "Length must be 10")
})