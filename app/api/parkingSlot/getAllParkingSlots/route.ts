import { db } from "@/db";
import { parkingSlot } from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const user = await getCurrentUser();

        if (!user || !["Customer", "Staff", "Admin"].includes(user.role)) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const slots = await db
            .select()
            .from(parkingSlot)
            .orderBy(parkingSlot.createdAt);

        return NextResponse.json({
            success: true,
            message: "Parking slots fetched successfully",
            data: slots,
        }, { status: 200 });

    } catch (error) {
        console.error("Get parking slots error:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to fetch parking slots",
        }, { status: 500 });
    }
}
