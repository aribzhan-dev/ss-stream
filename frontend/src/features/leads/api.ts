import { useMutation } from '@tanstack/react-query'

import { http } from '@/shared/api/http'
import type { Language } from '@/shared/api/types'

export interface LeadPayload {
  name: string
  phone: string
  company?: string
  message?: string
  plan_id: number | null
  language: Language
  website: string
}

export function useCreateLead() {
  return useMutation({
    mutationFn: (payload: LeadPayload) => http.post<{ id: number }>('/leads', payload),
  })
}
