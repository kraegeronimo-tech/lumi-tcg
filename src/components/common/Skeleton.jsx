export default function Skeleton({ className = '', variant = 'rect' }) {
  const base = 'skeleton-shimmer rounded'

  if (variant === 'circle') {
    return <div className={`${base} rounded-full ${className}`} />
  }

  return <div className={`${base} ${className}`} />
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-lg shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-5 w-16" />
        </div>
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="w-48 shrink-0">
      <Skeleton className="w-full h-64 rounded-xl" />
      <Skeleton className="h-4 w-3/4 mt-2" />
      <Skeleton className="h-3 w-1/2 mt-1" />
    </div>
  )
}
