import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const event = await request.json().catch(() => ({ type: "unknown" }));
  return NextResponse.json({ received: true, handled: event.type });
}
