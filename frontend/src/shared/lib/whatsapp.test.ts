import { buildWhatsAppUrl, normalizePhone, renderTemplate } from './whatsapp'

describe('normalizePhone', () => {
  it('strips formatting characters', () => {
    expect(normalizePhone('+7 (707) 992-80-09')).toBe('77079928009')
  })

  it('converts local Kazakhstan 8-prefix to country code', () => {
    expect(normalizePhone('8 707 992 80 09')).toBe('77079928009')
  })
})

describe('renderTemplate', () => {
  it('substitutes known placeholders', () => {
    expect(renderTemplate('Здравствуйте, {name}!', { name: 'Дана' })).toBe('Здравствуйте, Дана!')
  })

  it('keeps unknown placeholders untouched', () => {
    expect(renderTemplate('Привет, {nick}', { name: 'Дана' })).toBe('Привет, {nick}')
  })

  it('collapses spaces left by empty values', () => {
    expect(renderTemplate('Тариф {plan} готов', { plan: '' })).toBe('Тариф готов')
  })
})

describe('buildWhatsAppUrl', () => {
  it('builds wa.me link with encoded message', () => {
    expect(buildWhatsAppUrl('+7 707 992 80 09', 'Сәлем!')).toBe(
      `https://wa.me/77079928009?text=${encodeURIComponent('Сәлем!')}`,
    )
  })
})
