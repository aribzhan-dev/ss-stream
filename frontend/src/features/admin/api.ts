import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { catalogKey } from '@/features/catalog/api'
import { ApiError, http } from '@/shared/api/http'
import type { AdminSettings, Lead, LeadStatus, Offering, Page, Plan, Product, Stats } from '@/shared/api/types'

export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 409) return 'Запись с таким кодом уже существует'
    if (error.status === 422) return `Проверьте поля: ${error.message}`
    if (error.status === 0) return 'Нет соединения с сервером'
  }
  return 'Что-то пошло не так'
}

function useInvalidate() {
  const queryClient = useQueryClient()
  return (...keys: readonly unknown[][]) =>
    Promise.all([catalogKey, ...keys].map((queryKey) => queryClient.invalidateQueries({ queryKey })))
}

function createCrud<TItem extends { id: number }, TInput>(resource: string, relatedKeys: string[][] = []) {
  const key = ['admin', resource]

  return {
    key,
    useList: (query?: Record<string, number | undefined>) =>
      useQuery({ queryKey: [...key, query], queryFn: () => http.get<TItem[]>(`/admin/${resource}`, query) }),

    useSave: () => {
      const invalidate = useInvalidate()
      return useMutation({
        mutationFn: ({ id, data }: { id?: number; data: TInput }) =>
          id ? http.put<TItem>(`/admin/${resource}/${id}`, data) : http.post<TItem>(`/admin/${resource}`, data),
        onSuccess: () => {
          toast.success('Сохранено')
          return invalidate(key, ...relatedKeys)
        },
        onError: (error) => toast.error(errorMessage(error)),
      })
    },

    useRemove: () => {
      const invalidate = useInvalidate()
      return useMutation({
        mutationFn: (id: number) => http.delete(`/admin/${resource}/${id}`),
        onSuccess: () => {
          toast.success('Удалено')
          return invalidate(key, ...relatedKeys)
        },
        onError: (error) => toast.error(errorMessage(error)),
      })
    },
  }
}

export type ProductInput = Omit<Product, 'id' | 'plans_count'>
export type PlanInput = Omit<Plan, 'id' | 'leads_count' | 'final_price'>
export type OfferingInput = Omit<Offering, 'id'>

export const productsApi = createCrud<Product, ProductInput>('products', [['admin', 'plans']])
export const plansApi = createCrud<Plan, PlanInput>('plans', [['admin', 'products']])
export const offeringsApi = createCrud<Offering, OfferingInput>('offerings')

const leadsKey = ['admin', 'leads']

export interface LeadsQuery {
  page: number
  size: number
  status?: LeadStatus
  search?: string
}

export function useLeads(query: LeadsQuery) {
  return useQuery({
    queryKey: [...leadsKey, query],
    queryFn: () => http.get<Page<Lead>>('/admin/leads', { ...query }),
    placeholderData: keepPreviousData,
  })
}

export function useUpdateLeadStatus() {
  const invalidate = useInvalidate()
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: LeadStatus }) =>
      http.patch<Lead>(`/admin/leads/${id}`, { status }),
    onSuccess: () => invalidate(leadsKey, ['admin', 'stats']),
    onError: (error) => toast.error(errorMessage(error)),
  })
}

export function useDeleteLead() {
  const invalidate = useInvalidate()
  return useMutation({
    mutationFn: (id: number) => http.delete(`/admin/leads/${id}`),
    onSuccess: () => {
      toast.success('Заявка удалена')
      return invalidate(leadsKey, ['admin', 'stats'])
    },
    onError: (error) => toast.error(errorMessage(error)),
  })
}

export function useStats() {
  return useQuery({ queryKey: ['admin', 'stats'], queryFn: () => http.get<Stats>('/admin/stats') })
}

const settingsKey = ['admin', 'settings']

export function useAdminSettings() {
  return useQuery({ queryKey: settingsKey, queryFn: () => http.get<AdminSettings>('/admin/settings') })
}

export function useSaveAdminSettings() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: AdminSettings) => http.put<AdminSettings>('/admin/settings', data),
    onSuccess: (data) => {
      queryClient.setQueryData(settingsKey, data)
      toast.success('Настройки сохранены')
    },
    onError: (error) => toast.error(errorMessage(error)),
  })
}
