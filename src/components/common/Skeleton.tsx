import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
  width?: string
  height?: string
  rounded?: string
  style?: React.CSSProperties
}

export function Skeleton({ className, width, height, rounded = 'rounded-xl', style }: SkeletonProps) {
  return (
    <div
      className={cn('skeleton', rounded, className)}
      style={{ width, height, ...style }}
      aria-hidden="true"
    />
  )
}

export function StatCardSkeleton() {
  return (
    <div
      className="rounded-card p-5"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between mb-4">
        <Skeleton className="w-10 h-10 rounded-xl" />
        <Skeleton className="w-14 h-6 rounded-lg" />
      </div>
      <Skeleton className="h-8 w-24 mb-2" />
      <Skeleton className="h-4 w-32 mb-1" />
      <Skeleton className="h-3 w-20" />
    </div>
  )
}

export function TableRowSkeleton({ cols = 5 }: { cols?: number }) {
  return (
    <tr aria-hidden="true">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="p-4">
          <Skeleton className="h-4" style={{ width: `${60 + (i % 3) * 20}%` }} />
        </td>
      ))}
    </tr>
  )
}

export function CardSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div
      className="rounded-card p-5"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      aria-hidden="true"
    >
      <Skeleton className="h-5 w-2/3 mb-3" />
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-4 mb-2" style={{ width: `${80 - i * 15}%` }} />
      ))}
    </div>
  )
}
