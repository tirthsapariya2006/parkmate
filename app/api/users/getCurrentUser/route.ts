import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser } from "@/lib/token/auth";

export async function GET() {
  try {
    const user = await getCurrentUser();

    console.log(user);  // getting null (solve problem.)

    if (!user) {
      const response = NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );

      response.cookies.delete("auth_token");

      return response;
    }

    const currentUser = await db.query.users.findFirst({
      where: eq(users.email, user.email),
      columns: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    if (!currentUser) {
      const response = NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 401 }
      );

      response.cookies.delete("auth_token");

      return response;
    }

    return NextResponse.json({
      success: true,
      data: currentUser,
    });

  } catch (error) {
    console.error("Current user error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
