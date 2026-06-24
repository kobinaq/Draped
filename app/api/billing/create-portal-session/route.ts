import { NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/utils";

export async function POST() {
  return NextResponse.json({ url: absoluteUrl("/settings/billing?portal=mock") });
}
