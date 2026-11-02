export type Language = 'kk' | 'ru'

export type LocalizedText = Record<Language, string>

export type BillingPeriod = 'month' | 'year' | 'one_time'
export type PriceUnit = 'one_time' | 'hour' | 'month'
export type LeadStatus = 'new' | 'in_progress' | 'done' | 'rejected'

export interface PublicPlan {
  id: number
  code: string
  name: LocalizedText
  subtitle: LocalizedText
  note: LocalizedText
  features: LocalizedText[]
  price: number | null
  final_price: number | null
  discount_percent: number
  billing_period: BillingPeriod
  is_popular: boolean
}

export interface PublicProduct {
  id: number
  slug: string
  name: LocalizedText
  description: LocalizedText
  plans: PublicPlan[]
}

export interface OfferingPrice {
  id?: number
  label: LocalizedText
  price: number | null
  is_starting_price: boolean
  unit: PriceUnit
}

export interface Offering {
  id: number
  title: LocalizedText
  description: LocalizedText
  sort_order: number
  is_active: boolean
  prices: OfferingPrice[]
}

export interface Catalog {
  products: PublicProduct[]
  offerings: Offering[]
}

export interface Product {
  id: number
  slug: string
  name: LocalizedText
  description: LocalizedText
  sort_order: number
  is_active: boolean
  plans_count: number
}

export interface Plan extends Omit<PublicPlan, 'id' | 'final_price'> {
  id: number
  product_id: number
  final_price: number | null
  sort_order: number
  is_active: boolean
  is_visible: boolean
  leads_count: number
}

export interface Lead {
  id: number
  name: string
  phone: string
  company: string | null
  message: string | null
  plan_id: number | null
  plan_name: string | null
  language: Language
  status: LeadStatus
  is_telegram_sent: boolean
  created_at: string
}

export interface Page<T> {
  items: T[]
  total: number
  page: number
  size: number
}

export interface Stats {
  leads_total: number
  leads_new: number
  leads_last_7_days: number
  products: number
  plans: number
  offerings: number
}

export interface AdminSettings {
  whatsapp_template: LocalizedText
}
