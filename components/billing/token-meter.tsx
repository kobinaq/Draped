import { Badge } from "@/components/ui/badge";

export function TokenMeter({
  included = 100,
  purchased = 12,
  used = 37
}: {
  included?: number;
  purchased?: number;
  used?: number;
}) {
  const remaining = Math.max(included - used + purchased, 0);
  const percent = Math.min((used / Math.max(included, 1)) * 100, 100);

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-ink/60">Token balance</p>
          <p className="mt-1 text-3xl font-semibold">{remaining}</p>
        </div>
        <Badge className="bg-sage/15 text-ink">Pro plan</Badge>
      </div>
      <div className="mt-5 h-3 rounded-full bg-ink/10">
        <div className="h-full rounded-full bg-crimson" style={{ width: `${percent}%` }} />
      </div>
      <div className="mt-3 flex justify-between text-xs text-ink/55">
        <span>{used} used this period</span>
        <span>{included} included + {purchased} purchased</span>
      </div>
    </div>
  );
}
