import { LESSONS } from '@/lib/data/learnContent'
import LessonCard from '@/components/learn/LessonCard'
import { BookOpen } from 'lucide-react'

export const metadata = {
  title: 'Learn Investing — Finance4Students',
  description: 'Free investing education for students. Learn about stocks, ETFs, P/E ratios, and more.',
}

const CATEGORIES = Array.from(new Set(LESSONS.map(l => l.category)))

export default function LearnPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent-green/5 to-transparent border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-accent-green/10 rounded-xl flex items-center justify-center">
            <BookOpen size={20} className="text-accent-green" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Learn to Invest</h1>
        </div>
        <p className="text-text-muted max-w-2xl">
          Free, no-jargon financial education designed for students and beginners. Master the fundamentals before you invest a single dollar.
        </p>
        <div className="flex items-center gap-4 mt-4 text-sm text-text-muted">
          <span className="flex items-center gap-1">📚 {LESSONS.length} lessons</span>
          <span className="flex items-center gap-1">⏱️ ~{LESSONS.reduce((a, l) => a + l.readingTime, 0)} min total</span>
          <span className="flex items-center gap-1">🆓 Always free</span>
        </div>
      </div>

      {/* Lessons by category */}
      {CATEGORIES.map(category => (
        <section key={category}>
          <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <span className="w-1 h-5 bg-accent-green rounded-full" />
            {category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {LESSONS.filter(l => l.category === category).map(lesson => (
              <LessonCard key={lesson.slug} lesson={lesson} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
