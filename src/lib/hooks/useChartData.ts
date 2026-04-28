'use client'

import useSWR from 'swr'
import type { ChartDataPoint } from '@/types/stock'
import type { ChartRange } from '@/lib/utils/constants'

const fetcher = (url: string) => fetch(url).then(r => r.json())

export function useChartData(symbol: string, range: ChartRange) {
  const { data, error, isLoading } = useSWR<ChartDataPoint[]>(
    `/api/chart?symbol=${symbol}&range=${range}`,
    fetcher,
    { revalidateOnFocus: false }
  )
  return { data: data ?? [], error, isLoading }
}
