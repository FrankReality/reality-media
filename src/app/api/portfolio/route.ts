import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    const where: Record<string, unknown> = { isActive: true };
    if (category) where.category = category;
    if (featured === "true") where.isFeatured = true;

    const items = await prisma.portfolioItem.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      include: { service: true },
    });
    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: "Failed to fetch portfolio" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const item = await prisma.portfolioItem.create({ data });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create portfolio item" }, { status: 500 });
  }
}
