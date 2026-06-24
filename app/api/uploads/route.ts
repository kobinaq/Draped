import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: [] });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ id: `upl_${Date.now()}`, ...body }, { status: 201 });
}
