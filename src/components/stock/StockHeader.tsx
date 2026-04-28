'use client'

import type { CompanyProfile } from '@/types/stock'
import { useStockQuote } from '@/lib/hooks/useStockQuote'
import { formatCurrency, formatChange, formatPercent } from '@/lib/utils/formatters'
import { priceColor } from '@/lib/utils/colors'
import { clsx } from 'clsx'
import WatchlistButton from './WatchlistButton'
import { TrendingUp, TrendingDown, Globe, Building2 } from 'lucide-react'

interface Props {
  symbol: string
  profile: CompanyProfile
}

export default function StockHeader({ symbol, profile }: Props) {
  const { quote, isLoading } = useStockQuote(symbol)

  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {profile.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.logo} alt={profile.name} className="w-12 h-12 rounded-xl object-contain bg-white p-1" />
          ) : (
            <div className="w-12 h-12 rounded-xl bg-accent-blue/10 flex items-center justify-center">
              <span className="font-bold text-accent-blue">{symbol.slice(0, 2)}</span>
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold font-mono text-text-primary">{symbol}</h1>
              {quote?.isMock && (
                <span className="text-xs bg-text-muted/10 text-text-muted px-2 py-0.5 rounded">Demo data</span>
              )}
            </div>
            <p className="text-text-muted">{profile.name}</p>
            <div className="flex items-center gap-3 mt-1 text-xs text-text-muted">
              {profile.exchange && (
                <span className="flex items-center gap-1">
                  <Building2 size={11} />
                  {profile.exchange}
                </span>
              )}
              {profile.industry && <span>{profile.industry}</span>}
              {profile.website && (
                <a href={profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-accent-blue transition-colors">
                  <Globe size={11} /> Website
                </a>
              )}
            </div>
          </div>
        </div>
        <WatchlistButton symbol={symbol} name={profile.name} />
      </div>

      {/* Price */}
      <div className="mt-4 flex flex-wrap items-end gap-3">
        {isLoading && !quote ? (
          <div className="skeleton h-10 w-40 rounded" />
        ) : (
          <>
            <span className="text-4xl font-bold font-mono text-text-primary">
              {formatCurrency(quote?.price ?? 0)}
            </span>
            <div className={clsx(
              'flex items-center gap-1.5 text-lg font-mono mb-1',
              priceColor(quote?.change ?? 0)
            )}>
              {(quote?.change ?? 0) >= 0
                ? <TrendingUp size={18} />
                : <TrendingDown size={18} />}
              <span>{formatChange(quote?.change ?? 0)}</span>
              <span className="text-base">({formatPercent(quote?.changePercent ?? 0)})</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
