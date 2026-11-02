import { Headset, Rocket, ShieldCheck, TrendingUp, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const ITEMS: { key: string; icon: LucideIcon }[] = [
  { key: 'speed', icon: Rocket },
  { key: 'support', icon: Headset },
  { key: 'security', icon: ShieldCheck },
  { key: 'growth', icon: TrendingUp },
]

export function About() {
  const { t } = useTranslation()

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold tracking-wider text-brand-600 uppercase dark:text-brand-400">
            {t('about.eyebrow')}
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">{t('about.title')}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{t('about.text')}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map(({ key, icon: Icon }) => (
            <article key={key} className="rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-bold">{t(`about.items.${key}.title`)}</h3>
              <p className="mt-1.5 text-sm text-muted">{t(`about.items.${key}.text`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
