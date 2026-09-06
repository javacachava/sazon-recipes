export default function Loading() {
  return (
    <div className="flex flex-col gap-12">
      <div className="h-4 w-64 animate-pulse rounded bg-stone-100" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="aspect-[4/3] w-full animate-pulse rounded-3xl bg-stone-100" />
        <div className="flex flex-col justify-center gap-4">
          <div className="h-6 w-28 animate-pulse rounded-full bg-stone-100" />
          <div className="h-10 w-3/4 animate-pulse rounded bg-stone-100" />
          <div className="h-4 w-full animate-pulse rounded bg-stone-100" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-stone-100" />
          <div className="mt-2 grid grid-cols-3 gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl bg-stone-100" />
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-xl bg-stone-100" />
          ))}
        </div>
        <div className="flex flex-col gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded bg-stone-100" />
          ))}
        </div>
      </div>
    </div>
  );
}
