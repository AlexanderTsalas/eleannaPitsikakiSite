export type ProductType = 'digital' | 'merch' | 'ticket'

export interface Product {
  id: string
  slug: string
  name: string
  description: string
  price_cents: number
  currency: string
  type: ProductType
  stripe_price_id: string
  image_url: string | null
  bandcamp_url: string | null
  is_active: boolean
  created_at: string
}
