import { clsx } from 'clsx'
import { CHART_RANGES, type ChartRange } from '@/lib/utils/constants'

interface Props {
  value: ChartRange
  onChange: (range: ChartRange) => void
}

export default function ChartRangeSelector({ value, onChange }: Props) {
  return (
    <div className="flex gap-1">
      {CHART_RANGES.map(range => (
        <button
          key={range}
          onClick={() => onChange(range)}
          className={clsx(
            'px-2.5 py-1 text-xs font-mono font-semibold rounded transition-colors',
            value === range
              ? 'bg-accent-blue text-white'
              : 'text-text-muted hover:text-text-primary hover:bg-surface-2'
          )}
        >
          {range}
        </button>
      ))}
    </div>
  )
}
