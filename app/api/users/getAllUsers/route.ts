import { db } from "@/db";
import { users } from "@/db/schema";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const allUsers = await db.select().from(users);

        return NextResponse.json(allUsers, { status: 200 })
    } catch (err: unknown) {
        console.log(err);

        return NextResponse.json({ message: err }, { status: 500 });
    }
}