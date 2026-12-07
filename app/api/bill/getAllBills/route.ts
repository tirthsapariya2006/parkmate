import { db } from "@/db";
import { billSchema } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const data = await db.select().from(billSchema);
        return NextResponse.json(data, { status: 200 });
    } catch (err: unknown) {
        console.log(err);
        return NextResponse.json({ message: err }, { status: 400 });
    }
}