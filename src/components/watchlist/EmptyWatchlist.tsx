import Link from 'next/link'
import { Star, TrendingUp, Search } from 'lucide-react'

export default function EmptyWatchlist() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-16 h-16 bg-accent-green/10 rounded-2xl flex items-center justify-center mb-4">
        <Star size={28} className="text-accent-green" />
      </div>
      <h2 className="text-xl font-semibold text-text-primary mb-2">Your watchlist is empty</h2>
      <p className="text-text-muted mb-6 max-w-sm">
        Search for stocks and click the star icon to add them here. Your watchlist is saved locally in your browser.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-accent-green text-background font-semibold text-sm rounded-lg hover:bg-accent-green/90 transition-colors"
        >
          <TrendingUp size={15} />
          Browse Markets
        </Link>
        <Link
          href="/stock/AAPL"
          className="flex items-center gap-2 px-4 py-2 bg-surface border border-border text-text-primary font-semibold text-sm rounded-lg hover:border-accent-blue/50 transition-colors"
        >
          <Search size={15} />
          Try Apple (AAPL)
        </Link>
      </div>
    </div>
  )
}
