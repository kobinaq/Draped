export type ModelPreset = {
  id: string;
  name: string;
  gender: string;
  size: string;
  skinTone: number;
  age: string;
  plan: "Starter" | "Pro" | "Studio";
  tags: string[];
  image: string;
};

export const modelPresets: ModelPreset[] = [
  {
    id: "amara-editorial",
    name: "Amara",
    gender: "Feminine",
    size: "M",
    skinTone: 7,
    age: "25-34",
    plan: "Starter",
    tags: ["runway", "studio", "tailoring"],
    image: "/images/model-amara.svg"
  },
  {
    id: "noor-lookbook",
    name: "Noor",
    gender: "Androgynous",
    size: "L",
    skinTone: 5,
    age: "25-34",
    plan: "Pro",
    tags: ["lookbook", "outerwear", "movement"],
    image: "/images/model-noor.svg"
  },
  {
    id: "eli-commerce",
    name: "Eli",
    gender: "Masculine",
    size: "XL",
    skinTone: 3,
    age: "35-44",
    plan: "Pro",
    tags: ["e-commerce", "denim", "neutral"],
    image: "/images/model-eli.svg"
  },
  {
    id: "sana-studio",
    name: "Sana",
    gender: "Feminine",
    size: "3XL",
    skinTone: 8,
    age: "35-44",
    plan: "Studio",
    tags: ["client-ready", "drape", "soft light"],
    image: "/images/model-sana.svg"
  }
];

export const mockGenerations = [
  {
    id: "gen_001",
    title: "Crimson bias gown",
    status: "COMPLETED",
    style: "Editorial",
    model: "Amara",
    resultUrl: "/images/hero-draped.png",
    createdAt: "Today"
  },
  {
    id: "gen_002",
    title: "Modular trench concept",
    status: "PROCESSING",
    style: "Runway",
    model: "Noor",
    resultUrl: "/images/model-noor.svg",
    createdAt: "Yesterday"
  },
  {
    id: "gen_003",
    title: "Structured knit set",
    status: "COMPLETED",
    style: "E-Commerce",
    model: "Eli",
    resultUrl: "/images/model-eli.svg",
    createdAt: "Jun 22"
  }
];
