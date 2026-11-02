import { Inbox, LoaderCircle } from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from './Button'

export function Spinner({ className = 'size-6' }: { className?: string }) {
  return <LoaderCircle className={`${className} animate-spin text-brand-500`} />
}

export function LoadingState() {
  return (
    <div className="flex justify-center py-16">
      <Spinner />
    </div>
  )
}

export function ErrorState({ message, onRetry, retryLabel }: { message: string; onRetry: () => void; retryLabel: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center text-sm text-muted">
      <p>{message}</p>
      <Button variant="secondary" size="sm" onClick={onRetry}>
        {retryLabel}
      </Button>
    </div>
  )
}

export function EmptyState({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-16 text-center">
      <Inbox className="size-8 text-muted" />
      <p className="text-sm text-muted">{title}</p>
      {action}
    </div>
  )
}
