export function PageLoader() {
  return (
    <div
      className="section-shell flex min-h-[70vh] items-center justify-center pt-28 pb-16"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="premium-border w-full max-w-4xl rounded-3xl p-6 sm:p-10">
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 animate-pulse rounded-full bg-secondary" aria-hidden="true" />
          <div className="h-4 w-44 animate-pulse rounded-md bg-surface-2" />
        </div>
        <div className="mt-6 space-y-3">
          <div className="h-9 w-4/5 animate-pulse rounded-lg bg-surface-2" />
          <div className="h-9 w-3/5 animate-pulse rounded-lg bg-surface-2" />
        </div>
        <div className="mt-6 space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-surface-2/80" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-surface-2/80" />
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="h-20 animate-pulse rounded-xl border border-glass-border bg-background/50" />
          <div className="h-20 animate-pulse rounded-xl border border-glass-border bg-background/50" />
          <div className="h-20 animate-pulse rounded-xl border border-glass-border bg-background/50" />
        </div>
      </div>
    </div>
  );
}
