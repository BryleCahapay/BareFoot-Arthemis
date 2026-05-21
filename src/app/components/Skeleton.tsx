export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-700/30 bg-slate-800/30 p-5 animate-pulse">
      <div className="h-24 w-full rounded-xl bg-slate-700/30" />
      <div className="mt-4 h-4 w-3/4 rounded bg-slate-700/30" />
      <div className="mt-2 h-3 w-1/2 rounded bg-slate-700/30" />
      <div className="mt-3 h-5 w-1/3 rounded bg-slate-700/30" />
      <div className="mt-4 h-9 w-full rounded-xl bg-slate-700/30" />
    </div>
  );
}

export function SkeletonCategory() {
  return (
    <div className="rounded-2xl border border-slate-700/30 bg-slate-800/30 p-5 animate-pulse">
      <div className="mx-auto h-8 w-8 rounded-full bg-slate-700/30" />
      <div className="mx-auto mt-3 h-3 w-16 rounded bg-slate-700/30" />
      <div className="mx-auto mt-1 h-2 w-12 rounded bg-slate-700/30" />
    </div>
  );
}

export function SkeletonTableRow() {
  return (
    <div className="flex items-center gap-4 border-b border-slate-700/20 px-5 py-4 animate-pulse">
      <div className="h-4 w-32 rounded bg-slate-700/30" />
      <div className="h-4 w-20 rounded bg-slate-700/30" />
      <div className="h-4 w-16 rounded bg-slate-700/30" />
      <div className="h-4 w-12 rounded bg-slate-700/30" />
    </div>
  );
}

export function SkeletonStats() {
  return (
    <div className="rounded-2xl border border-slate-700/30 bg-slate-800/30 p-5 animate-pulse">
      <div className="h-3 w-24 rounded bg-slate-700/30" />
      <div className="mt-3 h-7 w-16 rounded bg-slate-700/30" />
      <div className="mt-2 h-3 w-28 rounded bg-slate-700/30" />
    </div>
  );
}
