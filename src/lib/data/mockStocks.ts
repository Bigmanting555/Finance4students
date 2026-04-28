import type { StockQuote, CompanyProfile, MarketIndex } from '@/types/stock'

export const MOCK_STOCKS: StockQuote[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 189.30, change: 2.15, changePercent: 1.15, high: 191.05, low: 186.80, open: 187.50, previousClose: 187.15, volume: 52_340_000, marketCap: 2_930_000_000_000, pe: 29.4, week52High: 199.62, week52Low: 164.08, isMock: true },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.20, change: 5.40, changePercent: 1.32, high: 417.80, low: 410.30, open: 411.00, previousClose: 409.80, volume: 18_920_000, marketCap: 3_085_000_000_000, pe: 36.1, week52High: 430.82, week52Low: 309.45, isMock: true },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 174.50, change: -1.20, changePercent: -0.68, high: 176.30, low: 173.10, open: 175.80, previousClose: 175.70, volume: 21_450_000, marketCap: 2_177_000_000_000, pe: 27.3, week52High: 193.31, week52Low: 130.67, isMock: true },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 185.40, change: 3.20, changePercent: 1.76, high: 187.00, low: 182.50, open: 183.00, previousClose: 182.20, volume: 31_200_000, marketCap: 1_931_000_000_000, pe: 48.2, week52High: 201.20, week52Low: 118.35, isMock: true },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.40, change: 22.30, changePercent: 2.62, high: 882.00, low: 855.10, open: 857.00, previousClose: 853.10, volume: 41_700_000, marketCap: 2_155_000_000_000, pe: 68.9, week52High: 974.00, week52Low: 394.00, isMock: true },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.20, change: -8.40, changePercent: -3.31, high: 255.00, low: 242.10, open: 253.00, previousClose: 253.60, volume: 95_300_000, marketCap: 780_000_000_000, pe: 61.3, week52High: 299.29, week52Low: 138.80, isMock: true },
  { symbol: 'META', name: 'Meta Platforms Inc.', price: 492.10, change: 7.80, changePercent: 1.61, high: 495.00, low: 487.30, open: 488.00, previousClose: 484.30, volume: 14_500_000, marketCap: 1_253_000_000_000, pe: 24.8, week52High: 531.49, week52Low: 274.38, isMock: true },
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF', price: 527.80, change: 4.20, changePercent: 0.80, high: 529.50, low: 524.30, open: 525.00, previousClose: 523.60, volume: 68_200_000, marketCap: 0, pe: 22.1, week52High: 565.16, week52Low: 411.34, isMock: true },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', price: 449.60, change: 5.10, changePercent: 1.15, high: 452.00, low: 445.80, open: 446.00, previousClose: 444.50, volume: 42_100_000, marketCap: 0, pe: 31.4, week52High: 503.52, week52Low: 342.06, isMock: true },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 198.70, change: 1.30, changePercent: 0.66, high: 200.10, low: 197.00, open: 197.80, previousClose: 197.40, volume: 9_800_000, marketCap: 572_000_000_000, pe: 11.9, week52High: 220.82, week52Low: 135.19, isMock: true },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 147.20, change: -0.80, changePercent: -0.54, high: 148.50, low: 146.80, open: 148.00, previousClose: 148.00, volume: 7_200_000, marketCap: 355_000_000_000, pe: 10.3, week52High: 173.80, week52Low: 143.13, isMock: true },
  { symbol: 'V', name: 'Visa Inc.', price: 276.40, change: 2.10, changePercent: 0.77, high: 278.00, low: 274.50, open: 275.00, previousClose: 274.30, volume: 5_900_000, marketCap: 568_000_000_000, pe: 30.2, week52High: 290.96, week52Low: 218.88, isMock: true },
  { symbol: 'WMT', name: 'Walmart Inc.', price: 68.40, change: 0.60, changePercent: 0.89, high: 69.00, low: 67.90, open: 68.00, previousClose: 67.80, volume: 15_400_000, marketCap: 549_000_000_000, pe: 31.5, week52High: 83.93, week52Low: 48.63, isMock: true },
  { symbol: 'XOM', name: 'Exxon Mobil Corp.', price: 118.90, change: -1.50, changePercent: -1.25, high: 120.80, low: 118.20, open: 120.50, previousClose: 120.40, volume: 14_100_000, marketCap: 470_000_000_000, pe: 14.2, week52High: 123.75, week52Low: 95.77, isMock: true },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 389.50, change: 1.80, changePercent: 0.46, high: 391.00, low: 387.80, open: 388.00, previousClose: 387.70, volume: 3_200_000, marketCap: 855_000_000_000, pe: 8.9, week52High: 411.84, week52Low: 317.12, isMock: true },
]

