import { NextRequest } from 'next/server'
import { getCached, setCached } from '@/lib/api/cache'
import { fetchQuote } from '@/lib/api/finnhub'
import { getMockStock } from '@/lib/data/mockStocks'
import { CACHE_TTL } from '@/lib/utils/constants'

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase()
  if (!symbol) return Response.json({ error: 'symbol required' }, { status: 400 })

  const key = `quote:${symbol}`
  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const data = await fetchQuote(symbol)
    setCached(key, data, CACHE_TTL.QUOTE)
    return Response.json(data)
  } catch {
    return Response.json(getMockStock(symbol), { headers: { 'X-Data-Source': 'mock' } })
  }
}
