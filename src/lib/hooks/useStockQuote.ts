'use client'

import useSWR from 'swr'
import type { StockQuote } from '@/types/stock'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useStockQuote(symbol: string | null) {
  const { data, error, isLoading } = useSWR<StockQuote>(
    symbol ? `/api/quote?symbol=${symbol}` : null,
    fetcher,
    { refreshInterval: 30_000 }
  )
  return { quote: data, error, isLoading }
}

