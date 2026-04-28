import { NextRequest } from 'next/server'
import { getCached, setCached } from '@/lib/api/cache'
import { fetchNews } from '@/lib/api/finnhub'
import { getMockNews } from '@/lib/data/mockNews'
import { CACHE_TTL } from '@/lib/utils/constants'

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase() ?? undefined
  const key = `news:${symbol ?? 'general'}`

  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const data = await fetchNews(symbol)
    if (data.length > 0) {
      setCached(key, data, CACHE_TTL.NEWS)
      return Response.json(data)
    }
    throw new Error('No news')
  } catch {
    return Response.json(getMockNews(symbol), { headers: { 'X-Data-Source': 'mock' } })
  }
}
