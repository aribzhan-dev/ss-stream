import type { LeadStatus } from '@/shared/api/types'
import type { Tone } from '@/shared/ui'

export const LEAD_STATUSES: { value: LeadStatus; label: string; tone: Tone }[] = [
  { value: 'new', label: 'Новая', tone: 'blue' },
  { value: 'in_progress', label: 'В работе', tone: 'amber' },
  { value: 'done', label: 'Закрыта', tone: 'green' },
  { value: 'rejected', label: 'Отказ', tone: 'red' },
]

export const statusMeta = (status: LeadStatus) => LEAD_STATUSES.find((item) => item.value === status)!
