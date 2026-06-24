import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    id: "user_mock",
    email: "designer@draped.ai",
    name: "Studio Designer",
    subscription: { plan: "PRO", status: "ACTIVE", currentPeriodEnd: "2026-07-24" },
    tokenBalance: { included: 100, purchased: 12, used: 37 }
  });
}

export async function PATCH(request: Request) {
  return NextResponse.json({ id: "user_mock", ...(await request.json()) });
}

export async function DELETE() {
  return NextResponse.json({ deleted: true });
}
