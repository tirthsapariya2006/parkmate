import { db } from "@/db";
import { billSchema } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { customerId, parkingTime, fees, date } = await req.json();

        const data = await db.insert(billSchema).values({ customerId, parkingTime, fees, date });

        return NextResponse.json({ success: true, message: "bill generated", data: data }, { status: 200 });
    } catch (err: unknown) {
        console.log(err);
        return NextResponse.json({ message: err }, { status: 500 });
    }
}