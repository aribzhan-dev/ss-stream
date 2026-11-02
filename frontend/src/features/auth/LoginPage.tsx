import { LockKeyhole } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router'

import { ThemeToggle } from '@/features/landing/components/Controls'
import { Logo } from '@/features/landing/components/Logo'
import { ApiError, tokenStorage } from '@/shared/api/http'
import { Button, Field, Input, PasswordInput } from '@/shared/ui'

import { useLogin } from './api'

interface Credentials {
  username: string
  password: string
}

const UNAUTHORIZED = 401

function errorText(error: Error | null): string | null {
  if (!error) return null
  if (error instanceof ApiError && error.status === UNAUTHORIZED) return 'Неверный логин или пароль'
  return 'Не удалось войти. Попробуйте позже.'
}

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useLogin()
  const { register, handleSubmit } = useForm<Credentials>()
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/admin'

  if (tokenStorage.get()) return <Navigate to={redirectTo} replace />

  const onSubmit = handleSubmit((values) =>
    login.mutate(values, { onSuccess: () => navigate(redirectTo, { replace: true }) }),
  )
  const error = errorText(login.error)

  return (
    <div className="relative grid min-h-screen place-items-center px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-3xl border border-border bg-surface p-8 shadow-xl">
          <div className="mb-2 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-600">
              <LockKeyhole className="size-5" />
            </span>
            <div>
              <h1 className="font-bold">Вход в админ-панель</h1>
              <p className="text-xs text-muted">Только для сотрудников SS Stream</p>
            </div>
          </div>
          <Field label="Логин">
            <Input
              autoComplete="username"
              placeholder="Введите свой логин"
              required
              {...register('username', { required: true })}
            />
          </Field>
          <Field label="Пароль">
            <PasswordInput
              autoComplete="current-password"
              placeholder="Введите свой пароль"
              required
              {...register('password', { required: true })}
            />
          </Field>
          {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
          <Button type="submit" size="lg" disabled={login.isPending}>
            {login.isPending ? 'Входим…' : 'Войти'}
          </Button>
        </form>
      </div>
    </div>
  )
}
