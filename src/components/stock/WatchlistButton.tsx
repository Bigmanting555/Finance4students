'use client'

import { Star } from 'lucide-react'
import { clsx } from 'clsx'
import { useWatchlist } from '@/lib/hooks/useWatchlist'

interface Props {
  symbol: string
  name: string
}

export default function WatchlistButton({ symbol, name }: Props) {
  const { add, remove, has } = useWatchlist()
  const isWatching = has(symbol)

  function toggle() {
    if (isWatching) remove(symbol)
    else add(symbol, name)
  }

  return (
    <button
      onClick={toggle}
      className={clsx(
        'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all',
        isWatching
          ? 'bg-accent-green/10 border-accent-green/40 text-accent-green hover:bg-accent-green/20'
          : 'bg-surface border-border text-text-muted hover:border-accent-green/40 hover:text-accent-green'
      )}
    >
      <Star size={14} className={isWatching ? 'fill-current' : ''} />
      {isWatching ? 'Watching' : 'Add to Watchlist'}
    </button>
  )
}
