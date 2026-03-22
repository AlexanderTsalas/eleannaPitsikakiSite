import { StarRating } from './StarRating'
import type { AggregateRating } from '@/types/rating'

interface AggregateStarsProps {
  aggregate: AggregateRating
}

export function AggregateStars({ aggregate }: AggregateStarsProps) {
  if (aggregate.count === 0) return null

  return (
    <div className="flex items-center gap-3">
      <StarRating value={Math.round(aggregate.average)} readonly size="sm" />
      <span className="font-mono text-xs text-gold">
        {aggregate.average.toFixed(1)}
      </span>
      <span className="font-mono text-xs text-muted">({aggregate.count})</span>
    </div>
  )
}
