export const BookCardSkeleton = () => (
  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden animate-pulse">
    <div className="aspect-[2/3] bg-slate-200 dark:bg-slate-800" />
    <div className="p-4 space-y-3">
      <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-4/5" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
    </div>
  </div>
);
