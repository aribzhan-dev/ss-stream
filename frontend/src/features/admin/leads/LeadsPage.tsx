import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { useDeferredValue, useState } from 'react'

import type { Lead, LeadStatus } from '@/shared/api/types'
import { cn } from '@/shared/lib/cn'
import { Button, ConfirmDialog, EmptyState, Input, LoadingState } from '@/shared/ui'

import { useDeleteLead, useLeads, useUpdateLeadStatus } from '../api'
import { PageHeader } from '../components/PageHeader'
import { LEAD_STATUSES } from './leadStatus'
import { LeadDetailsModal } from './LeadDetailsModal'
import { LeadsTable } from './LeadsTable'
import { useWhatsApp } from './useWhatsApp'

const PAGE_SIZE = 20

export default function LeadsPage() {
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<LeadStatus | undefined>()
  const [search, setSearch] = useState('')
  const deferredSearch = useDeferredValue(search.trim())
  const [deleting, setDeleting] = useState<Lead | null>(null)
  const [viewing, setViewing] = useState<Lead | null>(null)
  const whatsApp = useWhatsApp()

  const leads = useLeads({ page, size: PAGE_SIZE, status, search: deferredSearch || undefined })
  const updateStatus = useUpdateLeadStatus()
  const deleteLead = useDeleteLead()
  const totalPages = Math.max(1, Math.ceil((leads.data?.total ?? 0) / PAGE_SIZE))

  const changeStatusFilter = (value: LeadStatus | undefined) => {
    setStatus(value)
    setPage(1)
  }

  return (
    <>
      <PageHeader title="Заявки" description="Все заявки с сайта. Новые также приходят в Telegram-канал." />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1 rounded-2xl border border-border bg-surface p-1">
          {[{ value: undefined, label: 'Все' }, ...LEAD_STATUSES].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => changeStatusFilter(item.value)}
              className={cn(
                'rounded-xl px-3.5 py-1.5 text-sm font-semibold transition-colors',
                status === item.value ? 'bg-brand-600 text-white' : 'text-muted hover:text-fg',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="relative lg:w-72">
          <Search className="pointer-events-none absolute top-3 left-3 size-4 text-muted" />
          <Input
            className="pl-9"
            placeholder="Имя, телефон, компания"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
          />
        </div>
      </div>

      {leads.isPending ? (
        <LoadingState />
      ) : !leads.data?.items.length ? (
        <EmptyState title="Заявок не найдено" />
      ) : (
        <>
          <LeadsTable
            leads={leads.data.items}
            onView={setViewing}
            onWhatsApp={whatsApp.openChat}
            onStatusChange={(lead, next) => updateStatus.mutate({ id: lead.id, status: next })}
            onDelete={setDeleting}
          />
          <div className="mt-4 flex items-center justify-between text-sm text-muted">
            <span>Всего: {leads.data.total}</span>
            <div className="flex items-center gap-2">
              <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Назад">
                <ChevronLeft className="size-4" />
              </Button>
              <span>
                {page} / {totalPages}
              </span>
              <Button size="sm" variant="secondary" disabled={page >= totalPages} onClick={() => setPage(page + 1)} aria-label="Вперёд">
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      <LeadDetailsModal lead={viewing} onClose={() => setViewing(null)} />

      <ConfirmDialog
        open={!!deleting}
        title="Удалить заявку?"
        description={`Заявка от ${deleting?.name ?? ''} будет удалена без возможности восстановления.`}
        isPending={deleteLead.isPending}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && deleteLead.mutate(deleting.id, { onSuccess: () => setDeleting(null) })}
      />
    </>
  )
}
