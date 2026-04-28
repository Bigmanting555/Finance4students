import { clsx } from 'clsx'
import { formatPercent, formatChange } from '@/lib/utils/formatters'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface BadgeProps {
  change: number
  changePercent: number
  showIcon?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function Badge({ change, changePercent, showIcon = true, size = 'md' }: BadgeProps) {
  const isPositive = change > 0
  const isNegative = change < 0

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 font-mono rounded font-medium',
        isPositive && 'bg-accent-green/10 text-accent-green',
        isNegative && 'bg-accent-red/10 text-accent-red',
        !isPositive && !isNegative && 'bg-text-muted/10 text-text-muted',
        size === 'sm' && 'text-xs px-1.5 py-0.5',
        size === 'md' && 'text-sm px-2 py-1',
        size === 'lg' && 'text-base px-3 py-1.5'
      )}
    >
      {showIcon && (
        isPositive ? <TrendingUp size={size === 'sm' ? 10 : 12} /> :
        isNegative ? <TrendingDown size={size === 'sm' ? 10 : 12} /> :
        <Minus size={size === 'sm' ? 10 : 12} />
      )}
      {formatChange(change)} ({formatPercent(changePercent)})
    </span>
  )
}

export function PercentBadge({ value, size = 'sm' }: { value: number; size?: 'sm' | 'md' }) {
  const isPositive = value > 0
  return (
    <span className={clsx(
      'inline-flex items-center gap-0.5 font-mono rounded font-medium',
      isPositive ? 'text-accent-green' : 'text-accent-red',
      size === 'sm' ? 'text-xs' : 'text-sm'
    )}>
      {isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
      {formatPercent(value)}
    </span>
  )
}
