export interface StockQuote {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  high: number
  low: number
  open: number
  previousClose: number
  volume: number
  marketCap?: number
  pe?: number
  week52High?: number
  week52Low?: number
  isMock?: boolean
}

export interface CompanyProfile {
  symbol: string
  name: string
  exchange: string
  industry: string
  sector?: string
  website?: string
  logo?: string
  description?: string
  employees?: number
  country?: string
  currency?: string
  ipoDate?: string
  marketCap?: number
  isMock?: boolean
}

export interface ChartDataPoint {
  date: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface MarketIndex {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  isMock?: boolean
}

export interface SearchResult {
  symbol: string
  name: string
  type: string
  exchange?: string
}
