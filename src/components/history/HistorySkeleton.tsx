import { Skeleton } from '@/components/ui/Skeleton';

export function HistorySkeleton() {
  return (
    <div className="overflow-hidden border border-neutral-600 rounded-lg">
      <div className="bg-bg-surface-2 border-b border-neutral-600 p-4">
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="bg-bg-surface-1 divide-y divide-neutral-600">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-4 w-4 rounded-sm" />
              <Skeleton className="h-4 w-32 md:w-64" />
            </div>
            <div className="flex items-center gap-4">
              <Skeleton className="h-6 w-16 rounded-full hidden md:block" />
              <Skeleton className="h-4 w-24 hidden sm:block" />
              <Skeleton className="h-6 w-12 rounded-full" />
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
