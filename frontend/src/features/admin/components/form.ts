export const EMPTY_TEXT = { kk: '', ru: '' }

export const nullableNumber = {
  setValueAs: (value: string | number | null) =>
    value === '' || value === null || Number.isNaN(Number(value)) ? null : Number(value),
}

export const requiredNumber = { valueAsNumber: true }
