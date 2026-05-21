import { SkeletonCard, SkeletonCategory, SkeletonStats } from "../components/Skeleton";

export default function StoreLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Hero skeleton */}
      <div className="py-20 sm:py-28 lg:py-36">
        <div className="h-3 w-40 rounded bg-slate-700/30" />
        <div className="mt-6 h-10 w-96 rounded bg-slate-700/30" />
        <div className="mt-4 h-4 w-72 rounded bg-slate-700/30" />
        <div className="mt-8 flex gap-4">
          <div className="h-11 w-32 rounded-xl bg-slate-700/30" />
          <div className="h-11 w-40 rounded-xl bg-slate-700/30" />
        </div>
      </div>

      {/* Categories skeleton */}
      <div className="py-16">
        <div className="h-6 w-48 rounded bg-slate-700/30" />
        <div className="mt-8 grid grid-cols-3 gap-3 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCategory key={i} />
          ))}
        </div>
      </div>

      {/* Featured products skeleton */}
      <div className="py-16">
        <div className="h-6 w-48 rounded bg-slate-700/30" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
