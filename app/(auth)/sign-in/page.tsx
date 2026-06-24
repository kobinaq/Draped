import Link from "next/link";
import { AuthCard } from "@/components/shared/auth-card";

export default function SignInPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to continue rendering looks.">
      <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Email" />
      <input className="h-11 rounded-md border border-ink/10 px-3" placeholder="Password" type="password" />
      <button className="h-11 rounded-md bg-crimson text-white">Sign in</button>
      <Link href="/sign-up" className="text-center text-sm text-crimson">Create an account</Link>
    </AuthCard>
  );
}
