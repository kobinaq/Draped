import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({
    id: params.id,
    status: "COMPLETED",
    resultUrl: "/images/hero-draped.png",
    thumbnailUrl: "/images/hero-draped.png",
    tokensUsed: 1
  });
}
