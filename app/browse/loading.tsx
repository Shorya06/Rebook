import { Skeleton } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <div className="flex-1 bg-background flex flex-col">
      <div className="bg-secondary/20 border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-10 w-64 mb-6" />
          <Skeleton className="h-12 w-full mb-6 rounded-lg" />
          <div className="flex justify-between">
            <div className="flex gap-2">
               <Skeleton className="h-9 w-16 rounded-full" />
               <Skeleton className="h-9 w-16 rounded-full" />
               <Skeleton className="h-9 w-16 rounded-full" />
            </div>
            <Skeleton className="h-9 w-32 rounded-lg" />
          </div>
        </div>
      </div>
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block">
               <Skeleton className="h-96 w-full rounded-lg" />
            </div>
            <div className="lg:col-span-3">
              <Skeleton className="h-6 w-32 mb-6" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1, 2, 3, 4, 5, 6].map(i => (
                   <div key={i} className="flex flex-col gap-4">
                     <Skeleton className="h-56 w-full rounded-2xl" />
                     <Skeleton className="h-6 w-3/4" />
                     <Skeleton className="h-4 w-1/2" />
                     <Skeleton className="h-10 w-full rounded-lg" />
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
