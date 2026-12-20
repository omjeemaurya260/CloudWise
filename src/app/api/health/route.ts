import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    roll_no: "PENDING_ROLL_NUMBER",
    problem: 2,
    commit: process.env.RAILWAY_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || "LOCAL",
  });
}
