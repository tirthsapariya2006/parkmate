
import { db } from "@/db";
import {
    customer,
    vehicle,
    parkingSession,
    billSchema,
} from "@/db/schema";
import {
    eq,
    and,
    isNull,
    inArray,
    sql,
} from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        console.log("Received ID from Postman:", id);

        const allCustomers = await db
            .select()
            .from(customer)
            .where(eq(customer.userId, id));

        console.log("Customer records:", allCustomers);

        const result = await db.transaction(async (tx) => {

            // Find customer
            const [existingCustomer] = await tx
                .select()
                .from(customer)
                .where(
                    and(
                        eq(customer.userId, id),
                        isNull(customer.deletedAt)
                    )
                );

            if (!existingCustomer) {
                throw new Error("Customer not found");
            }

            const customerId = existingCustomer.id;

            // Get customer vehicles
            const vehicles = await tx
                .select()
                .from(vehicle)
                .where(eq(vehicle.customerId, customerId));

            const vehicleIds = vehicles.map(v => v.id);

            console.log("Vehicles:", vehicles);
            console.log("Vehicle IDs:", vehicleIds);
            console.log("Vehicle count:", vehicleIds.length);

            let totalParkingTime = 0;
            let totalFees = 0;

            if (vehicleIds.length > 0) {

                // Calculate parking time grouped by vehicle type
                const sessions = await tx
                    .select({
                        vehicleType: vehicle.vehicleType,
                        totalTime: sql<number>`
                            COALESCE(
                                SUM(
                                    EXTRACT(EPOCH FROM (
                                        COALESCE(
                                            ${parkingSession.exitTime},
                                            NOW()
                                        ) - ${parkingSession.entryTime}
                                    )) / 60
                                ), 0
                            )
                        `,
                    })
                    .from(parkingSession)
                    .innerJoin(
                        vehicle,
                        eq(parkingSession.vehicleId, vehicle.id)
                    )
                    .where(
                        and(
                            inArray(parkingSession.vehicleId, vehicleIds),
                            inArray(parkingSession.status, ["Active", "Completed"])
                        )
                    )
                    .groupBy(vehicle.vehicleType);

                console.log("Customer ID:", customerId);
                console.log("Vehicle IDs:", vehicleIds);
                console.log("Sessions returned:", sessions);

                console.log("Total parking time:", totalParkingTime);
                console.log("Total fees:", totalFees);

                // Calculate total time and fees
                for (const session of sessions) {
                    const minutes = Number(session.totalTime);

                    totalParkingTime += minutes;

                    const rate =
                        session.vehicleType === "Car"
                            ? 200
                            : session.vehicleType === "Bike"
                                ? 100
                                : 0;

                    totalFees += (minutes / 60) * rate;
                }
            }

            // Round values
            totalParkingTime = Number(
                totalParkingTime.toFixed(2)
            );

            totalFees = Number(totalFees.toFixed(2));

            const billingTime = new Date();

            await tx
                .update(parkingSession)
                .set({
                    exitTime: billingTime,
                    status: "Completed",
                })
                .where(
                    and(
                        inArray(parkingSession.vehicleId, vehicleIds),
                        eq(parkingSession.status, "Active"),
                        isNull(parkingSession.exitTime)
                    )
                );

            // Insert final bill
            await tx.insert(billSchema).values({
                billNumber: `BILL-${crypto.randomUUID()}`,
                customerId: customerId,
                parkingTime: totalParkingTime.toString(),
                fees: totalFees.toString(),
                date: billingTime.toISOString().split("T")[0],
            });

            // Soft delete customer
            await tx
                .update(customer)
                .set({
                    deletedAt: billingTime,
                    updatedAt: billingTime,
                })
                .where(eq(customer.id, customerId));

            return {
                customerId,
                totalParkingTime,
                totalFees,
            };
        });

        return NextResponse.json({
            success: true,
            message: "Customer deleted successfully",
            data: result,
        });

    } catch (err: unknown) {
        console.error(err);

        return NextResponse.json(
            {
                message: err instanceof Error
                    ? err.message
                    : "Internal server error",
            },
            { status: 500 }
        );
    }
}
