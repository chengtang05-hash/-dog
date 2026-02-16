import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status");

        const where = status ? { status } : {};

        const dogs = await prisma.dog.findMany({
            where,
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(dogs);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch dogs" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);

        // Check for ADMIN role
        if (!session || (session.user as any).role !== "ADMIN") {
            return NextResponse.json({ error: "Unauthorized - Admin access required" }, { status: 401 });
        }

        const body = await request.json();
        const { name, age, breed, description, imageUrl } = body;

        if (!name || !age || !breed || !description || !imageUrl) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const dog = await prisma.dog.create({
            data: {
                name,
                age,
                breed,
                description,
                imageUrl,
                gender: body.gender || "Unknown",
                size: body.size || "Medium",
                status: "AVAILABLE",
            },
        });

        return NextResponse.json(dog, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to create dog" }, { status: 500 });
    }
}
