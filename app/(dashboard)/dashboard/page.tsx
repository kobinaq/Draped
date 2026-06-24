import Image from "next/image";
import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { TokenMeter } from "@/components/billing/token-meter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mockGenerations } from "@/lib/models";

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-crimson">Studio workspace</p>
          <h1 className="font-display text-5xl font-semibold">Dashboard</h1>
        </div>
        <Link href="/generate"><Button><Plus className="h-4 w-4" /> New Generation</Button></Link>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <TokenMeter />
        <Card className="p-5">
          <p className="text-sm text-ink/60">Subscription</p>
          <p className="mt-2 text-2xl font-semibold">Pro renews July 24, 2026</p>
          <p className="mt-2 text-sm text-ink/60">You are on a trial-assisted workflow. Subscribe to keep monthly tokens unlocked.</p>
        </Card>
      </div>
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-3xl font-semibold">Recent generations</h2>
          <Link href="/collections" className="text-sm text-crimson">View collections</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {mockGenerations.map((generation) => (
            <Link key={generation.id} href={`/generate/${generation.id}`} className="overflow-hidden rounded-lg border border-ink/10 bg-white">
              <div className="relative aspect-[4/3] bg-bone">
                <Image src={generation.resultUrl} alt={generation.title} fill className="object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-medium">{generation.title}</h3>
                  <Sparkles className="h-4 w-4 text-crimson" />
                </div>
                <p className="mt-1 text-sm text-ink/55">{generation.style} · {generation.model} · {generation.status}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
