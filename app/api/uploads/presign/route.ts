import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { filename, mimeType } = await request.json();
  return NextResponse.json({
    uploadUrl: "/api/uploads",
    s3Key: `uploads/mock/${Date.now()}-${filename}`,
    publicUrl: `/uploads/${filename}`,
    mimeType
  });
}
