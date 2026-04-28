import type { SearchResult } from '@/types/stock'
import { TrendingUp } from 'lucide-react'

interface Props {
  results: SearchResult[]
  onSelect: (symbol: string) => void
}

export default function SearchResults({ results, onSelect }: Props) {
  if (results.length === 0) return null

  return (
    <div className="absolute top-full mt-1 left-0 right-0 bg-surface border border-border rounded-xl shadow-2xl shadow-black/50 z-50 overflow-hidden">
      {results.map(r => (
        <button
          key={r.symbol}
          onClick={() => onSelect(r.symbol)}
          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-surface-2 transition-colors text-left"
        >
          <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0">
            <TrendingUp size={14} className="text-accent-blue" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold text-sm text-text-primary">{r.symbol}</span>
              {r.type && (
                <span className="text-xs text-text-muted bg-surface-2 px-1.5 py-0.5 rounded">{r.type}</span>
              )}
            </div>
            <p className="text-xs text-text-muted truncate">{r.name}</p>
          </div>
        </button>
      ))}
    </div>
  )
}
