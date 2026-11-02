import { useTranslation } from 'react-i18next'

import { COMPANY } from '@/shared/config'

import { Logo } from './Logo'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-10 text-sm text-muted sm:flex-row">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <span className="text-fg">
            <Logo withTagline />
          </span>
          <p>{t('footer.tagline')}</p>
        </div>
        <p>
          © {CURRENT_YEAR} {COMPANY.name}. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}
