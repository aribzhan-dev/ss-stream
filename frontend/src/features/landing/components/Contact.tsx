import { Mail, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { LeadForm } from '@/features/leads/LeadForm'
import type { PublicProduct } from '@/shared/api/types'
import { COMPANY } from '@/shared/config'
import { buildWhatsAppUrl } from '@/shared/lib/whatsapp'

const CONTACTS = [
  { icon: Phone, label: COMPANY.phone, href: buildWhatsAppUrl(COMPANY.phone, '') },
  { icon: Mail, label: COMPANY.email, href: `mailto:${COMPANY.email}` },
]

interface ContactProps {
  products: PublicProduct[]
  selectedPlanId: number | null
}

export function Contact({ products, selectedPlanId }: ContactProps) {
  const { t } = useTranslation()

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24">
      <div className="grid overflow-hidden rounded-3xl border border-border bg-surface lg:grid-cols-5">
        <div className="flex flex-col justify-between gap-10 bg-gradient-to-br from-brand-600 to-brand-700 p-8 text-white sm:p-10 lg:col-span-2">
          <div>
            <p className="text-sm font-bold tracking-wider text-white/70 uppercase">{t('lead.eyebrow')}</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight">{t('lead.title')}</h2>
            <p className="mt-4 text-white/80">{t('lead.subtitle')}</p>
          </div>
          <ul className="flex flex-col gap-3">
            {CONTACTS.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith('https:') && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex items-center gap-3 font-medium hover:underline"
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-white/15">
                    <Icon className="size-4" />
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-8 sm:p-10 lg:col-span-3">
          <LeadForm products={products} selectedPlanId={selectedPlanId} />
        </div>
      </div>
    </section>
  )
}
