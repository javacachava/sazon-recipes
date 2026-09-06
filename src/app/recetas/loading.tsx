import { CardGridSkeleton } from "@/components/CardGridSkeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-8">
      <div className="h-10 w-72 animate-pulse rounded bg-stone-100" />
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-9 w-20 animate-pulse rounded-full bg-stone-100" />
        ))}
      </div>
      <CardGridSkeleton count={9} />
    </div>
  );
}
