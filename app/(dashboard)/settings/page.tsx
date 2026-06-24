import { Card } from "@/components/ui/card";

const tabs = ["Profile", "Subscription", "Tokens", "Brand Presets", "Team", "Privacy & Data", "API Keys"];

export default function SettingsPage() {
  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-crimson">Workspace</p>
        <h1 className="font-display text-5xl font-semibold">Settings</h1>
      </div>
      <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
        <Card className="p-3">
          {tabs.map((tab) => <button key={tab} className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-bone">{tab}</button>)}
        </Card>
        <Card className="p-6">
          <h2 className="font-display text-3xl font-semibold">Profile</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {["Name", "Brand name", "Website", "Avatar URL"].map((label) => (
              <label key={label} className="grid gap-2 text-sm">
                <span>{label}</span>
                <input className="h-11 rounded-md border border-ink/10 px-3" placeholder={label} />
              </label>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
