'use client'

import useSWR from 'swr'
import type { MarketIndex } from '@/types/stock'
import MarketIndexCard from './MarketIndexCard'
import { CardSkeleton } from '@/components/ui/LoadingSkeleton'
import { MOCK_INDICES } from '@/lib/data/mockStocks'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export default function MarketOverview() {
  const { data, isLoading } = useSWR<MarketIndex[]>('/api/indices', fetcher, {
    refreshInterval: 30_000,
    fallbackData: MOCK_INDICES,
  })

  const indices = data ?? MOCK_INDICES

  return (
    <section>
      <h2 className="text-lg font-semibold text-text-primary mb-4">Market Overview</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {isLoading && !data
          ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
          : indices.map(idx => <MarketIndexCard key={idx.symbol} index={idx} />)
        }
      </div>
    </section>
  )
}
