import type { StockQuote, CompanyProfile } from '@/types/stock'
import { formatCurrency, formatMarketCap, formatVolume } from '@/lib/utils/formatters'
import { priceColor } from '@/lib/utils/colors'
import { clsx } from 'clsx'

interface MetricProps {
  label: string
  value: string
  sub?: string
  highlight?: boolean
}

function Metric({ label, value, sub, highlight }: MetricProps) {
  return (
    <div className="bg-surface-2 rounded-lg p-3">
      <p className="text-xs text-text-muted mb-1">{label}</p>
      <p className={clsx('font-mono font-semibold text-sm', highlight ? 'text-text-primary' : 'text-text-primary')}>
        {value}
      </p>
      {sub && <p className="text-xs text-text-muted mt-0.5">{sub}</p>}
    </div>
  )
}

interface Props {
  quote: StockQuote
  profile: CompanyProfile
}

export default function KeyMetrics({ quote, profile }: Props) {
  const marketCap = profile.marketCap ?? quote.marketCap

  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      <h3 className="text-sm font-semibold text-text-primary mb-3">Key Metrics</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2">
        <Metric label="Open" value={formatCurrency(quote.open)} />
        <Metric label="Prev. Close" value={formatCurrency(quote.previousClose)} />
        <Metric label="Day High" value={formatCurrency(quote.high)} />
        <Metric label="Day Low" value={formatCurrency(quote.low)} />
        {quote.week52High && <Metric label="52W High" value={formatCurrency(quote.week52High)} />}
        {quote.week52Low && <Metric label="52W Low" value={formatCurrency(quote.week52Low)} />}
        {quote.volume > 0 && <Metric label="Volume" value={formatVolume(quote.volume)} />}
        {marketCap && marketCap > 0 && <Metric label="Market Cap" value={formatMarketCap(marketCap)} />}
        {quote.pe && <Metric label="P/E Ratio" value={quote.pe.toFixed(1)} />}
        {profile.employees && <Metric label="Employees" value={profile.employees.toLocaleString()} />}
        {profile.country && <Metric label="Country" value={profile.country} />}
        {profile.currency && <Metric label="Currency" value={profile.currency} />}
      </div>
    </div>
  )
}
