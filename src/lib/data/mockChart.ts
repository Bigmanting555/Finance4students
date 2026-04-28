import type { ChartDataPoint } from '@/types/stock'

function seededRandom(seed: number): () => number {
  let s = seed
  return function () {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function generatePriceSeries(
  basePrice: number,
  days: number,
  seed: number,
  volatility = 0.015
): ChartDataPoint[] {
  const rand = seededRandom(seed)
  const points: ChartDataPoint[] = []
  let price = basePrice

  const now = new Date()
  for (let i = days; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    const change = (rand() - 0.495) * volatility * price
    const open = price
    price = Math.max(price + change, 1)
    const high = Math.max(open, price) * (1 + rand() * 0.005)
    const low = Math.min(open, price) * (1 - rand() * 0.005)
    const volume = Math.floor(rand() * 50_000_000 + 10_000_000)

    points.push({
      date: dateStr,
      open: Math.round(open * 100) / 100,
      high: Math.round(high * 100) / 100,
      low: Math.round(low * 100) / 100,
      close: Math.round(price * 100) / 100,
      volume,
    })
  }
  return points
}

const BASE_PRICES: Record<string, number> = {
  AAPL: 145, MSFT: 320, GOOGL: 135, AMZN: 140, NVDA: 450,
  TSLA: 200, META: 380, SPY: 480, QQQ: 390, BRK_B: 340,
  JPM: 170, JNJ: 155, V: 240, WMT: 55, XOM: 100,
}

const SEEDS: Record<string, number> = {
  AAPL: 1001, MSFT: 1002, GOOGL: 1003, AMZN: 1004, NVDA: 1005,
  TSLA: 1006, META: 1007, SPY: 1008, QQQ: 1009, 'BRK.B': 1010,
  JPM: 1011, JNJ: 1012, V: 1013, WMT: 1014, XOM: 1015,
}

const CHART_CACHE: Record<string, ChartDataPoint[]> = {}

export function getMockChart(symbol: string, days = 365): ChartDataPoint[] {
  const key = `${symbol}_${days}`
  if (!CHART_CACHE[key]) {
    const sym = symbol.toUpperCase()
    const base = BASE_PRICES[sym] ?? 100
    const seed = SEEDS[sym] ?? (sym.charCodeAt(0) * 100 + sym.charCodeAt(1))
    CHART_CACHE[key] = generatePriceSeries(base, days, seed)
  }
  return CHART_CACHE[key].slice(-days)
}
