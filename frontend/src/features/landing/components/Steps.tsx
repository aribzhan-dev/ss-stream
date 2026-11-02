import { useTranslation } from 'react-i18next'

import { SectionHeading } from './SectionHeading'

interface Step {
  title: string
  text: string
}

export function Steps() {
  const { t } = useTranslation()
  const steps = t('steps.items', { returnObjects: true }) as Step[]

  return (
    <section id="steps" className="bg-surface-2/60 py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow={t('steps.eyebrow')} title={t('steps.title')} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title} className="relative rounded-2xl border border-border bg-surface p-6">
              <span className="text-4xl font-extrabold text-brand-500/25">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-bold">{step.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
