import type { MarketIndex } from '@/types/stock'
import { formatCurrency, formatPercent, formatChange } from '@/lib/utils/formatters'
import { priceColor } from '@/lib/utils/colors'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'

interface Props {
  index: MarketIndex
}

export default function MarketIndexCard({ index }: Props) {
  const isPositive = index.change >= 0

  return (
    <div className="bg-surface border border-border rounded-xl p-4 flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-xs text-text-muted font-medium uppercase tracking-wide">{index.name}</span>
        <div className={clsx(
          'w-6 h-6 rounded-md flex items-center justify-center',
          isPositive ? 'bg-accent-green/10' : 'bg-accent-red/10'
        )}>
          {isPositive
            ? <TrendingUp size={12} className="text-accent-green" />
            : <TrendingDown size={12} className="text-accent-red" />}
        </div>
      </div>
      <div className="font-mono font-bold text-xl text-text-primary">
        {formatCurrency(index.price, 2)}
      </div>
      <div className={clsx('flex items-center gap-1 text-sm font-mono', priceColor(index.change))}>
        <span>{formatChange(index.change)}</span>
        <span className="text-text-muted">({formatPercent(index.changePercent)})</span>
      </div>
    </div>
  )
}
