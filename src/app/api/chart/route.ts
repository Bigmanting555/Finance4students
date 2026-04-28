import { NextRequest } from 'next/server'
import { getCached, setCached } from '@/lib/api/cache'
import { fetchChart } from '@/lib/api/alphavantage'
import { getMockChart } from '@/lib/data/mockChart'
import { CACHE_TTL, CHART_RANGES } from '@/lib/utils/constants'
import type { ChartRange } from '@/lib/utils/constants'

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase()
  const rangeParam = req.nextUrl.searchParams.get('range') ?? '1M'

  if (!symbol) return Response.json({ error: 'symbol required' }, { status: 400 })

  const range: ChartRange = (CHART_RANGES as readonly string[]).includes(rangeParam)
    ? (rangeParam as ChartRange)
    : '1M'

  const key = `chart:${symbol}:${range}`
  const ttl = ['1D', '1W'].includes(range) ? CACHE_TTL.CHART_INTRADAY : CACHE_TTL.CHART_DAILY

  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const data = await fetchChart(symbol, range)
    setCached(key, data, ttl)
    return Response.json(data)
  } catch {
    const days = { '1D': 1, '1W': 7, '1M': 30, '3M': 90, '1Y': 365, '5Y': 1825 }[range] ?? 30
    return Response.json(getMockChart(symbol, days), { headers: { 'X-Data-Source': 'mock' } })
  }
}
