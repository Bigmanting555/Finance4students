import MarketOverview from '@/components/dashboard/MarketOverview'
import TickerBar from '@/components/dashboard/TickerBar'
import TrendingStocks from '@/components/dashboard/TrendingStocks'
import NewsFeed from '@/components/dashboard/NewsFeed'
import Link from 'next/link'
import { BookOpen, TrendingUp, Star, ChevronRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Hero banner */}
      <div className="bg-gradient-to-r from-accent-green/5 via-accent-blue/5 to-transparent border border-border rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">
              Stock Market Dashboard
            </h1>
            <p className="text-text-muted mt-1">
              Live prices, charts, and financial education — all in one place for students.
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Link
              href="/learn"
              className="flex items-center gap-1.5 px-4 py-2 bg-accent-green text-background font-semibold text-sm rounded-lg hover:bg-accent-green/90 transition-colors"
            >
              <BookOpen size={14} />
              Start Learning
            </Link>
            <Link
              href="/watchlist"
              className="flex items-center gap-1.5 px-4 py-2 bg-surface border border-border text-text-primary font-semibold text-sm rounded-lg hover:border-accent-blue/50 transition-colors"
            >
              <Star size={14} />
              Watchlist
            </Link>
          </div>
        </div>
      </div>

      {/* Scrolling ticker */}
      <TickerBar />

      {/* Market indices */}
      <MarketOverview />

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TrendingStocks />
        </div>
        <div>
          <NewsFeed limit={5} showViewAll />
        </div>
      </div>

      {/* Education CTA */}
      <div className="bg-surface border border-border rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={18} className="text-accent-green" />
          <h2 className="text-lg font-semibold text-text-primary">Learn to Invest</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { title: 'What is a Stock?', slug: 'what-is-a-stock', icon: '📈' },
            { title: 'Understanding P/E Ratio', slug: 'understanding-pe-ratio', icon: '🔢' },
            { title: 'ETFs & Diversification', slug: 'diversification-and-etfs', icon: '🧺' },
          ].map(item => (
            <Link
              key={item.slug}
              href={`/learn/${item.slug}`}
              className="flex items-center justify-between p-3 bg-surface-2 border border-border rounded-xl hover:border-accent-green/40 transition-colors group"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium text-text-primary group-hover:text-accent-green transition-colors">
                  {item.title}
                </span>
              </div>
              <ChevronRight size={14} className="text-text-muted group-hover:text-accent-green transition-colors" />
            </Link>
          ))}
        </div>
        <Link
          href="/learn"
          className="inline-flex items-center gap-1 mt-4 text-sm text-accent-green hover:underline"
        >
          View all 8 lessons <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  )
}
