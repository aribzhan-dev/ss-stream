import { Plus, Trash2 } from 'lucide-react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'

import type { Offering } from '@/shared/api/types'
import { Button, Field, Input, Select, Switch } from '@/shared/ui'

import type { OfferingInput } from '../api'
import { LocalizedField } from '../components/LocalizedField'
import { EMPTY_TEXT, nullableNumber, requiredNumber } from '../components/form'

interface OfferingFormProps {
  offering?: Offering
  formId: string
  onSubmit: (data: OfferingInput) => void
}

const EMPTY_PRICE = { label: EMPTY_TEXT, price: null, is_starting_price: false, unit: 'one_time' } as const

function toDefaults(offering?: Offering): OfferingInput {
  if (offering) {
    const { id: _id, ...rest } = offering
    return { ...rest, prices: rest.prices.map(({ id: _priceId, ...price }) => price) }
  }
  return { title: EMPTY_TEXT, description: EMPTY_TEXT, sort_order: 0, is_active: true, prices: [{ ...EMPTY_PRICE }] }
}

export function OfferingForm({ offering, formId, onSubmit }: OfferingFormProps) {
  const { register, control, handleSubmit, setValue, formState } = useForm<OfferingInput>({
    defaultValues: toDefaults(offering),
  })
  const prices = useFieldArray({ control, name: 'prices' })
  const isActive = useWatch({ control, name: 'is_active' })
  const { errors } = formState

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <LocalizedField label="Название услуги" name="title" register={register} isRequired error={!!errors.title} />
      <LocalizedField label="Описание" name="description" register={register} isMultiline />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted">Прайс-лист</span>
          <Button size="sm" variant="secondary" onClick={() => prices.append({ ...EMPTY_PRICE })}>
            <Plus className="size-3.5" />
            Позиция
          </Button>
        </div>
        {prices.fields.map((field, index) => (
          <div key={field.id} className="grid gap-2 rounded-xl border border-border p-3 sm:grid-cols-12">
            <Input className="sm:col-span-3" placeholder="ҚАЗ" {...register(`prices.${index}.label.kk`, { required: true })} />
            <Input className="sm:col-span-3" placeholder="РУС" {...register(`prices.${index}.label.ru`, { required: true })} />
            <Input
              className="sm:col-span-2"
              type="number"
              min={0}
              placeholder="Договорная"
              {...register(`prices.${index}.price`, nullableNumber)}
            />
            <Select className="sm:col-span-2" {...register(`prices.${index}.unit`)}>
              <option value="one_time">разово</option>
              <option value="hour">в час</option>
              <option value="month">в месяц</option>
            </Select>
            <label className="flex items-center gap-1.5 text-xs sm:col-span-1">
              <input type="checkbox" className="accent-brand-600" {...register(`prices.${index}.is_starting_price`)} />
              от
            </label>
            <Button variant="ghost" size="sm" className="self-center sm:col-span-1" onClick={() => prices.remove(index)} aria-label="Удалить позицию">
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Порядок">
          <Input type="number" min={0} {...register('sort_order', requiredNumber)} />
        </Field>
        <div className="flex items-end pb-2">
          <Switch label="Показывать на сайте" checked={isActive} onChange={(value) => setValue('is_active', value)} />
        </div>
      </div>
    </form>
  )
}
