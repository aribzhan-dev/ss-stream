import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { LANGUAGES, useLanguage } from '@/shared/i18n'
import { cn } from '@/shared/lib/cn'
import { useTheme } from '@/shared/theme/themeContext'

const LANGUAGE_LABELS = { kk: 'ҚАЗ', ru: 'РУС' } as const

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  return (
    <div className="flex rounded-xl border border-border bg-surface p-0.5 text-xs font-bold">
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={cn(
            'rounded-lg px-2.5 py-1.5 transition-colors',
            language === code ? 'bg-brand-600 text-white' : 'text-muted hover:text-fg',
          )}
        >
          {LANGUAGE_LABELS[code]}
        </button>
      ))}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t('theme.light') : t('theme.dark')}
      className="grid size-9 place-items-center rounded-xl border border-border bg-surface text-muted transition-colors hover:text-fg"
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}
