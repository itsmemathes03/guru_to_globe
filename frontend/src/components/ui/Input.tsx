import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink dark:text-paper/80">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={id}
        className={cn(
          'w-full rounded-radius-md border bg-transparent px-3 py-2 text-sm font-body text-ink dark:text-paper placeholder:text-pencil transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50 focus-visible:border-marker-red',
          error ? 'border-marker-red' : 'border-ink/20 dark:border-paper/20',
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-marker-red">{error}</p>}
    </div>
  ),
)

Input.displayName = 'Input'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink dark:text-paper/80">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        className={cn(
          'w-full rounded-radius-md border bg-transparent px-3 py-2 text-sm font-body text-ink dark:text-paper placeholder:text-pencil transition-colors duration-150 resize-y min-h-[80px]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50 focus-visible:border-marker-red',
          error ? 'border-marker-red' : 'border-ink/20 dark:border-paper/20',
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-marker-red">{error}</p>}
    </div>
  ),
)

Textarea.displayName = 'Textarea'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, options, placeholder, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-ink dark:text-paper/80">
          {label}
        </label>
      )}
      <select
        ref={ref}
        id={id}
        aria-label={!id && label ? label : undefined}
        className={cn(
          'w-full rounded-radius-md border bg-transparent px-3 py-2 text-sm font-body text-ink dark:text-paper transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marker-red/50 focus-visible:border-marker-red',
          error ? 'border-marker-red' : 'border-ink/20 dark:border-paper/20',
          className,
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="dark:bg-ink">
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-marker-red">{error}</p>}
    </div>
  ),
)

Select.displayName = 'Select'
