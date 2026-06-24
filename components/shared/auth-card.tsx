import Link from "next/link";

export function AuthCard({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-4 text-ink">
      <div className="w-full max-w-md rounded-lg bg-silk p-6 shadow-editorial">
        <Link href="/" className="font-display text-3xl font-semibold">Draped</Link>
        <h1 className="mt-8 font-display text-4xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-ink/60">{subtitle}</p>
        <div className="mt-6 grid gap-3">{children}</div>
      </div>
    </main>
  );
}
