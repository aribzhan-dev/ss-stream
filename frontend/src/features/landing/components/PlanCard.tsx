import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import type { PublicPlan } from '@/shared/api/types'
import { useLanguage } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { formatMoney } from '@/shared/lib/format'
import { Badge, Button } from '@/shared/ui'

interface PlanCardProps {
  plan: PublicPlan
  onSelect: (planId: number) => void
}

export function PlanCard({ plan, onSelect }: PlanCardProps) {
  const { t } = useTranslation()
  const { l } = useLanguage()
  const hasDiscount = plan.discount_percent > 0 && plan.price !== null

  return (
    <article
      className={cn(
        'relative flex flex-col rounded-3xl border bg-surface p-7 transition-all hover:-translate-y-1 hover:shadow-xl',
        plan.is_popular ? 'border-brand-500 shadow-lg shadow-brand-600/10 ring-1 ring-brand-500' : 'border-border',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold">{l(plan.name)}</h3>
          {l(plan.subtitle) && <p className="mt-1 text-sm text-muted">{l(plan.subtitle)}</p>}
        </div>
        <div className="flex flex-col items-end gap-1.5">
          {plan.is_popular && <Badge tone="blue">{t('pricing.popular')}</Badge>}
          {hasDiscount && <Badge tone="green">{t('pricing.discount', { percent: plan.discount_percent })}</Badge>}
        </div>
      </div>

      <div className="mt-6 min-h-16">
        {plan.final_price === null ? (
          <p className="text-2xl font-extrabold">{t('pricing.negotiable')}</p>
        ) : (
          <>
            {hasDiscount && <p className="text-sm text-muted line-through">{formatMoney(plan.price!)}</p>}
            <p className="text-4xl font-extrabold tracking-tight">
              {formatMoney(plan.final_price)}
              <span className="ml-1 text-base font-medium text-muted">{t(`pricing.period.${plan.billing_period}`)}</span>
            </p>
          </>
        )}
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-3">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex gap-3 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-brand-500" />
            <span>{l(feature)}</span>
          </li>
        ))}
      </ul>
      {l(plan.note) && <p className="mt-5 text-xs text-muted">{l(plan.note)}</p>}

      <Button
        className="mt-7 w-full"
        variant={plan.is_popular ? 'primary' : 'secondary'}
        onClick={() => onSelect(plan.id)}
      >
        {t('pricing.choose')}
      </Button>
    </article>
  )
}
