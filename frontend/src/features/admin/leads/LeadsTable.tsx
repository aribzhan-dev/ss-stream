import { Eye, Send, Trash2 } from 'lucide-react'

import type { Lead, LeadStatus } from '@/shared/api/types'
import { cn } from '@/shared/lib/cn'
import { formatDateTime } from '@/shared/lib/format'
import { Badge, TONE_CLASSES, WhatsAppIcon } from '@/shared/ui'

import { LEAD_STATUSES, statusMeta } from './leadStatus'

const ACTION_BUTTON = 'grid size-8 place-items-center rounded-lg text-muted transition-colors'

interface LeadsTableProps {
  leads: Lead[]
  onView: (lead: Lead) => void
  onWhatsApp: (lead: Lead) => void
  onStatusChange?: (lead: Lead, status: LeadStatus) => void
  onDelete?: (lead: Lead) => void
}

export function LeadsTable({ leads, onView, onWhatsApp, onStatusChange, onDelete }: LeadsTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-border text-xs text-muted uppercase">
          <tr>
            <th className="px-5 py-3 font-semibold">Клиент</th>
            <th className="px-5 py-3 font-semibold">Тариф и комментарий</th>
            <th className="px-5 py-3 font-semibold">Дата</th>
            <th className="px-5 py-3 font-semibold">Статус</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {leads.map((lead) => (
            <tr key={lead.id} className="align-top transition-colors hover:bg-surface-2/60">
              <td className="px-5 py-4">
                <p className="font-semibold">{lead.name}</p>
                <a href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`} className="text-brand-600 hover:underline dark:text-brand-400">
                  {lead.phone}
                </a>
                {lead.company && <p className="text-xs text-muted">{lead.company}</p>}
              </td>
              <td className="max-w-xs px-5 py-4">
                {lead.plan_name ? <Badge tone="blue">{lead.plan_name}</Badge> : <span className="text-muted">—</span>}
                {lead.message && <p className="mt-1.5 line-clamp-3 text-xs text-muted">{lead.message}</p>}
              </td>
              <td className="px-5 py-4 whitespace-nowrap text-muted">
                {formatDateTime(lead.created_at)}
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <span className="font-bold uppercase">{lead.language}</span>
                  <Send
                    className={cn('size-3.5', lead.is_telegram_sent ? 'text-emerald-500' : 'text-muted/50')}
                    aria-label={lead.is_telegram_sent ? 'Отправлено в Telegram' : 'Не отправлено в Telegram'}
                  />
                </div>
              </td>
              <td className="px-5 py-4">
                {onStatusChange ? (
                  <select
                    value={lead.status}
                    onChange={(event) => onStatusChange(lead, event.target.value as LeadStatus)}
                    aria-label="Статус заявки"
                    className={cn(
                      'cursor-pointer rounded-full border-0 py-1.5 pr-7 pl-3 text-xs font-bold',
                      'focus:ring-2 focus:ring-brand-500/40 focus:outline-none',
                      TONE_CLASSES[statusMeta(lead.status).tone],
                    )}
                  >
                    {LEAD_STATUSES.map((status) => (
                      <option key={status.value} value={status.value} className="bg-surface text-fg">
                        {status.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Badge dot tone={statusMeta(lead.status).tone}>{statusMeta(lead.status).label}</Badge>
                )}
              </td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-1">
                  <button
                    type="button"
                    onClick={() => onView(lead)}
                    aria-label="Открыть заявку"
                    title="Открыть заявку"
                    className={cn(ACTION_BUTTON, 'hover:bg-brand-500/10 hover:text-brand-500')}
                  >
                    <Eye className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onWhatsApp(lead)}
                    aria-label="Написать в WhatsApp"
                    title="Написать в WhatsApp"
                    className={cn(ACTION_BUTTON, 'hover:bg-[#25D366]/10 hover:text-[#25D366]')}
                  >
                    <WhatsAppIcon />
                  </button>
                  {onDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(lead)}
                      aria-label="Удалить заявку"
                      title="Удалить заявку"
                      className={cn(ACTION_BUTTON, 'hover:bg-red-500/10 hover:text-red-500')}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
