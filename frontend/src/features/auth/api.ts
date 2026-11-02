import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { http, tokenStorage } from '@/shared/api/http'

interface Admin {
  id: number
  username: string
}

export const meKey = ['auth', 'me'] as const

export function useMe() {
  return useQuery({
    queryKey: meKey,
    queryFn: () => http.get<Admin>('/auth/me'),
    enabled: tokenStorage.get() !== null,
    retry: false,
    staleTime: Infinity,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (credentials: { username: string; password: string }) =>
      http.post<{ access_token: string }>('/auth/login', credentials),
    onSuccess: ({ access_token }) => {
      tokenStorage.set(access_token)
      queryClient.invalidateQueries({ queryKey: meKey })
    },
  })
}

export function useLogout() {
  const queryClient = useQueryClient()
  return () => {
    tokenStorage.clear()
    queryClient.clear()
  }
}
