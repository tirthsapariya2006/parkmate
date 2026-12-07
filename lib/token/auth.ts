import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = process.env.JWT_SECRET;

if (!secret) {
    throw new Error("JWT_SECRET is not configured");
}

const JWT_SECRET = new TextEncoder().encode(secret);

export interface JwtPayload {
    email: string;
    role: "Admin" | "Staff" | "Customer";
    customerId?: string;
}

export function generateToken(payload: JwtPayload) {
    return new SignJWT({
        role: payload.role,
        customerId: payload.customerId,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(payload.email) 
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(JWT_SECRET);
}

export async function getCurrentUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) return null;

    return verifyToken(token);
}

export async function verifyToken(token: string) {
    try {
        const { payload } = await jwtVerify(token, JWT_SECRET);

        if (
            typeof payload.sub !== "string" ||
            !["Admin", "Staff", "Customer"].includes(payload.role as string)
        ) {
            return null;
        }

        return {
            email: payload.sub,
            role: payload.role as JwtPayload["role"],
            customerId: typeof payload.customerId === "string"
                ? payload.customerId
                : undefined,
        };
    } catch (error) {
        console.error("Token verification failed:", error);
        return null;
    }
}
