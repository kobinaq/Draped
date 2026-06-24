import Link from "next/link";
import { BarChart3, CreditCard, ImageIcon, LayoutGrid, Settings, Shirt, Sparkles } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/generate", label: "Generate", icon: Sparkles },
  { href: "/collections", label: "Collections", icon: LayoutGrid },
  { href: "/models", label: "Models", icon: Shirt },
  { href: "/settings/billing", label: "Billing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-silk">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-ink/10 bg-ink text-white lg:block">
        <Link href="/" className="flex h-16 items-center gap-2 px-6 font-display text-2xl font-semibold">
          <ImageIcon className="h-5 w-5 text-brass" />
          Draped
        </Link>
        <nav className="mt-6 grid gap-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-white/72 hover:bg-white/10 hover:text-white">
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
