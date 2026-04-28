'use client'

import useSWR from 'swr'
import type { NewsArticle } from '@/types/news'
import { formatRelativeTime } from '@/lib/utils/formatters'
import { getMockNews } from '@/lib/data/mockNews'
import { ExternalLink, Newspaper } from 'lucide-react'
import { NewsItemSkeleton } from '@/components/ui/LoadingSkeleton'

const fetcher = (url: string) => fetch(url).then(r => r.json())

interface Props {
  symbol: string
}

export default function StockNewsPanel({ symbol }: Props) {
  const { data, isLoading } = useSWR<NewsArticle[]>(
    `/api/news?symbol=${symbol}`,
    fetcher,
    { fallbackData: getMockNews(symbol) }
  )

  const articles = (data ?? getMockNews(symbol)).slice(0, 8)

  return (
    <div className="bg-surface border border-border rounded-xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="text-sm font-semibold text-text-primary">Related News</h3>
      </div>
      <div className="divide-y divide-border">
        {isLoading && !data
          ? Array.from({ length: 4 }).map((_, i) => <NewsItemSkeleton key={i} />)
          : articles.map(article => (
            <article key={article.id} className="p-3 hover:bg-surface-2 transition-colors">
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sm text-text-primary hover:text-accent-blue transition-colors line-clamp-2 block"
              >
                {article.headline}
              </a>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-xs text-text-muted">{article.source}</span>
                <span className="text-xs text-border">•</span>
                <span className="text-xs text-text-muted">{formatRelativeTime(article.datetime)}</span>
              </div>
            </article>
          ))}
      </div>
    </div>
  )
}
