import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { dogId, message, contactInfo } = body;

        if (!dogId || !message || !contactInfo) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // 1. Create the application
        const application = await prisma.application.create({
            data: {
                dogId: parseInt(dogId),
                userId: parseInt((session.user as any).id),
                message,
                contactInfo,
                status: "PENDING",
            },
        });

        // 2. Optionally update dog status (in a real app, maybe only when approved)
        // For now, we leave it as AVAILABLE until the admin approves.

        return NextResponse.json(application, { status: 201 });
    } catch (error: any) {
        console.error("Failed to create application:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
