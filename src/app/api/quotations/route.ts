import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const quotations = await prisma.quotation.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(quotations);
  } catch {
    return NextResponse.json({ error: "Failed to fetch quotations" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const quotation = await prisma.quotation.create({ data });
    return NextResponse.json(quotation, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create quotation" }, { status: 500 });
  }
}
