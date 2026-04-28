import { getCached, setCached } from '@/lib/api/cache'
import { fetchQuote } from '@/lib/api/finnhub'
import { MOCK_INDICES } from '@/lib/data/mockStocks'
import { MAJOR_INDICES, CACHE_TTL } from '@/lib/utils/constants'

export async function GET() {
  const key = 'indices:all'
  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const results = await Promise.all(
      MAJOR_INDICES.map(async idx => {
        const q = await fetchQuote(idx.symbol)
        return {
          symbol: idx.symbol,
          name: idx.name,
          price: q.price,
          change: q.change,
          changePercent: q.changePercent,
        }
      })
    )
    if (results.every(r => r.price > 0)) {
      setCached(key, results, CACHE_TTL.INDICES)
      return Response.json(results)
    }
    throw new Error('Empty data')
  } catch {
    return Response.json(MOCK_INDICES, { headers: { 'X-Data-Source': 'mock' } })
  }
}
