import { clsx } from 'clsx'

interface SkeletonProps {
  className?: string
  lines?: number
}

export default function LoadingSkeleton({ className, lines = 1 }: SkeletonProps) {
  if (lines === 1) {
    return <div className={clsx('skeleton rounded', className)} />
  }
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={clsx('skeleton rounded', i === lines - 1 ? 'w-3/4' : 'w-full', 'h-4')} />
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
      <div className="flex justify-between">
        <div className="skeleton h-4 w-16 rounded" />
        <div className="skeleton h-4 w-20 rounded" />
      </div>
      <div className="skeleton h-8 w-32 rounded" />
      <div className="skeleton h-3 w-24 rounded" />
    </div>
  )
}

export function ChartSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      <div className="skeleton h-64 rounded" />
    </div>
  )
}

export function NewsItemSkeleton() {
  return (
    <div className="p-4 space-y-2">
      <div className="skeleton h-4 w-full rounded" />
      <div className="skeleton h-4 w-5/6 rounded" />
      <div className="skeleton h-3 w-1/3 rounded" />
    </div>
  )
}
