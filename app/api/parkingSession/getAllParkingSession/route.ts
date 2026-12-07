
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import {
    parkingSession,
    vehicle,
    customer,
    users,
    parkingSlot,
} from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";

export async function GET() {
    try {
        const user = await getCurrentUser();

        if (!user || !["Customer", "Staff", "Admin"].includes(user.role)) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const sessions = await db
            .select({
                id: parkingSession.id,
                entryTime: parkingSession.entryTime,
                exitTime: parkingSession.exitTime,
                status: parkingSession.status,

                vehicle: {
                    id: vehicle.id,
                    vehicleNumber: vehicle.vehicleNumber,
                    vehicleType: vehicle.vehicleType,
                },

                customer: {
                    id: customer.id,
                    name: users.name,
                    email: users.email,
                    phone: users.phone,
                },

                slot: {
                    id: parkingSlot.id,
                    name: parkingSlot.name,
                    vehicleType: parkingSlot.vehicleType,
                    status: parkingSlot.status,
                },
            })
            .from(parkingSession)
            .innerJoin(
                vehicle,
                eq(parkingSession.vehicleId, vehicle.id)
            )
            .innerJoin(
                customer,
                eq(vehicle.customerId, customer.id)
            )
            .innerJoin(
                users,
                eq(customer.userId, users.id)
            )
            .innerJoin(
                parkingSlot,
                eq(parkingSession.slotId, parkingSlot.id)
            )
            .orderBy(parkingSession.createdAt);

        return NextResponse.json({
            success: true,
            message: "Parking sessions fetched successfully",
            data: sessions,
        }, { status: 200 });

    } catch (error) {
        console.error("Get parking sessions error:", error);

        return NextResponse.json({
            success: false,
            message: "Internal server error",
        }, { status: 500 });
    }
}
