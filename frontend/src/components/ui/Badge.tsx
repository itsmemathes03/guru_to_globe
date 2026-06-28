import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'chalkboard' | 'gold' | 'red'
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium font-mono',
        variant === 'default' && 'bg-ink/5 text-ink dark:bg-paper/10 dark:text-paper/80',
        variant === 'chalkboard' && 'bg-chalkboard/10 text-chalkboard dark:bg-chalkboard/30 dark:text-paper/90',
        variant === 'gold' && 'bg-honor-gold/10 text-honor-gold',
        variant === 'red' && 'bg-marker-red/10 text-marker-red',
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export function ResourceTypeTag({ type }: { type: string }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-wider text-pencil dark:text-pencil">
      {type}
    </span>
  )
}
