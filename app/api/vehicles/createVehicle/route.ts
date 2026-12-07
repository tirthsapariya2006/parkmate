
import { db } from "@/db";
import { vehicle } from "@/db/schema";
import { vehicleValidation } from "@/lib/validators/vehicle";
import { getCurrentUser } from "@/lib/token/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const user = await getCurrentUser();
 
        console.log(user)

        if (!user || user.role !== "Customer" || !user.customerId) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const { vehicleType, vNumber } = await req.json();

        const parse = vehicleValidation.safeParse({
            vehicleNumber: vNumber,
        });

        if (!parse.success) {
            return NextResponse.json({
                success: false,
                errors: parse.error.flatten(),
            }, { status: 400 });
        }

        const [result] = await db.insert(vehicle).values({
            customerId: user.customerId,
            vehicleType,
            vehicleNumber: parse.data.vehicleNumber,
        }).returning();

        return NextResponse.json({
            success: true,
            message: "Vehicle added successfully",
            data: result,
        }, { status: 201 });
 
    } catch (error: unknown) {
        console.error("Create vehicle error:", error);

        return NextResponse.json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Internal server error",
        }, { status: 500 });
    }
}
