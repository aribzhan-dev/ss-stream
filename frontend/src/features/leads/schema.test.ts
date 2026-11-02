import { leadSchema } from './schema'

const valid = { name: 'Дана', phone: '+7 (701) 123-45-67', company: '', message: '', planId: '', website: '' }

describe('leadSchema', () => {
  it('accepts a well-formed Kazakhstan phone number', () => {
    expect(leadSchema.safeParse(valid).success).toBe(true)
  })

  it('rejects phone numbers with letters', () => {
    expect(leadSchema.safeParse({ ...valid, phone: 'call me' }).success).toBe(false)
  })

  it('rejects one-letter names', () => {
    expect(leadSchema.safeParse({ ...valid, name: 'A' }).success).toBe(false)
  })
})
