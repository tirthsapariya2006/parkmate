
import { db } from "@/db";
import { parkingSession, vehicle, parkingSlot } from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";
import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { createParkingSessionSchema } from "@/lib/validators/parkingSlot";

export async function POST(req: NextRequest) {
    try {
        const user = await getCurrentUser();

        if (!user || user.role !== "Admin") {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const body = await req.json();

        const parsed = createParkingSessionSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json({
                success: false,
                errors: parsed.error.flatten(),
            }, { status: 400 });
        }

        const { vehicleId, slotId } = parsed.data;

        const [existingVehicle] = await db
            .select()
            .from(vehicle)
            .where(eq(vehicle.id, vehicleId))
            .limit(1);

        if (!existingVehicle) {
            return NextResponse.json({
                success: false,
                message: "Vehicle not found",
            }, { status: 404 });
        }

        const [existingSlot] = await db
            .select()
            .from(parkingSlot)
            .where(eq(parkingSlot.id, slotId))
            .limit(1);

        if (!existingSlot) {
            return NextResponse.json({
                success: false,
                message: "Parking slot not found",
            }, { status: 404 });
        }

        if(existingVehicle.vehicleType !== existingSlot.vehicleType){
            return NextResponse.json({
                success: false,
                message: `This is not ${existingVehicle.vehicleType} parking.`,
            }, { status: 404 });
        }

        const [activeSession] = await db
            .select()
            .from(parkingSession)
            .where(
                and(
                    eq(parkingSession.vehicleId, vehicleId),
                    eq(parkingSession.status, "Active")
                )
            )
            .limit(1);

        if (activeSession) {
            return NextResponse.json({
                success: false,
                message: "Vehicle already has an active parking session",
            }, { status: 409 });
        }

        const [result] = await db
            .insert(parkingSession)
            .values({
                vehicleId,
                slotId,
                status: "Active",
            })
            .returning();

        return NextResponse.json({
            success: true,
            message: "Parking session created successfully",
            data: result,
        }, { status: 201 });

    } catch (error) {
        console.error("Create parking session error:", error);

        return NextResponse.json({
            success: false,
            message: "Internal server error",
        }, { status: 500 });
    }
}
