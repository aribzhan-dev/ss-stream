import { Phone } from 'lucide-react'
import type { ReactNode } from 'react'

import type { Lead } from '@/shared/api/types'
import { formatDateTime } from '@/shared/lib/format'
import { Badge, Button, buttonClasses, Modal, WhatsAppIcon } from '@/shared/ui'

import { statusMeta } from './leadStatus'
import { useWhatsApp } from './useWhatsApp'

const LANGUAGE_LABELS = { kk: 'Казахский', ru: 'Русский' } as const

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-3 sm:gap-4">
      <dt className="text-xs font-semibold text-muted">{label}</dt>
      <dd className="text-sm sm:col-span-2">{children}</dd>
    </div>
  )
}

interface LeadDetailsModalProps {
  lead: Lead | null
  onClose: () => void
}

export function LeadDetailsModal({ lead, onClose }: LeadDetailsModalProps) {
  const whatsApp = useWhatsApp()

  return (
    <Modal
      open={!!lead}
      title={lead ? `Заявка #${lead.id}` : ''}
      onClose={onClose}
      footer={
        lead && (
          <>
            <a href={`tel:${lead.phone.replace(/[^\d+]/g, '')}`} className={buttonClasses('secondary')}>
              <Phone className="size-4" />
              Позвонить
            </a>
            <Button
              variant="whatsapp"
              disabled={!whatsApp.isReady}
              onClick={() => whatsApp.openChat(lead)}
            >
              <WhatsAppIcon />
              <span>
                <span className="max-sm:hidden">Написать в </span>WhatsApp
              </span>
            </Button>
          </>
        )
      }
    >
      {lead && (
        <>
          <dl className="divide-y divide-border">
            <Row label="Клиент">
              <span className="font-semibold">{lead.name}</span>
            </Row>
            <Row label="Телефон">{lead.phone}</Row>
            <Row label="Компания">{lead.company || '—'}</Row>
            <Row label="Тариф">{lead.plan_name ? <Badge tone="blue">{lead.plan_name}</Badge> : '—'}</Row>
            <Row label="Комментарий">
              <p className="whitespace-pre-wrap">{lead.message || '—'}</p>
            </Row>
            <Row label="Статус">
              <Badge dot tone={statusMeta(lead.status).tone}>{statusMeta(lead.status).label}</Badge>
            </Row>
            <Row label="Язык сайта">{LANGUAGE_LABELS[lead.language]}</Row>
            <Row label="Дата">{formatDateTime(lead.created_at)}</Row>
            <Row label="Telegram">{lead.is_telegram_sent ? 'Отправлено в канал' : 'Не отправлено'}</Row>
          </dl>
          {whatsApp.isReady && (
            <div className="mt-4 rounded-xl bg-surface-2 p-4">
              <p className="mb-1.5 text-xs font-semibold text-muted">Сообщение для WhatsApp</p>
              <p className="text-sm whitespace-pre-wrap">{whatsApp.buildMessage(lead)}</p>
            </div>
          )}
        </>
      )}
    </Modal>
  )
}
