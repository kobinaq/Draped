import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-silk p-6">
      <div className="mx-auto grid max-w-7xl gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-crimson">Internal</p>
          <h1 className="font-display text-5xl font-semibold">Admin</h1>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          {["MRR $3.8k", "Churn 2.1%", "Queue depth 4", "Failed jobs 1"].map((metric) => <Card key={metric} className="p-5 text-2xl font-semibold">{metric}</Card>)}
        </div>
        <Card className="p-5">
          <h2 className="font-display text-3xl font-semibold">Manual token grant</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_180px_140px]">
            <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="user@example.com" />
            <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Tokens" />
            <button className="rounded-md bg-crimson text-white">Grant</button>
          </div>
        </Card>
      </div>
    </main>
  );
}
