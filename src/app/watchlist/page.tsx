'use client'

import { Star } from 'lucide-react'
import WatchlistTable from '@/components/watchlist/WatchlistTable'
import EmptyWatchlist from '@/components/watchlist/EmptyWatchlist'
import { useWatchlist } from '@/lib/hooks/useWatchlist'

export default function WatchlistPage() {
  const { items } = useWatchlist()

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-accent-green/10 rounded-xl flex items-center justify-center">
          <Star size={20} className="text-accent-green" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Watchlist</h1>
          <p className="text-sm text-text-muted">
            {items.length === 0
              ? 'No stocks added yet'
              : `${items.length} stock${items.length !== 1 ? 's' : ''} tracked`}
          </p>
        </div>
      </div>

      {items.length === 0 ? <EmptyWatchlist /> : <WatchlistTable />}
    </div>
  )
}
