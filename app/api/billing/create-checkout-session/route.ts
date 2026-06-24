import { NextResponse } from "next/server";
import { z } from "zod";
import { absoluteUrl } from "@/lib/utils";

const checkoutSchema = z.object({
  priceId: z.string().min(1),
  mode: z.enum(["subscription", "payment"]).default("subscription")
});

export async function POST(request: Request) {
  const body = checkoutSchema.parse(await request.json());
  return NextResponse.json({
    mode: body.mode,
    priceId: body.priceId,
    url: absoluteUrl("/settings/billing?checkout=mock")
  });
}
