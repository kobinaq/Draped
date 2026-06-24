import Link from "next/link";
import { AuthCard } from "@/components/shared/auth-card";

export default function SignUpPage() {
  return (
    <AuthCard title="Start generating" subtitle="Create your studio account, then try 5 looks for $7.">
      <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Name" />
      <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Email" />
      <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Brand or studio" />
      <button className="h-11 rounded-md bg-crimson text-white">Try 5 looks for $7</button>
      <Link href="/settings/billing" className="text-center text-sm text-crimson">See all plans</Link>
    </AuthCard>
  );
}
