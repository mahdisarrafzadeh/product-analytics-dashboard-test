import { Skeleton } from "@/components/ui/skeleton";

export default function RootLoading() {
  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto space-y-10 px-4 py-10">
        <header className="space-y-3">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-10 w-64" />
        </header>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-40 w-full" />
          ))}
        </section>
        <section className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className="h-32 w-full" />
          ))}
        </section>
      </div>
    </div>
  );
}
