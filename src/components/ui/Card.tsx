import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className, hover }: CardProps) {
  return (
    <div
      className={clsx(
        'bg-surface border border-border rounded-xl',
        hover && 'hover:border-accent-blue/40 transition-colors cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}
