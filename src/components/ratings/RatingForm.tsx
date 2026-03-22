'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { StarRating } from './StarRating'
import { cn } from '@/lib/utils'

const ratingSchema = z.object({
  stars: z.number().min(1, 'Please select a rating').max(5),
  reviewerName: z.string().min(2, 'Name must be at least 2 characters'),
  reviewerEmail: z
    .string()
    .email('Please enter a valid email address')
    .optional()
    .or(z.literal('')),
  reviewText: z.string().max(500, 'Review must be at most 500 characters').optional(),
})

type RatingFormData = z.infer<typeof ratingSchema>

interface RatingFormProps {
  entityType: 'album' | 'product'
  entityId: string
  onSuccess?: () => void
}

export function RatingForm({ entityType, entityId, onSuccess }: RatingFormProps) {
  const t = useTranslations('ratings')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors },
  } = useForm<RatingFormData>({
    resolver: zodResolver(ratingSchema),
    defaultValues: { stars: 0, reviewerName: '', reviewerEmail: '', reviewText: '' },
  })

  const reviewText = watch('reviewText') ?? ''

  const onSubmit = async (data: RatingFormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityType,
          entityId,
          reviewerName: data.reviewerName,
          reviewerEmail: data.reviewerEmail || undefined,
          stars: data.stars,
          reviewText: data.reviewText || undefined,
        }),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      reset()
      onSuccess?.()
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-ink border border-border text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder:text-muted/50'

  if (status === 'success') {
    return (
      <div className="border border-gold/30 bg-gold/5 p-6 text-center">
        <p className="font-body text-base text-cream">{t('success')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Stars */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-3">
          {t('yourRating')} *
        </label>
        <Controller
          name="stars"
          control={control}
          render={({ field }) => (
            <StarRating
              value={field.value}
              onChange={field.onChange}
              size="lg"
            />
          )}
        />
        {errors.stars && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.stars.message}</p>
        )}
      </div>

      {/* Name */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('yourName')} *
        </label>
        <input
          {...register('reviewerName')}
          type="text"
          className={cn(inputClass, errors.reviewerName && 'border-red-500/60')}
          placeholder="Your name"
        />
        {errors.reviewerName && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.reviewerName.message}</p>
        )}
      </div>

      {/* Email (optional) */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('yourEmail')}
        </label>
        <input
          {...register('reviewerEmail')}
          type="email"
          className={cn(inputClass, errors.reviewerEmail && 'border-red-500/60')}
          placeholder="you@example.com"
        />
        {errors.reviewerEmail && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.reviewerEmail.message}</p>
        )}
      </div>

      {/* Review text */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('yourReview')}
        </label>
        <textarea
          {...register('reviewText')}
          rows={4}
          className={cn(inputClass, 'resize-none')}
          placeholder={t('reviewPlaceholder')}
          maxLength={500}
        />
        <p className="mt-1 font-mono text-xs text-muted text-right">
          {reviewText.length}/500
        </p>
      </div>

      {status === 'error' && (
        <p className="font-mono text-xs text-red-400">{t('error')}</p>
      )}

      <Button
        type="submit"
        variant="outline"
        size="md"
        isLoading={status === 'loading'}
      >
        {status === 'loading' ? t('submitting') : t('submit')}
      </Button>
    </form>
  )
}
