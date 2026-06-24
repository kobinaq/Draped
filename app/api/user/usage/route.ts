import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [
      { date: "2026-06-24", tokensUsed: 3 },
      { date: "2026-06-23", tokensUsed: 8 },
      { date: "2026-06-22", tokensUsed: 2 }
    ]
  });
}
