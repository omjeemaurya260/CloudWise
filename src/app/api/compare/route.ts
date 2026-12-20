import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database";

export async function POST(request: NextRequest) {
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const body = await request.json();
  if (!Array.isArray(body.ids) || body.ids.length !== 2) {
    return NextResponse.json({ error: "Provide exactly two scenario ids" }, { status: 400 });
  }
  const scenarios = await prisma.scenario.findMany({ where: { id: { in: body.ids } } });
  if (scenarios.length !== 2) return NextResponse.json({ error: "One or both scenarios were not found" }, { status: 404 });
  return NextResponse.json({ scenarios });
}
