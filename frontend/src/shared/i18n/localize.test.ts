import { localize } from './index'

describe('localize', () => {
  it('returns text in the requested language', () => {
    expect(localize({ kk: 'Сәлем', ru: 'Привет' }, 'ru')).toBe('Привет')
  })

  it('falls back to Kazakh when translation is empty', () => {
    expect(localize({ kk: 'Сәлем', ru: '' }, 'ru')).toBe('Сәлем')
  })

  it('returns empty string for missing text', () => {
    expect(localize(undefined, 'kk')).toBe('')
  })
})
