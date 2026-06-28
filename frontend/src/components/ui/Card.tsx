import { type HTMLAttributes, forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'variant'> {
  variant?: 'default' | 'dossier' | 'index-card' | 'glass' | 'gradient-border'
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => (
    <motion.div
      ref={ref}
      whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(27, 42, 74, 0.12)' }}
      transition={{ type: 'spring' as const, stiffness: 300, damping: 20 }}
      className={cn(
        'rounded-radius-lg bg-white dark:bg-chalkboard',
        variant === 'default' && 'shadow-card',
        variant === 'dossier' && 'shadow-dossier border border-ink/5 dark:border-paper/10',
        variant === 'index-card' && 'shadow-card border border-ink/10 dark:border-paper/10',
        variant === 'glass' && 'bg-glass-card shadow-card',
        variant === 'gradient-border' && 'gradient-border shadow-card bg-white dark:bg-chalkboard',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  ),
)

Card.displayName = 'Card'

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 pt-5 pb-3', className)} {...props} />
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 py-3', className)} {...props} />
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('px-5 pb-5 pt-3 border-t border-ink/5 dark:border-paper/10', className)} {...props} />
}
