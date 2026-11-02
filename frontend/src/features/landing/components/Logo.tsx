import { useTranslation } from 'react-i18next'

import { cn } from '@/shared/lib/cn'

interface LogoProps {
  withTagline?: boolean
  className?: string
}

export function Logo({ withTagline = false, className }: LogoProps) {
  const { t } = useTranslation()

  return (
    <span className={cn('flex items-center gap-2.5 whitespace-nowrap', className)}>
      <img src="/logo.svg" alt="" className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">SS</span>{' '}
          Stream
        </span>
        {withTagline && (
          <span className="mt-1 text-[10px] font-semibold max-sm:hidden tracking-[0.18em] text-muted uppercase">
            {t('brand.tagline')}
          </span>
        )}
      </span>
    </span>
  )
}
