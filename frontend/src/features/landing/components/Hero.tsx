import { ArrowRight, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { buttonClasses } from '@/shared/ui'

const STATS = [
  { value: '120+', key: 'clients' },
  { value: '2', key: 'support' },
  { value: '3–7', key: 'launch' },
] as const

export function Hero() {
  const { t } = useTranslation()

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(37,99,235,0.18),transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)] bg-[size:48px_48px] opacity-50"
      />

      <div className="mx-auto max-w-6xl px-4 pt-20 pb-24 text-center sm:pt-28">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
          <Sparkles className="size-3.5" />
          {t('hero.badge')}
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
          {t('hero.title')}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted text-pretty">{t('hero.subtitle')}</p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#pricing" className={buttonClasses('primary', 'lg')}>
            {t('hero.primary')}
            <ArrowRight className="size-4" />
          </a>
          <a href="#contact" className={buttonClasses('secondary', 'lg')}>
            {t('hero.secondary')}
          </a>
        </div>

        <dl className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.key} className="rounded-2xl border border-border bg-surface/70 p-5 backdrop-blur">
              <dt className="text-3xl font-extrabold text-brand-600 dark:text-brand-400">{stat.value}</dt>
              <dd className="mt-1 text-sm text-muted">{t(`hero.stats.${stat.key}`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
