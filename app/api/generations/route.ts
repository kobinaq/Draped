import { NextResponse } from "next/server";
import { mockGenerations } from "@/lib/models";

export async function GET() {
  return NextResponse.json({ data: mockGenerations, nextCursor: null });
}
