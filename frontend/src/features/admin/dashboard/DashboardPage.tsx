import { ArrowRight, Boxes, CalendarDays, Inbox, Sparkles, Tags, Wrench, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import type { Lead } from '@/shared/api/types'
import { buttonClasses, EmptyState, LoadingState } from '@/shared/ui'

import { useLeads, useStats } from '../api'
import { LeadDetailsModal } from '../leads/LeadDetailsModal'
import { LeadsTable } from '../leads/LeadsTable'
import { useWhatsApp } from '../leads/useWhatsApp'
import { PageHeader } from '../components/PageHeader'

const RECENT_LEADS = 5

function StatCard({ label, value, icon: Icon, accent = false }: { label: string; value?: number; icon: LucideIcon; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className={`grid size-9 place-items-center rounded-xl ${accent ? 'bg-brand-600 text-white' : 'bg-surface-2 text-muted'}`}>
          <Icon className="size-4" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold">{value ?? '—'}</p>
    </div>
  )
}

export default function DashboardPage() {
  const stats = useStats()
  const recent = useLeads({ page: 1, size: RECENT_LEADS })
  const whatsApp = useWhatsApp()
  const [viewing, setViewing] = useState<Lead | null>(null)

  return (
    <>
      <PageHeader title="Обзор" description="Ключевые показатели и последние заявки" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Новые заявки" value={stats.data?.leads_new} icon={Sparkles} accent />
        <StatCard label="Заявок за 7 дней" value={stats.data?.leads_last_7_days} icon={CalendarDays} />
        <StatCard label="Всего заявок" value={stats.data?.leads_total} icon={Inbox} />
        <StatCard label="Систем" value={stats.data?.products} icon={Boxes} />
        <StatCard label="Тарифов" value={stats.data?.plans} icon={Tags} />
        <StatCard label="Услуг" value={stats.data?.offerings} icon={Wrench} />
      </div>

      <div className="mt-10 mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Последние заявки</h2>
        <Link to="/admin/leads" className={buttonClasses('ghost', 'sm')}>
          Все заявки
          <ArrowRight className="size-4" />
        </Link>
      </div>
      {recent.isPending ? (
        <LoadingState />
      ) : recent.data?.items.length ? (
        <LeadsTable leads={recent.data.items} onView={setViewing} onWhatsApp={whatsApp.openChat} />
      ) : (
        <EmptyState title="Заявок пока нет" />
      )}
      <LeadDetailsModal lead={viewing} onClose={() => setViewing(null)} />
    </>
  )
}