export const MOCK_PROFILES: Record<string, CompanyProfile> = {
  AAPL: { symbol: 'AAPL', name: 'Apple Inc.', exchange: 'NASDAQ', industry: 'Technology', sector: 'Consumer Electronics', website: 'https://apple.com', country: 'US', currency: 'USD', employees: 164000, marketCap: 2_930_000_000_000, isMock: true },
  MSFT: { symbol: 'MSFT', name: 'Microsoft Corp.', exchange: 'NASDAQ', industry: 'Technology', sector: 'Software', website: 'https://microsoft.com', country: 'US', currency: 'USD', employees: 221000, marketCap: 3_085_000_000_000, isMock: true },
  GOOGL: { symbol: 'GOOGL', name: 'Alphabet Inc.', exchange: 'NASDAQ', industry: 'Technology', sector: 'Internet Content', website: 'https://abc.xyz', country: 'US', currency: 'USD', employees: 182000, marketCap: 2_177_000_000_000, isMock: true },
  AMZN: { symbol: 'AMZN', name: 'Amazon.com Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical', sector: 'Internet Retail', website: 'https://amazon.com', country: 'US', currency: 'USD', employees: 1540000, marketCap: 1_931_000_000_000, isMock: true },
  NVDA: { symbol: 'NVDA', name: 'NVIDIA Corp.', exchange: 'NASDAQ', industry: 'Technology', sector: 'Semiconductors', website: 'https://nvidia.com', country: 'US', currency: 'USD', employees: 29600, marketCap: 2_155_000_000_000, isMock: true },
  TSLA: { symbol: 'TSLA', name: 'Tesla Inc.', exchange: 'NASDAQ', industry: 'Consumer Cyclical', sector: 'Auto Manufacturers', website: 'https://tesla.com', country: 'US', currency: 'USD', employees: 140000, marketCap: 780_000_000_000, isMock: true },
  META: { symbol: 'META', name: 'Meta Platforms Inc.', exchange: 'NASDAQ', industry: 'Technology', sector: 'Internet Content', website: 'https://meta.com', country: 'US', currency: 'USD', employees: 86482, marketCap: 1_253_000_000_000, isMock: true },
}

export const MOCK_INDICES: MarketIndex[] = [
  { symbol: '^GSPC', name: 'S&P 500', price: 5243.77, change: 28.40, changePercent: 0.54, isMock: true },
  { symbol: '^IXIC', name: 'NASDAQ', price: 16421.71, change: 162.30, changePercent: 1.00, isMock: true },
  { symbol: '^DJI', name: 'Dow Jones', price: 39069.11, change: -22.06, changePercent: -0.06, isMock: true },
  { symbol: '^RUT', name: 'Russell 2000', price: 2067.44, change: 14.20, changePercent: 0.69, isMock: true },
]

export function getMockStock(symbol: string): StockQuote {
  const found = MOCK_STOCKS.find(s => s.symbol === symbol.toUpperCase())
  if (found) return found
  return {
    symbol: symbol.toUpperCase(),
    name: `${symbol.toUpperCase()} Corp.`,
    price: 100.00,
    change: 0,
    changePercent: 0,
    high: 102.00,
    low: 98.00,
    open: 100.00,
    previousClose: 100.00,
    volume: 1_000_000,
    isMock: true,
  }
}

export function getMockProfile(symbol: string): CompanyProfile {
  return MOCK_PROFILES[symbol.toUpperCase()] ?? {
    symbol: symbol.toUpperCase(),
    name: `${symbol.toUpperCase()} Corporation`,
    exchange: 'NYSE',
    industry: 'Technology',
    country: 'US',
    currency: 'USD',
    isMock: true,
  }
}
