import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LESSONS, getLessonBySlug } from '@/lib/data/learnContent'
import { ArrowLeft, Clock, BookOpen, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { clsx } from 'clsx'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return LESSONS.map(l => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getLessonBySlug(params.slug)
  if (!lesson) return { title: 'Lesson Not Found' }
  return {
    title: `${lesson.title} — Finance4Students`,
    description: lesson.excerpt,
  }
}

const difficultyColor: Record<string, string> = {
  Beginner: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  Intermediate: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
}

export default function LessonPage({ params }: Props) {
  const lesson = getLessonBySlug(params.slug)
  if (!lesson) notFound()

  const currentIndex = LESSONS.findIndex(l => l.slug === lesson.slug)
  const prev = currentIndex > 0 ? LESSONS[currentIndex - 1] : null
  const next = currentIndex < LESSONS.length - 1 ? LESSONS[currentIndex + 1] : null

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-muted">
        <Link href="/" className="hover:text-text-primary transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link href="/learn" className="hover:text-text-primary transition-colors">Learn</Link>
        <ChevronRight size={14} />
        <span className="text-text-primary">{lesson.title}</span>
      </div>

      {/* Article header */}
      <div className="bg-surface border border-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">{lesson.icon}</span>
          <div>
            <span className="text-xs text-accent-green font-medium">{lesson.category}</span>
            <h1 className="text-2xl font-bold text-text-primary">{lesson.title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <span className={clsx('text-xs px-2.5 py-1 rounded-full border font-medium', difficultyColor[lesson.difficulty])}>
            {lesson.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <Clock size={12} />
            {lesson.readingTime} min read
          </span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <BookOpen size={12} />
            {lesson.category}
          </span>
        </div>

        <p className="mt-4 text-text-muted">{lesson.excerpt}</p>
      </div>

      {/* Article content */}
      <div
        className="lesson-content bg-surface border border-border rounded-2xl p-6 sm:p-8"
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />

      {/* Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            href={`/learn/${prev.slug}`}
            className="flex items-center gap-3 p-4 bg-surface border border-border rounded-xl hover:border-accent-green/40 transition-colors group"
          >
            <ArrowLeft size={16} className="text-text-muted group-hover:text-accent-green transition-colors flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-text-muted">Previous</div>
              <div className="text-sm font-medium text-text-primary group-hover:text-accent-green transition-colors truncate">{prev.title}</div>
            </div>
          </Link>
        ) : <div />}

        {next && (
          <Link
            href={`/learn/${next.slug}`}
            className="flex items-center justify-end gap-3 p-4 bg-surface border border-border rounded-xl hover:border-accent-green/40 transition-colors group text-right"
          >
            <div className="min-w-0">
              <div className="text-xs text-text-muted">Next</div>
              <div className="text-sm font-medium text-text-primary group-hover:text-accent-green transition-colors truncate">{next.title}</div>
            </div>
            <ChevronRight size={16} className="text-text-muted group-hover:text-accent-green transition-colors flex-shrink-0" />
          </Link>
        )}
      </div>

      {/* Back to all lessons */}
      <div className="text-center">
        <Link href="/learn" className="inline-flex items-center gap-1.5 text-sm text-text-muted hover:text-accent-green transition-colors">
          <BookOpen size={14} />
          View all lessons
        </Link>
      </div>
    </div>
  )
}
