'use client'

import { useTranslations } from 'next-intl'
import { StarRating } from './StarRating'
import { formatDate } from '@/lib/utils'
import type { Rating } from '@/types/rating'

interface RatingDisplayProps {
  ratings: Rating[]
}

export function RatingDisplay({ ratings }: RatingDisplayProps) {
  const t = useTranslations('ratings')

  if (ratings.length === 0) {
    return (
      <p className="font-body text-sm text-muted py-8 text-center border border-border">
        {t('noReviews')}
      </p>
    )
  }

  return (
    <div className="space-y-6">
      {ratings.map((rating) => (
        <div key={rating.id} className="border border-border bg-surface p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="font-body text-sm text-cream font-medium">{rating.reviewer_name}</p>
              <p className="font-mono text-xs text-muted mt-0.5">
                {formatDate(rating.created_at)}
              </p>
            </div>
            <StarRating value={rating.stars} readonly size="sm" />
          </div>
          {rating.review_text && (
            <p className="font-body text-sm text-muted leading-relaxed">{rating.review_text}</p>
          )}
        </div>
      ))}
    </div>
  )
}
