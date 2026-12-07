import { db } from "@/db";
import { billSchema } from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { parkingTime, fees, date } = await req.json();

        const user = await getCurrentUser();

        console.log(user)

        if (!user || user.role !== "Customer" || !user.customerId) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized",
            }, { status: 401 });
        }

        const data = await db.insert(billSchema).values({ customerId: user.customerId, parkingTime, fees, date });

        return NextResponse.json({ success: true, message: "bill generated", data: data }, { status: 200 });
    } catch (err: unknown) {
        console.log(err);
        return NextResponse.json({ message: err }, { status: 500 });
    }
}