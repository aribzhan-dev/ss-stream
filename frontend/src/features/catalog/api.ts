import { useQuery } from '@tanstack/react-query'

import { http } from '@/shared/api/http'
import type { Catalog } from '@/shared/api/types'

export const catalogKey = ['catalog'] as const

export function useCatalog() {
  return useQuery({
    queryKey: catalogKey,
    queryFn: () => http.get<Catalog>('/catalog'),
    staleTime: 5 * 60 * 1000,
  })
}
