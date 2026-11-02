import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router'

import { tokenStorage } from '@/shared/api/http'
import { LoadingState } from '@/shared/ui'

import { useMe } from './api'

export function RequireAuth({ children }: { children: ReactNode }) {
  const location = useLocation()
  const me = useMe()

  if (!tokenStorage.get() || me.isError) {
    tokenStorage.clear()
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }
  if (me.isPending) return <LoadingState />
  return children
}
