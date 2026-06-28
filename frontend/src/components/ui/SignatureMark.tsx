import { cn } from '@/lib/utils'

interface SignatureCheckmarkProps {
  className?: string
  size?: number
  color?: string
}

export function SignatureCheckmark({ className, size = 20, color = '#D6473F' }: SignatureCheckmarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn('inline-block', className)}
      aria-hidden="true"
    >
      <path
        d="M5 13l4 4L19 7"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="signature-checkmark"
      />
    </svg>
  )
}

export function SignatureCircle({ className, size = 20, color = '#D6473F' }: SignatureCheckmarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn('inline-block', className)}
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke={color}
        strokeWidth="2"
        className="signature-circle"
      />
    </svg>
  )
}

interface SignatureStarburstProps {
  className?: string
  size?: number
  color?: string
}

export function SignatureStarburst({ className, size = 24, color = '#C99A2E' }: SignatureStarburstProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={cn('inline-block signature-starburst', className)}
      aria-hidden="true"
    >
      <path
        d="M12 2l1.5 5.5L19 4l-2.5 5.5L22 12l-5.5 2.5L19 20l-5.5-2.5L12 22l-1.5-5.5L5 20l2.5-5.5L2 12l5.5-2.5L5 4l5.5 2.5L12 2z"
        fill={color}
        opacity="0.8"
        stroke={color}
        strokeWidth="0.5"
      />
    </svg>
  )
}

interface SignatureUnderlineProps {
  className?: string
  color?: string
}

export function SignatureUnderline({ className, color = '#D6473F' }: SignatureUnderlineProps) {
  return (
    <svg
      width="100%"
      height="4"
      viewBox="0 0 200 4"
      preserveAspectRatio="none"
      className={cn('absolute bottom-0 left-0', className)}
      aria-hidden="true"
    >
      <path
        d="M0 3h200"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        className="signature-underline"
      />
    </svg>
  )
}
