import type { ComponentProps, ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'

const CONTROL =
  'w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-fg placeholder:text-muted/70 ' +
  'transition-colors focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15 ' +
  'aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/15'

interface FieldProps {
  label: ReactNode
  error?: string
  hint?: ReactNode
  className?: string
  children: ReactNode
}

export function Field({ label, error, hint, className, children }: FieldProps) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-xs font-semibold text-muted">{label}</span>
      {children}
      {error ? <span className="text-xs text-red-500">{error}</span> : hint && <span className="text-xs text-muted">{hint}</span>}
    </label>
  )
}

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(CONTROL, 'h-11', className)} {...props} />
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea className={cn(CONTROL, 'min-h-24 py-2.5', className)} {...props} />
}

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return <select className={cn(CONTROL, 'h-11 pr-8', className)} {...props} />
}
