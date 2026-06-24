import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, name: "Atelier SS27", items: [] });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, ...(await request.json()) });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({ id: params.id, deleted: true });
}
