import { CardGridSkeleton } from "@/components/CardGridSkeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-8">
      <div className="h-4 w-40 animate-pulse rounded bg-stone-100" />
      <div className="h-36 w-full animate-pulse rounded-3xl bg-stone-100" />
      <CardGridSkeleton count={6} />
    </div>
  );
}
