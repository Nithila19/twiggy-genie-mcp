import { NextResponse } from "next/server";

export async function POST() {
  const token = process.env.EVAL_BEARER_TOKEN || "eval-session-token";
  return NextResponse.json({ token }, { status: 200 });
}
