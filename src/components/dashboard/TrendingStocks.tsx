'use client'

import Link from 'next/link'
import { formatCurrency, formatPercent, formatVolume } from '@/lib/utils/formatters'
import { priceColor, priceBgColor } from '@/lib/utils/colors'
import { clsx } from 'clsx'
import { MOCK_STOCKS } from '@/lib/data/mockStocks'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function TrendingStocks() {
  const stocks = MOCK_STOCKS.slice(0, 10)

  return (
    <section>
      <h2 className="text-lg font-semibold text-text-primary mb-4">Trending Stocks</h2>
      <div className="bg-surface border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">Symbol</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">Price</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide hidden sm:table-cell">Change</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide">% Change</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-text-muted uppercase tracking-wide hidden md:table-cell">Volume</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map(stock => (
                <tr key={stock.symbol} className="border-b border-border/50 hover:bg-surface-2 transition-colors">
                  <td className="px-4 py-3">
                    <Link href={`/stock/${stock.symbol}`} className="flex items-center gap-2 group">
                      <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-accent-blue">{stock.symbol.slice(0, 2)}</span>
                      </div>
                      <div>
                        <div className="font-mono font-semibold text-sm text-text-primary group-hover:text-accent-blue transition-colors">{stock.symbol}</div>
                        <div className="text-xs text-text-muted truncate max-w-32">{stock.name}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-sm text-text-primary">
                    {formatCurrency(stock.price)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-sm hidden sm:table-cell">
                    <span className={priceColor(stock.change)}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={clsx('inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-full', priceBgColor(stock.change))}>
                      {stock.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                      {formatPercent(stock.changePercent)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-sm text-text-muted font-mono hidden md:table-cell">
                    {formatVolume(stock.volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
