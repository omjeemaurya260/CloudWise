import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database";
import { workloadSchema } from "@/lib/validation";

export async function GET() {
  if (!prisma) {
    return NextResponse.json([]);
  }
  const scenarios = await prisma.scenario.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(scenarios);
}

export async function POST(request: NextRequest) {
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  }
  const body = await request.json();
  const parsed = workloadSchema.safeParse(body.data);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid workload", details: parsed.error.flatten() }, { status: 400 });
  }
  const scenario = await prisma.scenario.create({
    data: {
      applicationName: parsed.data.applicationName,
      data: parsed.data,
      result: body.result ?? {},
    },
  });
  return NextResponse.json(scenario, { status: 201 });
}
