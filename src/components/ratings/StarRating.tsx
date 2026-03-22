'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  value: number
  onChange?: (value: number) => void
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 16,
  md: 20,
  lg: 24,
}

export function StarRating({
  value,
  onChange,
  readonly = false,
  size = 'md',
  className,
}: StarRatingProps) {
  const [hovered, setHovered] = useState(0)
  const px = sizeMap[size]
  const isInteractive = !readonly && onChange

  return (
    <div
      className={cn('flex items-center gap-1', className)}
      role={isInteractive ? 'radiogroup' : undefined}
      aria-label="Star rating"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (isInteractive ? hovered || value : value) >= star
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => isInteractive && setHovered(star)}
            onMouseLeave={() => isInteractive && setHovered(0)}
            className={cn(
              'transition-colors',
              isInteractive
                ? 'cursor-pointer hover:scale-110 transition-transform'
                : 'cursor-default'
            )}
            aria-label={`${star} star${star !== 1 ? 's' : ''}`}
          >
            <svg
              width={px}
              height={px}
              viewBox="0 0 24 24"
              fill={isFilled ? '#C9A96E' : 'none'}
              stroke={isFilled ? '#C9A96E' : '#6B6560'}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        )
      })}
    </div>
  )
}
