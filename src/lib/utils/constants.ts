export const MAJOR_INDICES = [
  { symbol: '^GSPC', name: 'S&P 500', displaySymbol: 'SPX' },
  { symbol: '^IXIC', name: 'NASDAQ', displaySymbol: 'COMP' },
  { symbol: '^DJI', name: 'Dow Jones', displaySymbol: 'DJI' },
  { symbol: '^RUT', name: 'Russell 2000', displaySymbol: 'RUT' },
]

export const TRENDING_SYMBOLS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA',
  'TSLA', 'META', 'SPY', 'QQQ', 'BRK.B',
]

export const CHART_RANGES = ['1D', '1W', '1M', '3M', '1Y', '5Y'] as const
export type ChartRange = typeof CHART_RANGES[number]

export const CACHE_TTL = {
  QUOTE: 30_000,        // 30s
  CHART_INTRADAY: 5 * 60_000,  // 5 min
  CHART_DAILY: 6 * 60 * 60_000, // 6h
  NEWS: 10 * 60_000,    // 10 min
  COMPANY: 60 * 60_000, // 1h
  INDICES: 30_000,      // 30s
  SEARCH: 60_000,       // 1 min
}
