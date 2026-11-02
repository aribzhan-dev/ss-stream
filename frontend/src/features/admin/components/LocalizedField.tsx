import type { FieldPath, FieldValues, UseFormRegister } from 'react-hook-form'

import { Field, Input, Textarea } from '@/shared/ui'

interface LocalizedFieldProps<T extends FieldValues> {
  label: string
  name: string
  register: UseFormRegister<T>
  isRequired?: boolean
  isMultiline?: boolean
  error?: boolean
}

const LANGUAGES = [
  { code: 'kk', label: 'ҚАЗ' },
  { code: 'ru', label: 'РУС' },
] as const

export function LocalizedField<T extends FieldValues>({
  label,
  name,
  register,
  isRequired = false,
  isMultiline = false,
  error = false,
}: LocalizedFieldProps<T>) {
  return (
    <Field label={label} error={error ? 'Заполните оба языка' : undefined}>
      <div className="grid gap-2 sm:grid-cols-2">
        {LANGUAGES.map(({ code, label: languageLabel }) => {
          const fieldName = `${name}.${code}` as FieldPath<T>
          const props = { ...register(fieldName, { required: isRequired }), placeholder: languageLabel }
          return (
            <div key={code} className="relative">
              <span className="pointer-events-none absolute top-2.5 right-3 text-[10px] font-bold text-muted">
                {languageLabel}
              </span>
              {isMultiline ? <Textarea className="pr-12" {...props} /> : <Input className="pr-12" {...props} />}
            </div>
          )
        })}
      </div>
    </Field>
  )
}
