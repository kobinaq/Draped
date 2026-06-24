export type PlanSlug = "STARTER" | "PRO" | "STUDIO";
export type BillingInterval = "monthly" | "annual";

export const plans = [
  {
    slug: "STARTER" as const,
    name: "Starter",
    monthly: 700,
    annualMonthlyEquivalent: 500,
    tokens: 20,
    collections: "5 saved collections",
    resolution: "HD 1024x1024",
    cta: "Start with Starter",
    features: [
      "20 tokens per month",
      "5 body/model presets",
      "Commercial license",
      "Standard queue",
      "Email support"
    ]
  },
  {
    slug: "PRO" as const,
    name: "Pro",
    monthly: 2900,
    annualMonthlyEquivalent: 2300,
    tokens: 100,
    collections: "Unlimited collections",
    resolution: "Ultra-HD 2048x2048",
    cta: "Choose Pro",
    highlighted: true,
    features: [
      "100 tokens per month",
      "20+ diverse model presets",
      "Background customization",
      "Sketch vs render comparison",
      "PNG, JPEG, PDF lookbook exports",
      "Priority queue and email support"
    ]
  },
  {
    slug: "STUDIO" as const,
    name: "Studio",
    monthly: 7900,
    annualMonthlyEquivalent: 6200,
    tokens: 350,
    collections: "Unlimited collections",
    resolution: "Ultra-HD + API access",
    cta: "Build a studio workflow",
    features: [
      "350 tokens per month",
      "Team seats up to 5 users",
      "Brand preset saving",
      "Client presentation mode",
      "White-label exports",
      "No-training data addendum"
    ]
  }
];

export const tokenPacks = [
  { slug: "TRIAL", label: "Trial", tokens: 5, cents: 700, audience: "unsubscribed" },
  { slug: "SMALL", label: "Small", tokens: 20, cents: 1800, audience: "subscriber" },
  { slug: "MEDIUM", label: "Medium", tokens: 60, cents: 4400, audience: "subscriber" },
  { slug: "LARGE", label: "Large", tokens: 150, cents: 8900, audience: "subscriber" },
  { slug: "JUMBO", label: "Jumbo", tokens: 400, cents: 19900, audience: "subscriber" }
] as const;

export function priceEnvForPlan(plan: PlanSlug, interval: BillingInterval) {
  return `STRIPE_PRICE_${plan}_${interval === "monthly" ? "MONTHLY" : "ANNUAL"}`;
}
