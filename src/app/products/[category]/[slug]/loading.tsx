export default function ProductLoading() {
  return (
    <div className="container py-8">
      <div className="h-5 w-48 bg-neutral-200 rounded animate-pulse mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="aspect-[3/4] bg-neutral-200 rounded animate-pulse" />
        <div className="space-y-6">
          <div className="h-4 w-24 bg-neutral-200 rounded animate-pulse" />
          <div className="h-10 w-full bg-neutral-200 rounded animate-pulse" />
          <div className="h-6 w-32 bg-neutral-200 rounded animate-pulse" />
          <div className="h-24 w-full bg-neutral-200 rounded animate-pulse" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-32 bg-neutral-200 rounded animate-pulse" />
            <div className="h-12 flex-1 bg-neutral-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
