import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface LoaderProps {
  variant?: 'ring' | 'bounce'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  label?: string
}

const bounceSizes = {
  sm: 'scale-75',
  md: 'scale-100',
  lg: 'scale-125',
}

const ringSizes = {
  sm: { ring: 32, stroke: 3 },
  md: { ring: 48, stroke: 4 },
  lg: { ring: 64, stroke: 5 },
}

export function Loader({ variant = 'bounce', size = 'md', className, label }: LoaderProps) {
  if (variant === 'bounce') {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
        <div className={cn('loader-bounce', bounceSizes[size])} />
        {label && (
          <p className="text-sm font-medium text-ink/60 dark:text-paper/70">
            {label}
            <span className="inline-flex ml-0.5">
              <span className="dot-pulse">.</span>
              <span className="dot-pulse">.</span>
              <span className="dot-pulse">.</span>
            </span>
          </p>
        )}
      </div>
    )
  }

  const { ring, stroke } = ringSizes[size]
  const c = ring / 2
  const r = c - stroke

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3', className)}>
      <svg width={ring} height={ring} className="loader-ring">
        <circle
          cx={c} cy={c} r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-ink/10 dark:text-paper/10"
        />
        <circle
          cx={c} cy={c} r={r}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          className="loader-dash"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
      {label && (
        <p className="text-sm font-medium text-ink/60 dark:text-paper/70">
          {label}
          <span className="inline-flex ml-0.5">
            <span className="dot-pulse">.</span>
            <span className="dot-pulse">.</span>
            <span className="dot-pulse">.</span>
          </span>
        </p>
      )}
    </div>
  )
}

interface FullScreenLoaderProps {
  isLoading: boolean
  label?: string
}

export function FullScreenLoader({ isLoading, label = 'Signing in' }: FullScreenLoaderProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
            className="flex flex-col items-center gap-4 rounded-radius-xl bg-white/80 dark:bg-chalkboard/80 backdrop-blur-xl px-8 py-10 shadow-glass border border-ink/5 dark:border-paper/10"
          >
            <Loader size="lg" />
            <p className="text-sm font-medium text-ink dark:text-paper">
              {label}
              <span className="inline-flex ml-0.5">
                <span className="dot-pulse">.</span>
                <span className="dot-pulse">.</span>
                <span className="dot-pulse">.</span>
              </span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
