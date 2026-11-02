import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Send } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { ApiError } from '@/shared/api/http'
import type { PublicProduct } from '@/shared/api/types'
import { useLanguage } from '@/shared/i18n'
import { Button, Field, Input, Select, Textarea } from '@/shared/ui'

import { useCreateLead } from './api'
import { leadSchema, type LeadFormValues } from './schema'

const TOO_MANY_REQUESTS = 429

interface LeadFormProps {
  products: PublicProduct[]
  selectedPlanId: number | null
}

const EMPTY_VALUES: LeadFormValues = { name: '', phone: '', company: '', message: '', planId: '', website: '' }

export function LeadForm({ products, selectedPlanId }: LeadFormProps) {
  const { t } = useTranslation()
  const { language, l } = useLanguage()
  const createLead = useCreateLead()
  const { register, handleSubmit, reset, setValue, formState } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: EMPTY_VALUES,
  })
  const { errors } = formState

  useEffect(() => {
    if (selectedPlanId !== null) setValue('planId', String(selectedPlanId))
  }, [selectedPlanId, setValue])

  const onSubmit = handleSubmit((values) =>
    createLead.mutate(
      {
        name: values.name,
        phone: values.phone,
        company: values.company || undefined,
        message: values.message || undefined,
        plan_id: values.planId ? Number(values.planId) : null,
        language,
        website: values.website,
      },
      { onSuccess: () => reset(EMPTY_VALUES) },
    ),
  )

  if (createLead.isSuccess) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <CheckCircle2 className="size-14 text-emerald-500" />
        <p className="max-w-sm text-lg font-semibold">{t('lead.success')}</p>
        <Button variant="secondary" onClick={() => createLead.reset()}>
          {t('nav.cta')}
        </Button>
      </div>
    )
  }

  const isRateLimited = createLead.error instanceof ApiError && createLead.error.status === TOO_MANY_REQUESTS

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field label={t('lead.name')} error={errors.name && t('lead.errors.name')}>
        <Input
          autoComplete="name"
          placeholder={t('lead.namePlaceholder')}
          aria-invalid={!!errors.name}
          {...register('name')}
        />
      </Field>
      <Field label={t('lead.phone')} error={errors.phone && t('lead.errors.phone')}>
        <Input
          type="tel"
          autoComplete="tel"
          placeholder="+7 7__ ___ __ __"
          aria-invalid={!!errors.phone}
          {...register('phone')}
        />
      </Field>
      <Field label={t('lead.company')}>
        <Input autoComplete="organization" placeholder={t('lead.companyPlaceholder')} {...register('company')} />
      </Field>
      <Field label={t('lead.plan')}>
        <Select {...register('planId')}>
          <option value="">{t('lead.planNone')}</option>
          {products.map((product) => (
            <optgroup key={product.id} label={l(product.name)}>
              {product.plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {l(plan.name)}
                </option>
              ))}
            </optgroup>
          ))}
        </Select>
      </Field>
      <Field label={t('lead.message')} className="sm:col-span-2">
        <Textarea placeholder={t('lead.messagePlaceholder')} {...register('message')} />
      </Field>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" {...register('website')} />

      <div className="flex flex-col gap-3 sm:col-span-2">
        {createLead.isError && (
          <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
            {isRateLimited ? t('lead.rateLimited') : t('lead.error')}
          </p>
        )}
        <Button type="submit" size="lg" disabled={createLead.isPending}>
          <Send className="size-4" />
          {createLead.isPending ? t('lead.sending') : t('lead.submit')}
        </Button>
        <p className="text-center text-xs text-muted">{t('lead.consent')}</p>
      </div>
    </form>
  )
}
