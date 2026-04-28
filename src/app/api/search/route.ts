import { NextRequest } from 'next/server'
import { getCached, setCached } from '@/lib/api/cache'
import { fetchSearch } from '@/lib/api/finnhub'
import { CACHE_TTL, TRENDING_SYMBOLS } from '@/lib/utils/constants'
import { MOCK_STOCKS } from '@/lib/data/mockStocks'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim()
  if (!q || q.length < 1) return Response.json([])

  const key = `search:${q.toLowerCase()}`
  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const results = await fetchSearch(q)
    if (results.length > 0) {
      setCached(key, results, CACHE_TTL.SEARCH)
      return Response.json(results)
    }
    throw new Error('No results')
  } catch {
    const qLower = q.toLowerCase()
    const mock = MOCK_STOCKS
      .filter(s => s.symbol.toLowerCase().includes(qLower) || s.name.toLowerCase().includes(qLower))
      .slice(0, 8)
      .map(s => ({ symbol: s.symbol, name: s.name, type: 'Common Stock' }))
    return Response.json(mock, { headers: { 'X-Data-Source': 'mock' } })
  }
}
