import { NextRequest, NextResponse } from "next/server";
import { workloadSchema } from "@/lib/validation";
import { recommendWorkload } from "@/lib/recommendationEngine";
import { calculateCostOptions } from "@/lib/costCalculator";
import { simulateScaling } from "@/lib/scalingSimulator";
import { WorkloadInput } from "@/types/workload";

export async function POST(request: NextRequest) {
  const parsed = workloadSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid workload", details: parsed.error.flatten() }, { status: 400 });
  }

  const input = parsed.data as WorkloadInput;
  const recommendation = recommendWorkload(input);
  const costOptions = calculateCostOptions(input);
  const scaling = simulateScaling(input.traffic);
  const cheapest = [...costOptions]
    .filter((option) => option.feasible)
    .sort((a, b) => a.breakdown.total - b.breakdown.total)[0];

  return NextResponse.json({
    workload: input,
    recommendation,
    costs: costOptions,
    cheapest,
    scaling,
  });
}
