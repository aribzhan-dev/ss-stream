import { Plus, Trash2 } from 'lucide-react'
import { useFieldArray, useForm, useWatch } from 'react-hook-form'

import type { Plan, Product } from '@/shared/api/types'
import { applyDiscount, formatMoney } from '@/shared/lib/format'
import { Button, Field, Input, Select, Switch } from '@/shared/ui'

import type { PlanInput } from '../api'
import { LocalizedField } from '../components/LocalizedField'
import { EMPTY_TEXT, nullableNumber, requiredNumber } from '../components/form'

const MAX_DISCOUNT = 90

interface PlanFormProps {
  plan?: Plan
  products: Product[]
  defaultProductId?: number
  formId: string
  onSubmit: (data: PlanInput) => void
}

function toDefaults(plan: Plan | undefined, productId: number): PlanInput {
  if (plan) {
    const { id: _id, leads_count: _leads, final_price: _final, ...rest } = plan
    return rest
  }
  return {
    product_id: productId,
    code: '',
    name: EMPTY_TEXT,
    subtitle: EMPTY_TEXT,
    note: EMPTY_TEXT,
    features: [],
    price: null,
    billing_period: 'month',
    discount_percent: 0,
    sort_order: 0,
    is_active: true,
    is_visible: true,
    is_popular: false,
  }
}

export function PlanForm({ plan, products, defaultProductId, formId, onSubmit }: PlanFormProps) {
  const { register, control, handleSubmit, setValue, formState } = useForm<PlanInput>({
    defaultValues: toDefaults(plan, defaultProductId ?? products[0]?.id ?? 0),
  })
  const features = useFieldArray({ control, name: 'features' as never })
  const [price, discount, isActive, isVisible, isPopular] = useWatch({
    control,
    name: ['price', 'discount_percent', 'is_active', 'is_visible', 'is_popular'],
  })
  const { errors } = formState

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Система">
          <Select {...register('product_id', requiredNumber)}>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name.ru}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Код (латиница)" error={errors.code && 'Только a-z, 0-9, _ и -'}>
          <Input
            placeholder="t_start"
            aria-invalid={!!errors.code}
            {...register('code', { required: true, pattern: /^[a-z0-9_-]{2,64}$/ })}
          />
        </Field>
      </div>

      <LocalizedField label="Название" name="name" register={register} isRequired error={!!errors.name} />
      <LocalizedField label="Подзаголовок" name="subtitle" register={register} />

      <div className="grid gap-4 sm:grid-cols-4">
        <Field label="Цена, ₸" hint="Пусто — «Договорная»">
          <Input type="number" min={0} {...register('price', nullableNumber)} />
        </Field>
        <Field label="Скидка, %">
          <Input type="number" min={0} max={MAX_DISCOUNT} {...register('discount_percent', { ...requiredNumber, min: 0, max: MAX_DISCOUNT })} />
        </Field>
        <Field label="Период">
          <Select {...register('billing_period')}>
            <option value="month">в месяц</option>
            <option value="year">в год</option>
            <option value="one_time">разово</option>
          </Select>
        </Field>
        <Field label="Порядок">
          <Input type="number" min={0} {...register('sort_order', requiredNumber)} />
        </Field>
      </div>
      {price !== null && discount > 0 && (
        <p className="-mt-2 text-sm text-muted">
          Итоговая цена: <b className="text-fg">{formatMoney(applyDiscount(price, discount))}</b>
        </p>
      )}

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-muted">Что входит в тариф</span>
          <Button size="sm" variant="secondary" onClick={() => features.append({ ...EMPTY_TEXT } as never)}>
            <Plus className="size-3.5" />
            Пункт
          </Button>
        </div>
        {features.fields.map((field, index) => (
          <div key={field.id} className="flex items-start gap-2">
            <div className="grid flex-1 gap-2 sm:grid-cols-2">
              <Input placeholder="ҚАЗ" {...register(`features.${index}.kk`, { required: true })} />
              <Input placeholder="РУС" {...register(`features.${index}.ru`, { required: true })} />
            </div>
            <Button variant="ghost" size="sm" className="mt-1.5" onClick={() => features.remove(index)} aria-label="Удалить пункт">
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      <LocalizedField label="Примечание" name="note" register={register} isMultiline />

      <div className="flex flex-wrap gap-6 rounded-xl bg-surface-2 p-4">
        <Switch label="Активен" checked={isActive} onChange={(value) => setValue('is_active', value)} />
        <Switch label="На сайте" checked={isVisible} onChange={(value) => setValue('is_visible', value)} />
        <Switch label="Популярный" checked={isPopular} onChange={(value) => setValue('is_popular', value)} />
      </div>
    </form>
  )
}
