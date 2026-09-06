import { CardGridSkeleton } from "@/components/CardGridSkeleton";

export default function Loading() {
  return (
    <div className="flex flex-col gap-16">
      <div className="h-72 animate-pulse rounded-3xl bg-stone-100" />
      <div className="flex flex-col gap-7">
        <div className="h-8 w-64 animate-pulse rounded bg-stone-100" />
        <CardGridSkeleton count={6} />
      </div>
    </div>
  );
}
