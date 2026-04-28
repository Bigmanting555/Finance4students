import { NextRequest } from 'next/server'
import { getCached, setCached } from '@/lib/api/cache'
import { fetchProfile } from '@/lib/api/finnhub'
import { getMockProfile } from '@/lib/data/mockStocks'
import { CACHE_TTL } from '@/lib/utils/constants'

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get('symbol')?.toUpperCase()
  if (!symbol) return Response.json({ error: 'symbol required' }, { status: 400 })

  const key = `company:${symbol}`
  const cached = getCached(key)
  if (cached) return Response.json(cached)

  try {
    const data = await fetchProfile(symbol)
    setCached(key, data, CACHE_TTL.COMPANY)
    return Response.json(data)
  } catch {
    return Response.json(getMockProfile(symbol), { headers: { 'X-Data-Source': 'mock' } })
  }
}
