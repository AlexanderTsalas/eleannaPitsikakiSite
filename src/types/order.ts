export type OrderStatus = 'pending' | 'completed' | 'refunded'

export interface Order {
  id: string
  stripe_session_id: string
  product_id: string
  customer_email: string
  customer_name: string | null
  amount_cents: number
  currency: string
  status: OrderStatus
  created_at: string
}
