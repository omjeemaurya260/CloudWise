import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/database";
import { workloadSchema } from "@/lib/validation";

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { id } = await context.params;
  const scenario = await prisma.scenario.findUnique({ where: { id } });
  if (!scenario) return NextResponse.json({ error: "Scenario not found" }, { status: 404 });
  return NextResponse.json(scenario);
}

export async function PUT(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { id } = await context.params;
  const body = await request.json();
  const parsed = workloadSchema.safeParse(body.data);
  if (!parsed.success) return NextResponse.json({ error: "Invalid workload", details: parsed.error.flatten() }, { status: 400 });
  const scenario = await prisma.scenario.update({
    where: { id },
    data: { applicationName: parsed.data.applicationName, data: parsed.data, result: body.result ?? {} },
  });
  return NextResponse.json(scenario);
}

export async function DELETE(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!prisma) return NextResponse.json({ error: "DATABASE_URL is not configured" }, { status: 503 });
  const { id } = await context.params;
  await prisma.scenario.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
