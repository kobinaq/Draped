import { NextResponse } from "next/server";
import { z } from "zod";
import { buildPrompt } from "@/lib/ai/prompts";

const generateSchema = z.object({
  uploadId: z.string().min(1),
  sketchImageUrl: z.string().url().optional(),
  modelConfig: z.object({
    gender: z.string(),
    bodySize: z.string(),
    skinTone: z.string(),
    garmentType: z.string(),
    styleMode: z.string(),
    backgroundStyle: z.string(),
    lightingStyle: z.string(),
    fabricHint: z.string().optional(),
    drapeEmphasis: z.string().optional(),
    preserveDesign: z.boolean().optional(),
    customPrompt: z.string().optional()
  })
});

export async function POST(request: Request) {
  const body = generateSchema.parse(await request.json());
  const { prompt, negativePrompt } = buildPrompt(body.modelConfig);

  return NextResponse.json({
    generationId: `gen_${Date.now()}`,
    status: "PENDING",
    tokensUsed: 1,
    prompt,
    negativePrompt,
    queue: process.env.REDIS_URL ? "bullmq" : "mock"
  });
}
