import { applyDiscount, formatMoney } from './format'

describe('formatMoney', () => {
  it('groups thousands with regular spaces and appends tenge sign', () => {
    expect(formatMoney(1_234_500)).toBe('1 234 500 ₸')
  })
})

describe('applyDiscount', () => {
  it('returns rounded price after percentage discount', () => {
    expect(applyDiscount(49_900, 15)).toBe(42_415)
  })

  it('keeps price unchanged without discount', () => {
    expect(applyDiscount(29_900, 0)).toBe(29_900)
  })
})
