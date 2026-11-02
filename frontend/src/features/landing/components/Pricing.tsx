import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import type { PublicProduct } from '@/shared/api/types'
import { useLanguage } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { EmptyState } from '@/shared/ui'

import { PlanCard } from './PlanCard'
import { SectionHeading } from './SectionHeading'

interface PricingProps {
  products: PublicProduct[]
  onSelectPlan: (planId: number) => void
}

export function Pricing({ products, onSelectPlan }: PricingProps) {
  const { t } = useTranslation()
  const { l } = useLanguage()
  const productsWithPlans = products.filter((product) => product.plans.length > 0)
  const [activeId, setActiveId] = useState<number | null>(null)
  const active = productsWithPlans.find((product) => product.id === activeId) ?? productsWithPlans[0]

  return (
    <section id="pricing" className="bg-surface-2/60 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow={t('pricing.eyebrow')} title={t('pricing.title')} subtitle={t('pricing.subtitle')} />

        {!active ? (
          <EmptyState title={t('pricing.empty')} />
        ) : (
          <>
            {productsWithPlans.length > 1 && (
              <div role="tablist" className="mx-auto mb-4 flex w-fit flex-wrap justify-center gap-1 rounded-2xl border border-border bg-surface p-1">
                {productsWithPlans.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    role="tab"
                    aria-selected={product.id === active.id}
                    onClick={() => setActiveId(product.id)}
                    className={cn(
                      'rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors',
                      product.id === active.id ? 'bg-brand-600 text-white shadow' : 'text-muted hover:text-fg',
                    )}
                  >
                    {l(product.name)}
                  </button>
                ))}
              </div>
            )}
            <p className="mx-auto mb-10 max-w-xl text-center text-sm text-muted">{l(active.description)}</p>

            <div
              className={cn(
                'grid gap-6 md:grid-cols-2',
                active.plans.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3',
              )}
            >
              {active.plans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} onSelect={onSelectPlan} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
