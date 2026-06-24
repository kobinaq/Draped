import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import type { plans } from "@/lib/stripe/plans";

type Plan = (typeof plans)[number];

export function PricingCard({ plan, annual = false }: { plan: Plan; annual?: boolean }) {
  const price = annual ? plan.annualMonthlyEquivalent : plan.monthly;

  return (
    <Card className={plan.highlighted ? "border-crimson shadow-editorial" : ""}>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl font-semibold">{plan.name}</h3>
            <p className="mt-1 text-sm text-ink/60">{plan.tokens} tokens/month</p>
          </div>
          {plan.highlighted ? <span className="rounded-full bg-crimson px-3 py-1 text-xs font-medium text-white">Most used</span> : null}
        </div>
        <p className="mt-6 text-4xl font-semibold">
          {formatCurrency(price)}
          <span className="text-base font-normal text-ink/55">/mo</span>
        </p>
        <p className="mt-2 text-sm text-ink/60">{plan.resolution}</p>
        <Button className="mt-6 w-full">{plan.cta}</Button>
        <ul className="mt-6 grid gap-3 text-sm">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2 text-ink/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
