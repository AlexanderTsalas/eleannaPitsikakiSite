export type RatingEntityType = 'album' | 'product'

export interface Rating {
  id: string
  entity_type: RatingEntityType
  entity_id: string
  reviewer_name: string
  reviewer_email: string | null
  stars: number
  review_text: string | null
  approved: boolean
  created_at: string
}

export interface AggregateRating {
  average: number
  count: number
}
