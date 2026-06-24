import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    data: [
      { id: "atelier-ss27", name: "Atelier SS27", lookCount: 18, isPublic: false },
      { id: "outerwear", name: "Modular Outerwear", lookCount: 9, isPublic: true }
    ]
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ id: `col_${Date.now()}`, ...body }, { status: 201 });
}
