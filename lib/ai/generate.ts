import { buildPrompt, type ModelConfig } from "./prompts";

export async function generateLook(params: {
  sketchImageUrl: string;
  modelConfig: ModelConfig;
  strength?: number;
}) {
  const { prompt } = buildPrompt(params.modelConfig);

  // The live Replicate call belongs here once the provider package and API key
  // are enabled. Mocking keeps local development runnable without paid services.
  return {
    resultUrl: "/images/hero-draped.png",
    provider: process.env.REPLICATE_API_TOKEN ? "replicate-ready" : "mock",
    sketchImageUrl: params.sketchImageUrl,
    strength: params.strength ?? 0.72,
    prompt
  };
}
