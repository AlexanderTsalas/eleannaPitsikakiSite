export interface Event {
  id: string
  title: string
  date: string
  venue: string
  city: string
  country: string
  country_code: string
  ticket_url: string | null
  is_featured: boolean
  description: string | null
  created_at: string
}
