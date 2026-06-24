import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/models", label: "Models" },
  { href: "/settings/billing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" }
];

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 text-white sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-semibold">
          <Sparkles className="h-5 w-5 text-brass" />
          Draped
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/75 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/sign-in" className="hidden text-sm text-white/75 hover:text-white sm:block">
            Sign in
          </Link>
          <Link href="/sign-up">
            <Button variant="dark" size="sm">Try it for $7</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
