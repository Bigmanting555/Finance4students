import NewsFeed from '@/components/dashboard/NewsFeed'
import { Newspaper } from 'lucide-react'

export const metadata = {
  title: 'Financial News — Finance4Students',
  description: 'Latest financial news and market updates.',
}

export default function NewsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-accent-blue/10 rounded-xl flex items-center justify-center">
          <Newspaper size={20} className="text-accent-blue" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Financial News</h1>
          <p className="text-sm text-text-muted">Latest market news and analysis</p>
        </div>
      </div>
      <NewsFeed limit={20} showViewAll={false} />
    </div>
  )
}
