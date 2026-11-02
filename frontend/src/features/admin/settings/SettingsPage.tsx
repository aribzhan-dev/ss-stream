import { useEffect } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import type { AdminSettings, Language } from '@/shared/api/types'
import { renderTemplate } from '@/shared/lib/whatsapp'
import { Button, LoadingState, WhatsAppIcon } from '@/shared/ui'

import { useAdminSettings, useSaveAdminSettings } from '../api'
import { LocalizedField } from '../components/LocalizedField'
import { PageHeader } from '../components/PageHeader'

const PLACEHOLDERS = [
  { token: '{name}', description: 'имя клиента' },
  { token: '{phone}', description: 'телефон' },
  { token: '{company}', description: 'компания' },
  { token: '{plan}', description: 'выбранный тариф' },
]

const SAMPLE_LEAD = {
  name: 'Айгерим',
  phone: '+7 701 123 45 67',
  company: 'Adal Damu',
  plan: 'Система учёта — Стандарт',
}

const PREVIEW_LANGUAGES: { code: Language; label: string }[] = [
  { code: 'kk', label: 'Заявка на казахском' },
  { code: 'ru', label: 'Заявка на русском' },
]

export default function SettingsPage() {
  const settings = useAdminSettings()
  const save = useSaveAdminSettings()
  const { register, control, handleSubmit, reset, formState } = useForm<AdminSettings>()
  const template = useWatch({ control, name: 'whatsapp_template' })

  useEffect(() => {
    if (settings.data) reset(settings.data)
  }, [settings.data, reset])

  if (settings.isPending) return <LoadingState />

  return (
    <>
      <PageHeader title="Настройки" description="Тексты, которые подставляются автоматически при работе с заявками" />

      <form
        onSubmit={handleSubmit((data) => save.mutate(data))}
        className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6"
      >
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-[#25D366]/10 text-[#25D366]">
            <WhatsAppIcon className="size-5" />
          </span>
          <div>
            <h2 className="font-bold">Сообщение в WhatsApp</h2>
            <p className="text-sm text-muted">
              Язык выбирается автоматически: казахский текст для заявок с казахской версии сайта, русский — с русской.
            </p>
          </div>
        </div>

        <LocalizedField
          label="Шаблон сообщения"
          name="whatsapp_template"
          register={register}
          isRequired
          isMultiline
          error={!!formState.errors.whatsapp_template}
        />

        <div className="flex flex-wrap gap-2 text-xs text-muted">
          <span>Подстановки:</span>
          {PLACEHOLDERS.map(({ token, description }) => (
            <span key={token} className="rounded-lg bg-surface-2 px-2 py-1">
              <code className="font-semibold text-fg">{token}</code> — {description}
            </span>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PREVIEW_LANGUAGES.map(({ code, label }) => (
            <div key={code} className="rounded-xl bg-surface-2 p-4">
              <p className="mb-2 text-xs font-semibold text-muted">Предпросмотр · {label}</p>
              <p className="rounded-xl rounded-tl-none bg-[#25D366]/15 px-3.5 py-2.5 text-sm whitespace-pre-wrap">
                {renderTemplate(template?.[code] ?? '', SAMPLE_LEAD) || '—'}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button type="submit" disabled={save.isPending || !formState.isDirty}>
            Сохранить
          </Button>
        </div>
      </form>
    </>
  )
}
