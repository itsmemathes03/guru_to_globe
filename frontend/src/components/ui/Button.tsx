import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'gold' | 'glass'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size'> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-ocean to-lavender text-white hover:shadow-glow shadow-sm',
  secondary:
    'border border-ink/20 text-ink hover:bg-ink/5 dark:border-paper/20 dark:text-paper dark:hover:bg-paper/5',
  ghost:
    'text-ink hover:bg-ink/5 dark:text-paper dark:hover:bg-paper/5',
  danger:
    'bg-marker-red text-white hover:bg-marker-red/90 shadow-sm',
  gold:
    'bg-honor-gold text-white hover:bg-honor-gold/90 shadow-sm',
  glass:
    'bg-white/40 dark:bg-white/10 backdrop-blur-md border border-white/20 dark:border-white/10 text-ink dark:text-paper shadow-glass hover:bg-white/60 dark:hover:bg-white/15 hover:shadow-lg',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, ...props }, ref) => (
    <motion.button
      ref={ref}
      disabled={disabled || loading}
      whileHover={disabled ? undefined : { scale: 1.03, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring' as const, stiffness: 400, damping: 17 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-radius-md font-body font-medium transition-all duration-200 ease-out',
        'focus-visible:outline-2 focus-visible:outline-ocean focus-visible:outline-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {loading ? (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : null}
      <>{children}</>
    </motion.button>
  ),
)

Button.displayName = 'Button'
