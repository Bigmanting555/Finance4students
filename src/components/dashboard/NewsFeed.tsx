'use client'

import Link from 'next/link'
import useSWR from 'swr'
import type { NewsArticle } from '@/types/news'
import { formatRelativeTime } from '@/lib/utils/formatters'
import { MOCK_NEWS } from '@/lib/data/mockNews'
import { ExternalLink, Newspaper } from 'lucide-react'
import { NewsItemSkeleton } from '@/components/ui/LoadingSkeleton'

const fetcher = (url: string) => fetch(url).then(r => r.json())

interface Props {
  limit?: number
  showViewAll?: boolean
}

export default function NewsFeed({ limit = 6, showViewAll = true }: Props) {
  const { data, isLoading } = useSWR<NewsArticle[]>('/api/news', fetcher, {
    fallbackData: MOCK_NEWS,
  })

  const articles = (data ?? MOCK_NEWS).slice(0, limit)

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Latest News</h2>
        {showViewAll && (
          <Link href="/news" className="text-sm text-accent-blue hover:underline">View all</Link>
        )}
      </div>
      <div className="bg-surface border border-border rounded-xl overflow-hidden divide-y divide-border">
        {isLoading && !data
          ? Array.from({ length: limit }).map((_, i) => <NewsItemSkeleton key={i} />)
          : articles.map(article => (
            <article key={article.id} className="p-4 hover:bg-surface-2 transition-colors">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-surface-2 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Newspaper size={14} className="text-text-muted" />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-sm text-text-primary hover:text-accent-blue transition-colors line-clamp-2 block"
                  >
                    {article.headline}
                  </a>
                  <p className="text-xs text-text-muted mt-1 line-clamp-2">{article.summary}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs font-medium text-text-muted">{article.source}</span>
                    <span className="text-xs text-border">•</span>
                    <span className="text-xs text-text-muted">{formatRelativeTime(article.datetime)}</span>
                    {article.url !== '#' && (
                      <ExternalLink size={10} className="text-text-muted ml-auto" />
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  )
}
