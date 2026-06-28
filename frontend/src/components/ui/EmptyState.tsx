import { cn } from '@/lib/utils'
import { FileQuestion } from 'lucide-react'

interface EmptyStateProps {
  title: string
  message: string
  icon?: React.ReactNode
  action?: React.ReactNode
  className?: string
}

export function EmptyState({ title, message, icon, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 px-4 text-center', className)}>
      <div className="mb-4 text-pencil/40 dark:text-paper/20">
        {icon || <FileQuestion size={48} />}
      </div>
      <h3 className="text-lg font-display font-semibold text-ink dark:text-paper mb-1">{title}</h3>
      <p className="text-sm text-pencil dark:text-pencil max-w-sm mb-4">{message}</p>
      {action}
    </div>
  )
}
