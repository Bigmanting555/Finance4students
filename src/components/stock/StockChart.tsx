'use client'

import { useState, useMemo } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useChartData } from '@/lib/hooks/useChartData'
import type { ChartRange } from '@/lib/utils/constants'
import ChartRangeSelector from './ChartRangeSelector'
import { ChartSkeleton } from '@/components/ui/LoadingSkeleton'
import { formatCurrency } from '@/lib/utils/formatters'
import { chartColor } from '@/lib/utils/colors'

interface Props {
  symbol: string
  initialChange?: number
}

interface TooltipPayload {
  payload?: {
    close?: number
    date?: string
  }
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: TooltipPayload[]; label?: string }) {
  if (!active || !payload?.[0]?.payload) return null
  const d = payload[0].payload
  return (
    <div className="bg-surface border border-border rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="font-mono font-semibold text-text-primary">{formatCurrency(d.close ?? 0)}</p>
    </div>
  )
}

export default function StockChart({ symbol, initialChange = 0 }: Props) {
  const [range, setRange] = useState<ChartRange>('1M')
  const { data, isLoading } = useChartData(symbol, range)

  const change = useMemo(() => {
    if (data.length < 2) return initialChange
    return data[data.length - 1].close - data[0].close
  }, [data, initialChange])

  const color = chartColor(change)
  const gradientId = change >= 0 ? 'chartGradientGreen' : 'chartGradientRed'

  if (isLoading) return <ChartSkeleton />

  return (
    <div className="bg-surface border border-border rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-text-primary">Price History</h3>
        <ChartRangeSelector value={range} onChange={setRange} />
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="chartGradientGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4aa" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00d4aa" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="chartGradientRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
            tickFormatter={v => {
              const d = new Date(v)
              return range === '1D'
                ? d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
                : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
            }}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={v => `$${v.toFixed(0)}`}
            domain={['auto', 'auto']}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="close"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            dot={false}
            activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
