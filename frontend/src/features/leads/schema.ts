import { z } from 'zod'

export const PHONE_PATTERN = /^\+?[0-9\s()-]{7,20}$/

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'name').max(120, 'name'),
  phone: z.string().trim().regex(PHONE_PATTERN, 'phone'),
  company: z.string().trim().max(160),
  message: z.string().trim().max(2000),
  planId: z.string(),
  website: z.string(),
})

export type LeadFormValues = z.infer<typeof leadSchema>
