export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4"
        >
          <div className="aspect-[4/3] w-full animate-pulse rounded-xl bg-stone-100" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-stone-100" />
          <div className="h-3 w-full animate-pulse rounded bg-stone-100" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-stone-100" />
        </div>
      ))}
    </div>
  );
}
