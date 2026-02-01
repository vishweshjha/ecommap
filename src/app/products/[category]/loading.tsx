export default function Loading() {
  return (
    <div className="container py-8">
      {/* Breadcrumb Skeleton */}
      <div className="h-5 w-48 bg-neutral-200 rounded animate-pulse mb-8" />

      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="h-10 w-64 bg-neutral-200 rounded animate-pulse mb-3" />
        <div className="h-6 w-96 bg-neutral-200 rounded animate-pulse" />
      </div>

      {/* Controls Skeleton */}
      <div className="flex items-center justify-between mb-8 pb-6 border-b border-neutral-200">
        <div className="h-5 w-32 bg-neutral-200 rounded animate-pulse" />
        <div className="h-10 w-48 bg-neutral-200 rounded animate-pulse" />
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Skeleton */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="space-y-6">
            <div className="h-6 w-24 bg-neutral-200 rounded animate-pulse" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-neutral-200 rounded animate-pulse" />
              <div className="h-10 w-full bg-neutral-200 rounded animate-pulse" />
              <div className="h-10 w-full bg-neutral-200 rounded animate-pulse" />
            </div>
          </div>
        </div>

        {/* Products Grid Skeleton */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-[3/4] bg-neutral-200 rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-20 bg-neutral-200 rounded animate-pulse" />
                  <div className="h-5 w-full bg-neutral-200 rounded animate-pulse" />
                  <div className="h-6 w-24 bg-neutral-200 rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
