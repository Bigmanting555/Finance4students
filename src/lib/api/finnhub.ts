import type { StockQuote, CompanyProfile, SearchResult } from '@/types/stock'
import type { NewsArticle } from '@/types/news'
import { getMockStock, getMockProfile } from '@/lib/data/mockStocks'
import { getMockNews } from '@/lib/data/mockNews'

const BASE = 'https://finnhub.io/api/v1'

function getKey(): string | null {
  const key = process.env.FINNHUB_API_KEY
  if (!key || key === 'demo') return null
  return key
}

async function finnhubFetch<T>(path: string): Promise<T> {
  const key = getKey()
  if (!key) throw new Error('No Finnhub API key')
  const url = `${BASE}${path}&token=${key}`
  const res = await fetch(url, { next: { revalidate: 0 } })
  if (!res.ok) throw new Error(`Finnhub ${res.status}: ${path}`)
  return res.json()
}

interface FinnhubQuote {
  c: number  // current
  d: number  // change
  dp: number // change percent
  h: number  // high
  l: number  // low
  o: number  // open
  pc: number // previous close
}

export async function fetchQuote(symbol: string): Promise<StockQuote> {
  try {
    const q = await finnhubFetch<FinnhubQuote>(`/quote?symbol=${symbol}`)
    if (!q.c) throw new Error('Empty response')
    const profile = await fetchProfile(symbol)
    return {
      symbol: symbol.toUpperCase(),
      name: profile.name,
      price: q.c,
      change: q.d,
      changePercent: q.dp,
      high: q.h,
      low: q.l,
      open: q.o,
      previousClose: q.pc,
      volume: 0,
    }
  } catch {
    return getMockStock(symbol)
  }
}

interface FinnhubProfile {
  name: string
  exchange: string
  finnhubIndustry: string
  weburl: string
  logo: string
  marketCapitalization: number
  shareOutstanding: number
  country: string
  currency: string
  ipo: string
  employeeTotal: number
}

export async function fetchProfile(symbol: string): Promise<CompanyProfile> {
  try {
    const p = await finnhubFetch<FinnhubProfile>(`/stock/profile2?symbol=${symbol}`)
    if (!p.name) throw new Error('Empty profile')
    return {
      symbol: symbol.toUpperCase(),
      name: p.name,
      exchange: p.exchange,
      industry: p.finnhubIndustry,
      website: p.weburl,
      logo: p.logo,
      marketCap: p.marketCapitalization * 1_000_000,
      employees: p.employeeTotal,
      country: p.country,
      currency: p.currency,
      ipoDate: p.ipo,
    }
  } catch {
    return getMockProfile(symbol)
  }
}

interface FinnhubSearchResult {
  result: Array<{ symbol: string; description: string; type: string; displaySymbol: string }>
}

export async function fetchSearch(query: string): Promise<SearchResult[]> {
  try {
    const data = await finnhubFetch<FinnhubSearchResult>(`/search?q=${encodeURIComponent(query)}`)
    return (data.result ?? []).slice(0, 10).map(r => ({
      symbol: r.symbol,
      name: r.description,
      type: r.type,
    }))
  } catch {
    return []
  }
}

interface FinnhubNewsItem {
  id: number | string
  headline: string
  summary: string
  source: string
  url: string
  image: string
  datetime: number
  category: string
  related: string
}

export async function fetchNews(symbol?: string): Promise<NewsArticle[]> {
  try {
    const today = new Date().toISOString().split('T')[0]
    const from = new Date(Date.now() - 7 * 86_400_000).toISOString().split('T')[0]
    const path = symbol
      ? `/company-news?symbol=${symbol}&from=${from}&to=${today}`
      : `/news?category=general`
    const data = await finnhubFetch<FinnhubNewsItem[]>(path)
    return (data ?? []).slice(0, 20).map(n => ({
      id: String(n.id),
      headline: n.headline,
      summary: n.summary,
      source: n.source,
      url: n.url,
      image: n.image,
      datetime: n.datetime,
      category: n.category,
      related: n.related,
    }))
  } catch {
    return getMockNews(symbol)
  }
}
