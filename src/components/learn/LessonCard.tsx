import Link from 'next/link'
import type { LessonMeta } from '@/lib/data/learnContent'
import { Clock, ChevronRight } from 'lucide-react'
import { clsx } from 'clsx'

const difficultyColor: Record<string, string> = {
  Beginner: 'bg-accent-green/10 text-accent-green',
  Intermediate: 'bg-accent-blue/10 text-accent-blue',
}

interface Props {
  lesson: LessonMeta
}

export default function LessonCard({ lesson }: Props) {
  return (
    <Link
      href={`/learn/${lesson.slug}`}
      className="flex flex-col bg-surface border border-border rounded-xl p-5 hover:border-accent-green/40 transition-all group"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="text-3xl">{lesson.icon}</span>
        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0', difficultyColor[lesson.difficulty])}>
          {lesson.difficulty}
        </span>
      </div>
      <h3 className="font-semibold text-text-primary group-hover:text-accent-green transition-colors mb-2">
        {lesson.title}
      </h3>
      <p className="text-sm text-text-muted flex-1 line-clamp-3">{lesson.excerpt}</p>
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-text-muted">
          <Clock size={12} />
          <span>{lesson.readingTime} min read</span>
        </div>
        <span className="text-xs text-text-muted group-hover:text-accent-green transition-colors flex items-center gap-0.5">
          Read <ChevronRight size={12} />
        </span>
      </div>
    </Link>
  )
}
