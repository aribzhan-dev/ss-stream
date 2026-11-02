import { Boxes, ExternalLink, LayoutDashboard, LogOut, Menu, MessageSquareText, Settings, Tags, Wrench, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router'

import { useLogout, useMe } from '@/features/auth/api'
import { ThemeToggle } from '@/features/landing/components/Controls'
import { Logo } from '@/features/landing/components/Logo'
import { cn } from '@/shared/lib/cn'
import { buttonClasses } from '@/shared/ui'

const NAV = [
  { to: '/admin', label: 'Обзор', icon: LayoutDashboard, end: true },
  { to: '/admin/leads', label: 'Заявки', icon: MessageSquareText },
  { to: '/admin/plans', label: 'Тарифы', icon: Tags },
  { to: '/admin/products', label: 'Системы', icon: Boxes },
  { to: '/admin/offerings', label: 'Услуги', icon: Wrench },
  { to: '/admin/settings', label: 'Настройки', icon: Settings },
]

export default function AdminLayout() {
  const me = useMe()
  const logout = useLogout()
  const navigate = useNavigate()
  const [isNavOpen, setIsNavOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen lg:pl-64">
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface transition-transform lg:translate-x-0',
          isNavOpen ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <a href="/" target="_blank" rel="noreferrer">
            <Logo />
          </a>
          <button type="button" className="lg:hidden" onClick={() => setIsNavOpen(false)} aria-label="Закрыть меню">
            <X className="size-5 text-muted" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setIsNavOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-brand-600 text-white shadow-sm' : 'text-muted hover:bg-surface-2 hover:text-fg',
                )
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center justify-between border-t border-border p-4">
          <span className="truncate text-sm font-medium">{me.data?.username}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-muted hover:bg-surface-2 hover:text-red-500"
          >
            <LogOut className="size-4" />
            Выйти
          </button>
        </div>
      </aside>

      {isNavOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={() => setIsNavOpen(false)} aria-hidden />
      )}

      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-bg/80 px-4 backdrop-blur-xl sm:px-8">
        <button type="button" className="lg:hidden" onClick={() => setIsNavOpen(true)} aria-label="Открыть меню">
          <Menu className="size-5" />
        </button>
        <span className="hidden text-sm text-muted lg:block">Панель управления</span>
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" rel="noreferrer" className={buttonClasses('secondary', 'sm', 'h-9')}>
            <ExternalLink className="size-4" />
            Открыть сайт
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
        <Outlet />
      </main>
    </div>
  )
}
