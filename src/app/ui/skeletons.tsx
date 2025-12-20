import { PORTFOLIO_ENTRIES_PER_PAGE } from "../lib/data";

// Loading animation
const shimmer =
  'before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent';

export function ProjectCardSkeleton() {
    return (
        <div 
          className={`${shimmer} rounded-lg border bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900/70`}
        >
            <div className="mb-4 h-48 w-full rounded-lg bg-zinc-300 dark:bg-zinc-700" />
            <div className="mb-4 h-8 w-3/4 rounded bg-zinc-300 dark:bg-zinc-700" />
            <div className="mb-2 h-4 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
            <div className="mb-2 h-4 w-full rounded bg-zinc-300 dark:bg-zinc-700" />
            <div className="mb-2 h-4 w-5/6 rounded bg-zinc-300 dark:bg-zinc-700" />
        </div>
    );
}
            
export function ProjectCardTableSkeleton() {
  return (
    <div className="w-full overflow-hidden rounded-lg border bg-white shadow-md dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: PORTFOLIO_ENTRIES_PER_PAGE }).map((_, index) => (
          <ProjectCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}