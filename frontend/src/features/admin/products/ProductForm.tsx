import { useForm, useWatch } from 'react-hook-form'

import type { Product } from '@/shared/api/types'
import { Field, Input, Switch } from '@/shared/ui'

import type { ProductInput } from '../api'
import { LocalizedField } from '../components/LocalizedField'
import { EMPTY_TEXT, requiredNumber } from '../components/form'

interface ProductFormProps {
  product?: Product
  formId: string
  onSubmit: (data: ProductInput) => void
}

function toDefaults(product?: Product): ProductInput {
  if (product) {
    const { id: _id, plans_count: _count, ...rest } = product
    return rest
  }
  return { slug: '', name: EMPTY_TEXT, description: EMPTY_TEXT, sort_order: 0, is_active: true }
}

export function ProductForm({ product, formId, onSubmit }: ProductFormProps) {
  const { register, control, handleSubmit, setValue, formState } = useForm<ProductInput>({
    defaultValues: toDefaults(product),
  })
  const isActive = useWatch({ control, name: 'is_active' })
  const { errors } = formState

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Slug (латиница)" error={errors.slug && 'Только a-z, 0-9, _ и -'}>
          <Input placeholder="crm" aria-invalid={!!errors.slug} {...register('slug', { required: true, pattern: /^[a-z0-9_-]{2,64}$/ })} />
        </Field>
        <Field label="Порядок">
          <Input type="number" min={0} {...register('sort_order', requiredNumber)} />
        </Field>
      </div>
      <LocalizedField label="Название" name="name" register={register} isRequired error={!!errors.name} />
      <LocalizedField label="Описание" name="description" register={register} isMultiline />
      <Switch label="Показывать на сайте" checked={isActive} onChange={(value) => setValue('is_active', value)} />
    </form>
  )
}
