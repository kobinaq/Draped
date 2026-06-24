import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LockKeyhole, ShieldCheck, Sparkles, Upload } from "lucide-react";
import { PricingCard } from "@/components/billing/pricing-card";
import { SiteHeader } from "@/components/shared/site-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { plans } from "@/lib/stripe/plans";
import { modelPresets } from "@/lib/models";

export default function LandingPage() {
  return (
    <main className="bg-silk text-ink">
      <SiteHeader />
      <section className="relative min-h-[92vh] overflow-hidden bg-ink pt-16 text-white">
        <Image src="/images/hero-draped.png" alt="Fashion sketch transformed into editorial model render" fill priority className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/78 to-ink/20" />
        <div className="relative mx-auto flex min-h-[calc(92vh-4rem)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge className="border-white/20 bg-white/10 text-white">AI visualization for fashion teams</Badge>
            <h1 className="mt-6 font-display text-6xl font-semibold leading-[0.95] sm:text-7xl lg:text-8xl">Draped</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">
              Turn sketches into model-ready fashion imagery for collection reviews, client presentations, and campaign planning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up"><Button size="lg">Try it for $7 <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link href="/generate"><Button variant="dark" size="lg">Open generator</Button></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Upload", "Drop a sketch, illustration, SVG, or PDF concept into the workspace.", Upload],
            ["Configure", "Choose model presets, garment context, lighting, and background style.", Sparkles],
            ["Render", "Generate editorial outputs and compare them against the original sketch.", ArrowRight]
          ].map(([title, text, Icon]) => (
            <div key={title as string} className="rounded-lg border border-ink/10 bg-white p-6">
              <Icon className="h-6 w-6 text-crimson" />
              <h2 className="mt-5 font-display text-3xl font-semibold">{title as string}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/62">{text as string}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brass">Model library</p>
              <h2 className="mt-3 font-display text-5xl font-semibold">Diverse fit context from the start.</h2>
            </div>
            <Link href="/models" className="text-sm text-white/70 hover:text-white">Browse all models</Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {modelPresets.map((model) => (
              <div key={model.id} className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
                <div className="relative aspect-[4/5]">
                  <Image src={model.image} alt={model.name} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <p className="font-medium">{model.name}</p>
                  <p className="mt-1 text-sm text-white/55">{model.gender} · {model.size} · {model.plan}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.24em] text-crimson">Pricing</p>
          <h2 className="mt-3 font-display text-5xl font-semibold">No free tier. Real trial value.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-ink/62">Start with 5 trial tokens for $7, then upgrade into monthly creative throughput when Draped becomes part of the studio flow.</p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => <PricingCard key={plan.slug} plan={plan} />)}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-bone py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            [ShieldCheck, "Commercial license included"],
            [LockKeyhole, "No-training data policy"],
            [Sparkles, "Designer-focused workflows"]
          ].map(([Icon, text]) => (
            <div key={text as string} className="flex items-center gap-3">
              <Icon className="h-6 w-6 text-crimson" />
              <p className="font-medium">{text as string}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-ink px-4 py-10 text-sm text-white/60 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row">
          <p>Draped © 2026</p>
          <div className="flex gap-5">
            <Link href="/settings">Privacy</Link>
            <Link href="/settings/billing">Billing</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
