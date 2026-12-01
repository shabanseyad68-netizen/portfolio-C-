export default function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-md bg-white/10 ${className}`} aria-hidden="true" />;
}

export function HomeSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8" role="status" aria-label="Loading portfolio">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <div className="space-y-5">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-16 w-4/5" />
          <Skeleton className="h-16 w-3/5" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
          <div className="flex gap-3 pt-3">
            <Skeleton className="h-12 w-36" />
            <Skeleton className="h-12 w-36" />
          </div>
        </div>
        <Skeleton className="aspect-[4/5] w-full" />
      </div>
    </div>
  );
}
