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
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 p-8 shadow-sm text-center">
        <div className="mx-auto mb-5 h-20 w-20 rounded-full bg-emerald-100 flex items-center justify-center">
          <svg
            className="h-12 w-12 text-emerald-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">Payment received 🎉</h1>

        {formatted && (
          <p className="mt-3 text-4xl font-bold text-gray-900">${formatted}</p>
        )}

        <p className="mt-4 text-gray-500">
          Thanks — Matt will be in touch with your photos!
        </p>

        {mock === '1' && (
          <p className="mt-6 text-xs text-gray-400">
            Demo mode — no real charge.
          </p>
        )}
      </div>
    </main>
  );
}
