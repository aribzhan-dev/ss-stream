import { Check, Pencil, Trash2 } from 'lucide-react'

import type { Plan } from '@/shared/api/types'
import { formatMoney } from '@/shared/lib/format'
import { Badge, Button } from '@/shared/ui'

const PERIOD_LABEL = { month: '/ мес', year: '/ год', one_time: '' } as const

interface PlanCardProps {
  plan: Plan
  onEdit: () => void
  onDelete: () => void
}

export function PlanCard({ plan, onEdit, onDelete }: PlanCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-border bg-surface p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">{plan.name.ru}</h3>
          <p className="text-sm text-muted">{plan.name.kk}</p>
        </div>
        <Badge tone="blue">{plan.code}</Badge>
      </div>

      <div className="mt-4">
        {plan.final_price === null ? (
          <p className="text-2xl font-extrabold">Договорная</p>
        ) : (
          <p className="text-2xl font-extrabold">
            {formatMoney(plan.final_price)}
            <span className="ml-1 text-sm font-medium text-muted">{PERIOD_LABEL[plan.billing_period]}</span>
            {plan.discount_percent > 0 && (
              <span className="ml-2 text-sm font-medium text-muted line-through">{formatMoney(plan.price!)}</span>
            )}
          </p>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge dot tone={plan.is_active ? 'green' : 'gray'}>{plan.is_active ? 'Активен' : 'Неактивен'}</Badge>
        <Badge dot tone={plan.is_visible ? 'green' : 'gray'}>{plan.is_visible ? 'На сайте' : 'Скрыт'}</Badge>
        {plan.is_popular && <Badge dot tone="blue">Популярный</Badge>}
        {plan.discount_percent > 0 && <Badge tone="amber">−{plan.discount_percent}%</Badge>}
      </div>

      <ul className="mt-4 flex flex-1 flex-col gap-2">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex gap-2 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-500" />
            {feature.ru}
          </li>
        ))}
      </ul>
      {plan.note.ru && <p className="mt-3 text-xs text-muted">{plan.note.ru}</p>}
      <p className="mt-3 text-xs text-muted">
        {plan.leads_count ? `Заявок на тариф: ${plan.leads_count}` : 'Заявок пока нет'}
      </p>

      <div className="mt-5 flex gap-2">
        <Button size="sm" variant="secondary" onClick={onEdit}>
          <Pencil className="size-3.5" />
          Изменить
        </Button>
        <Button size="sm" variant="ghost" className="hover:text-red-500" onClick={onDelete}>
          <Trash2 className="size-3.5" />
          Удалить
        </Button>
      </div>
    </article>
  )
}
