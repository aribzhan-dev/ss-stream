import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { buttonClasses } from '@/shared/ui'

import { LanguageSwitcher, ThemeToggle } from './Controls'
import { Logo } from './Logo'

const NAV_ITEMS = ['about', 'pricing', 'services', 'steps'] as const

export function Header() {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <a href="#top" aria-label="SS Stream">
          <Logo withTagline />
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-fg"
            >
              {t(`nav.${item}`)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href="#contact" className={buttonClasses('primary', 'sm', 'h-9 max-sm:hidden')}>
            {t('nav.cta')}
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-xl text-muted md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {[...NAV_ITEMS, 'contact' as const].map((item) => (
            <a key={item} href={`#${item}`} onClick={closeMenu} className="rounded-lg px-3 py-2.5 font-medium">
              {t(`nav.${item}`)}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
