import { useTranslation } from 'react-i18next'

import type { Offering, OfferingPrice } from '@/shared/api/types'
import { useLanguage } from '@/shared/i18n'
import { formatMoney } from '@/shared/lib/format'

import { SectionHeading } from './SectionHeading'

function PriceValue({ price }: { price: OfferingPrice }) {
  const { t } = useTranslation()
  if (price.price === null) return <span className="font-semibold text-muted">{t('services.negotiable')}</span>
  return (
    <span className="font-bold whitespace-nowrap">
      {price.is_starting_price && <span className="mr-1 font-normal text-muted">{t('services.from')}</span>}
      {formatMoney(price.price)}
      <span className="ml-1 font-normal text-muted">{t(`services.unit.${price.unit}`)}</span>
    </span>
  )
}

export function Services({ offerings }: { offerings: Offering[] }) {
  const { t } = useTranslation()
  const { l } = useLanguage()
  if (offerings.length === 0) return null

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading eyebrow={t('services.eyebrow')} title={t('services.title')} subtitle={t('services.subtitle')} />
      <div className="grid gap-6 lg:grid-cols-2">
        {offerings.map((offering) => (
          <article key={offering.id} className="rounded-3xl border border-border bg-surface p-7">
            <h3 className="text-xl font-bold">{l(offering.title)}</h3>
            {l(offering.description) && <p className="mt-1.5 text-sm text-muted">{l(offering.description)}</p>}
            <ul className="mt-6 divide-y divide-border">
              {offering.prices.map((price, index) => (
                <li key={price.id ?? index} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <span>{l(price.label)}</span>
                  <PriceValue price={price} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
