import { db } from "@/db";
import { vehicle } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const data = await db.select().from(vehicle);
        return NextResponse.json(data, { status: 200 });
    } catch (err: unknown) {
        console.log("Failed to get all Vehicles.");
        return NextResponse.json({ message: err }, { status: 500 });
    }
}