import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { users, customer } from "@/db/schema";
import { comparePassword } from "@/lib/token/password";
import { generateToken } from "@/lib/token/auth";
import { loginSchema } from "@/lib/validators/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, normalizedEmail),
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 }
      );
    }

    const isPasswordValid = await comparePassword(
      password,
      existingUser.password
    );

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 }
      );
    }

    let customerId: string | undefined;

    if (existingUser.role !== "Admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Access denied. Only Admin can log in.",
        },
        { status: 403 }
      );
    }

    if (existingUser.role === "Admin") {
      const existingCustomer = await db.query.customer.findFirst({
        where: eq(customer.userId, existingUser.id),
      });

      console.log("Existing User ID:", existingUser.id);
      console.log("Existing Customer:", existingCustomer);

      if (!existingCustomer) {
        return NextResponse.json({
          success: false,
          message: "Customer profile not found",
        }, { status: 404 });
      }

      customerId = existingCustomer.id;
    }


    const token = await generateToken({
      email: existingUser.email,
      role: existingUser.role,
      customerId,
    });

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      data: {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
        role: existingUser.role,
      },
    });

    response.cookies.set({
      name: "auth_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;

  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}
