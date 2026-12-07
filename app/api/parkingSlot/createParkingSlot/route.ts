
import { db } from "@/db";
import { parkingSlot } from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";
import { createParkingSlotSchema } from "@/lib/validators/parkingSlot";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const user = await getCurrentUser();

        if (!user || !["Customer", "Staff", "Admin"].includes(user.role)) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const body = await req.json();

        const parsed = createParkingSlotSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json({
                success: false,
                errors: parsed.error.flatten(),
            }, { status: 400 });
        }

        const { name, vehicleType } = parsed.data;


        const [result] = await db
            .insert(parkingSlot)
            .values({
                name: name.trim(),
                vehicleType: vehicleType as typeof parkingSlot.$inferInsert.vehicleType,
            })
            .returning();

        return NextResponse.json({
            success: true,
            message: "Parking slot created successfully",
            data: result,
        }, { status: 201 });

    } catch (error) {
        console.error("Create parking slot error:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to create parking slot",
        }, { status: 500 });
    }
}
