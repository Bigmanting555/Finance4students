import Link from 'next/link'
import { TrendingUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={16} className="text-accent-green" />
              <span className="font-bold text-text-primary">
                Finance<span className="text-accent-green">4</span>Students
              </span>
            </div>
            <p className="text-sm text-text-muted max-w-xs">
              Free financial education and stock market tools for students and beginners.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="font-semibold text-text-primary mb-3">Navigate</p>
              <ul className="space-y-2 text-text-muted">
                <li><Link href="/" className="hover:text-text-primary transition-colors">Markets</Link></li>
                <li><Link href="/news" className="hover:text-text-primary transition-colors">News</Link></li>
                <li><Link href="/watchlist" className="hover:text-text-primary transition-colors">Watchlist</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-text-primary mb-3">Learn</p>
              <ul className="space-y-2 text-text-muted">
                <li><Link href="/learn/what-is-a-stock" className="hover:text-text-primary transition-colors">What is a Stock?</Link></li>
                <li><Link href="/learn/diversification-and-etfs" className="hover:text-text-primary transition-colors">ETFs & Diversification</Link></li>
                <li><Link href="/learn/dollar-cost-averaging" className="hover:text-text-primary transition-colors">Dollar-Cost Averaging</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-6">
          <p className="text-xs text-text-muted text-center">
            For educational purposes only. Not financial advice. Market data may be delayed. Always do your own research before investing.
          </p>
        </div>
      </div>
    </footer>
  )
}
