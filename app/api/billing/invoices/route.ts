import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [
      { id: "in_001", description: "Trial token pack", amountPaid: 700, date: "2026-06-24" },
      { id: "in_002", description: "Pro subscription", amountPaid: 2900, date: "2026-06-24" }
    ]
  });
}
