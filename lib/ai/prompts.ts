export type ModelConfig = {
  gender: string;
  bodySize: string;
  skinTone: string;
  garmentType: string;
  styleMode: string;
  backgroundStyle: string;
  lightingStyle: string;
  fabricHint?: string;
  drapeEmphasis?: string;
  preserveDesign?: boolean;
  customPrompt?: string;
};

export function buildPrompt(config: ModelConfig) {
  const prompt = [
    "fashion editorial photograph",
    `${config.garmentType} on a ${config.bodySize} ${config.gender} model`,
    `${config.skinTone} skin`,
    `${config.styleMode} styling`,
    `${config.lightingStyle} lighting`,
    `${config.backgroundStyle} background`,
    config.fabricHint ? `${config.fabricHint} fabric` : "",
    config.drapeEmphasis ? `${config.drapeEmphasis} garment drape` : "",
    config.preserveDesign ? "preserve the uploaded sketch silhouette and design details" : "",
    config.customPrompt,
    "professional fashion campaign, detailed clothing construction, high resolution"
  ].filter(Boolean).join(", ");

  const negativePrompt = [
    "deformed, blurry, low quality, bad anatomy",
    "text, watermark, logo, signature",
    "extra limbs, missing limbs",
    "nsfw, nudity"
  ].join(", ");

  return { prompt, negativePrompt };
}
