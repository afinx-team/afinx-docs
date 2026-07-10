import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-fd-muted-foreground">
        Afinx Developer Platform
      </p>
      <h1 className="mb-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        The financial data layer for Africa
      </h1>
      <p className="mb-8 max-w-xl text-fd-muted-foreground">
        One API for bank accounts, mobile money, statements, and identity
        verification. Connect accounts with Bridge, verify users with KYC, and
        pull normalized transactions — all from a single Bearer token.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/docs/quickstart"
          className="rounded-lg bg-fd-primary px-5 py-2.5 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
        >
          Quickstart
        </Link>
        <Link
          href="/docs"
          className="rounded-lg border border-fd-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-fd-accent"
        >
          Browse the docs
        </Link>
      </div>
    </main>
  );
}
