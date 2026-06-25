function formatAmount(raw?: string) {
  const n = Number(raw);
  if (!n || Number.isNaN(n)) return null;
  return n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ amount?: string; mock?: string }>;
}) {
  const { amount, mock } = await searchParams;
  const formatted = formatAmount(amount);

  return (
    <main className="min-h-screen bg-paper flex items-center justify-center px-5">
      <div className="w-full max-w-md bg-card rounded-2xl border border-blush p-9 shadow-[0_1px_3px_rgba(28,25,23,0.04)] text-center animate-rise">
        <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-sage/12 flex items-center justify-center">
          <svg
            className="h-11 w-11 text-sage"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path className="check-path" d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="font-display text-3xl font-semibold text-ink">
          Payment received
        </h1>

        {formatted && (
          <p className="mt-4 font-display text-5xl font-semibold text-ink">
            ${formatted}
          </p>
        )}

        <p className="mt-4 text-muted">Matt will send your photos shortly.</p>

        {mock === '1' && (
          <p className="mt-7 text-xs text-muted/70">
            Demo mode — no real charge.
          </p>
        )}
      </div>
    </main>
  );
}
