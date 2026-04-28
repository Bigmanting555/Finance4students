'use client'

import useSWR from 'swr'
import type { StockQuote } from '@/types/stock'
import { formatCurrency, formatPercent } from '@/lib/utils/formatters'
import { priceColor } from '@/lib/utils/colors'
import { clsx } from 'clsx'
import { MOCK_STOCKS } from '@/lib/data/mockStocks'
import { TRENDING_SYMBOLS } from '@/lib/utils/constants'

const fetcher = (url: string) => fetch(url).then(r => r.json())

function TickerItem({ stock }: { stock: StockQuote }) {
  return (
    <div className="flex items-center gap-2 px-6 py-2 border-r border-border last:border-r-0 flex-shrink-0 whitespace-nowrap">
      <span className="font-mono font-semibold text-sm text-text-primary">{stock.symbol}</span>
      <span className="font-mono text-sm text-text-muted">{formatCurrency(stock.price)}</span>
      <span className={clsx('font-mono text-xs', priceColor(stock.change))}>
        {formatPercent(stock.changePercent)}
      </span>
    </div>
  )
}

export default function TickerBar() {
  const symbols = TRENDING_SYMBOLS.slice(0, 8)
  const { data } = useSWR<StockQuote[]>(
    `/api/quote?symbol=${symbols.join(',')}`,
    async () => {
      const results = await Promise.all(
        symbols.map(sym => fetch(`/api/quote?symbol=${sym}`).then(r => r.json()))
      )
      return results
    },
    { refreshInterval: 60_000 }
  )

  const stocks = (data ?? MOCK_STOCKS.slice(0, 8))

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="overflow-hidden">
        <div className="ticker-track">
          {[...stocks, ...stocks].map((stock, i) => (
            <TickerItem key={`${stock.symbol}-${i}`} stock={stock} />
          ))}
        </div>
      </div>
    </div>
  )
}
