import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-6 py-8">
      <Skeleton className="h-16 w-full" />
      <Skeleton className="h-64 w-full" />
    </main>
  )
}
