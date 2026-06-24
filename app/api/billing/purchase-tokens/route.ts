import { NextResponse } from "next/server";
import { z } from "zod";
import { tokenPacks } from "@/lib/stripe/plans";

const tokenSchema = z.object({ pack: z.string() });

export async function POST(request: Request) {
  const { pack } = tokenSchema.parse(await request.json());
  const selected = tokenPacks.find((item) => item.slug === pack);
  if (!selected) return NextResponse.json({ error: "Unknown token pack" }, { status: 400 });
  return NextResponse.json({ url: `/settings/billing?pack=${selected.slug}`, pack: selected });
}
