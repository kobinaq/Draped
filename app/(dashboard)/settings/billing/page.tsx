import { PricingCard } from "@/components/billing/pricing-card";
import { TokenMeter } from "@/components/billing/token-meter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { plans, tokenPacks } from "@/lib/stripe/plans";
import { formatCurrency } from "@/lib/utils";

export default function BillingPage() {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-crimson">Billing</p>
        <h1 className="font-display text-5xl font-semibold">Plan and tokens</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <TokenMeter />
        <Card className="p-5">
          <h2 className="font-display text-3xl font-semibold">Token packs</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {tokenPacks.map((pack) => (
              <button key={pack.slug} className="rounded-md border border-ink/10 p-4 text-left hover:border-crimson">
                <p className="font-medium">{pack.label}</p>
                <p className="mt-1 text-sm text-ink/55">{pack.tokens} tokens · {formatCurrency(pack.cents)}</p>
              </button>
            ))}
          </div>
        </Card>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => <PricingCard key={plan.slug} plan={plan} />)}
      </div>
      <Card className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl font-semibold">Billing history</h2>
          <Button variant="secondary">Open portal</Button>
        </div>
        <div className="mt-4 overflow-hidden rounded-md border border-ink/10">
          {["Trial token pack · $7 · Jun 24, 2026", "Pro subscription · $29 · Jun 24, 2026"].map((row) => (
            <div key={row} className="border-b border-ink/10 px-4 py-3 text-sm last:border-b-0">{row}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}
