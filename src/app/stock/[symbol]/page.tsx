import type { Metadata } from 'next'
import { getMockProfile, getMockStock } from '@/lib/data/mockStocks'
import StockHeader from '@/components/stock/StockHeader'
import StockChart from '@/components/stock/StockChart'
import KeyMetrics from '@/components/stock/KeyMetrics'
import StockNewsPanel from '@/components/stock/StockNewsPanel'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

interface Props {
  params: { symbol: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const symbol = params.symbol.toUpperCase()
  return {
    title: `${symbol} Stock — Finance4Students`,
    description: `Live price, chart, key metrics and news for ${symbol}`,
  }
}

export default function StockPage({ params }: Props) {
  const symbol = params.symbol.toUpperCase()
  const profile = getMockProfile(symbol)
  const quote = getMockStock(symbol)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={14} />
        Back to Markets
      </Link>

      {/* Header with live price */}
      <StockHeader symbol={symbol} profile={profile} />

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Interactive chart */}
          <StockChart symbol={symbol} initialChange={quote.change} />

          {/* Key metrics */}
          <KeyMetrics quote={quote} profile={profile} />
        </div>

        <div className="space-y-6">
          {/* Company info */}
          {profile.description && (
            <div className="bg-surface border border-border rounded-xl p-4">
              <h3 className="text-sm font-semibold text-text-primary mb-2">About</h3>
              <p className="text-sm text-text-muted leading-relaxed">{profile.description}</p>
            </div>
          )}

          {/* News */}
          <StockNewsPanel symbol={symbol} />
        </div>
      </div>
    </div>
  )
}
