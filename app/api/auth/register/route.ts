import { NextRequest, NextResponse } from "next/server";
import { eq, or } from "drizzle-orm";

import { db } from "@/db";
import { users, customer } from "@/db/schema";
import { hashPassword } from "@/lib/token/password";
import { registerSchema } from "@/lib/validators/auth";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();

        const parsed = registerSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                {
                    success: false,
                    errors: parsed.error.flatten(),
                },
                { status: 400 }
            );
        }

        const { name, email, phone, password } = parsed.data;

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await db.query.users.findFirst({
            where: or(
                eq(users.email, normalizedEmail),
                eq(users.phone, phone)
            ),
        });

        if (existingUser) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        existingUser.email === normalizedEmail
                            ? "Email already registered"
                            : "Phone number already registered",
                },
                { status: 409 }
            );
        }

        const hashedPassword = await hashPassword(password);

        const result = await db.transaction(async (tx) => {
            const [newUser] = await tx
                .insert(users)
                .values({
                    name,
                    email: normalizedEmail,
                    phone,
                    password: hashedPassword,
                    role: "Customer",
                })
                .returning({
                    id: users.id,
                    name: users.name,
                    email: users.email,
                    phone: users.phone, 
                    role: users.role,
                });

            await tx.insert(customer).values({
                userId: newUser.id,
            });

            return newUser;
        });

        return NextResponse.json(
            {
                success: true,
                message: "Registration successful",
                data: result,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Registration error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Something went wrong",
            },
            { status: 500 }
        );
    }
}
