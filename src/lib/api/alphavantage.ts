import type { ChartDataPoint } from '@/types/stock'
import type { ChartRange } from '@/lib/utils/constants'
import { getMockChart } from '@/lib/data/mockChart'

const BASE = 'https://www.alphavantage.co/query'

function getKey(): string | null {
  const key = process.env.ALPHAVANTAGE_API_KEY
  if (!key || key === 'demo') return null
  return key
}

function rangeToParams(range: ChartRange): { fn: string; interval?: string; outputsize: string } {
  switch (range) {
    case '1D': return { fn: 'TIME_SERIES_INTRADAY', interval: '5min', outputsize: 'compact' }
    case '1W': return { fn: 'TIME_SERIES_INTRADAY', interval: '60min', outputsize: 'full' }
    case '1M': return { fn: 'TIME_SERIES_DAILY', outputsize: 'compact' }
    case '3M': return { fn: 'TIME_SERIES_DAILY', outputsize: 'compact' }
    case '1Y': return { fn: 'TIME_SERIES_DAILY', outputsize: 'full' }
    case '5Y': return { fn: 'TIME_SERIES_WEEKLY', outputsize: 'full' }
  }
}

function rangeToDays(range: ChartRange): number {
  switch (range) {
    case '1D': return 1
    case '1W': return 7
    case '1M': return 30
    case '3M': return 90
    case '1Y': return 365
    case '5Y': return 1825
  }
}

export async function fetchChart(symbol: string, range: ChartRange = '1M'): Promise<ChartDataPoint[]> {
  const key = getKey()
  if (!key) return getMockChart(symbol, rangeToDays(range))

  try {
    const params = rangeToParams(range)
    const url = new URL(BASE)
    url.searchParams.set('function', params.fn)
    url.searchParams.set('symbol', symbol)
    url.searchParams.set('outputsize', params.outputsize)
    url.searchParams.set('apikey', key)
    if (params.interval) url.searchParams.set('interval', params.interval)

    const res = await fetch(url.toString(), { next: { revalidate: 0 } })
    if (!res.ok) throw new Error(`AV ${res.status}`)
    const json = await res.json()

    if (json['Note'] || json['Information']) {
      throw new Error('Rate limited')
    }

    const seriesKey = Object.keys(json).find(k => k.startsWith('Time Series'))
    if (!seriesKey) throw new Error('No series data')

    const series = json[seriesKey] as Record<string, Record<string, string>>
    const days = rangeToDays(range)

    return Object.entries(series)
      .slice(0, days)
      .reverse()
      .map(([date, v]) => ({
        date,
        open: parseFloat(v['1. open']),
        high: parseFloat(v['2. high']),
        low: parseFloat(v['3. low']),
        close: parseFloat(v['4. close']),
        volume: parseInt(v['5. volume'] ?? '0'),
      }))
  } catch {
    return getMockChart(symbol, rangeToDays(range))
  }
}
