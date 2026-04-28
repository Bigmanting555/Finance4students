'use client'

import Link from 'next/link'
import useSWR from 'swr'
import type { WatchlistItem } from '@/types/watchlist'
import type { StockQuote } from '@/types/stock'
import { formatCurrency, formatPercent } from '@/lib/utils/formatters'
import { priceColor, priceBgColor } from '@/lib/utils/colors'
import { useWatchlist } from '@/lib/hooks/useWatchlist'
import { getMockStock } from '@/lib/data/mockStocks'
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'

const fetcher = (url: string) => fetch(url).then(r => r.json())

function WatchlistRow({ item, onRemove }: { item: WatchlistItem; onRemove: (s: string) => void }) {
  const { data: quote } = useSWR<StockQuote>(
    `/api/quote?symbol=${item.symbol}`,
    fetcher,
    { refreshInterval: 60_000, fallbackData: getMockStock(item.symbol) }
  )
  const q = quote ?? getMockStock(item.symbol)

  return (
    <tr className="border-b border-border/50 hover:bg-surface-2 transition-colors">
      <td className="px-4 py-4">
        <Link href={`/stock/${item.symbol}`} className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-accent-blue/10 flex items-center justify-center">
            <span className="text-xs font-bold text-accent-blue">{item.symbol.slice(0, 2)}</span>
          </div>
          <div>
            <div className="font-mono font-semibold text-text-primary group-hover:text-accent-blue transition-colors">{item.symbol}</div>
            <div className="text-xs text-text-muted truncate max-w-48">{item.name}</div>
          </div>
        </Link>
      </td>
      <td className="px-4 py-4 text-right font-mono font-semibold text-text-primary">
        {formatCurrency(q.price)}
      </td>
      <td className="px-4 py-4 text-right hidden sm:table-cell">
        <span className={clsx('text-sm font-mono', priceColor(q.change))}>
          {q.change >= 0 ? '+' : ''}{q.change.toFixed(2)}
        </span>
      </td>
      <td className="px-4 py-4 text-right">
        <span className={clsx('inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-full', priceBgColor(q.change))}>
          {q.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
          {formatPercent(q.changePercent)}
        </span>
      </td>
      <td className="px-4 py-4 text-right">
        <button
          onClick={() => onRemove(item.symbol)}
          className="text-text-muted hover:text-accent-red transition-colors p-1.5 rounded hover:bg-accent-red/10"
        >
          <Trash2 size={14} />
        </button>
      </td>
    </tr>
  )
}

export default function WatchlistTable() {
  const { items, remove } = useWatchlist()

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">Stock</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">Price</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide hidden sm:table-cell">Change</th>
              <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">% Change</th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <WatchlistRow key={item.symbol} item={item} onRemove={remove} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
