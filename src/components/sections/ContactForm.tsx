'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.enum(['booking', 'press', 'teaching', 'general']),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const t = useTranslations('contact')
  const tErrors = useTranslations('errors')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-ink border border-border text-cream font-body text-sm px-4 py-3 focus:outline-none focus:border-gold transition-colors placeholder:text-muted/50'

  if (status === 'success') {
    return (
      <div className="border border-gold/30 bg-gold/5 p-8 text-center">
        <p className="font-display text-xl text-gold mb-2">✓</p>
        <p className="font-body text-base text-cream">{t('success')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Name */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('form.name')} *
        </label>
        <input
          {...register('name')}
          type="text"
          autoComplete="name"
          className={cn(inputClass, errors.name && 'border-red-500/60')}
          placeholder="Firstname Lastname"
        />
        {errors.name && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('form.email')} *
        </label>
        <input
          {...register('email')}
          type="email"
          autoComplete="email"
          className={cn(inputClass, errors.email && 'border-red-500/60')}
          placeholder="you@example.com"
        />
        {errors.email && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('form.subject')} *
        </label>
        <select
          {...register('subject')}
          className={cn(inputClass, 'cursor-pointer', errors.subject && 'border-red-500/60')}
        >
          <option value="booking">{t('form.subjects.booking')}</option>
          <option value="press">{t('form.subjects.press')}</option>
          <option value="teaching">{t('form.subjects.teaching')}</option>
          <option value="general">{t('form.subjects.general')}</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label className="block font-mono text-xs text-muted tracking-widest uppercase mb-2">
          {t('form.message')} *
        </label>
        <textarea
          {...register('message')}
          rows={5}
          className={cn(inputClass, 'resize-none', errors.message && 'border-red-500/60')}
          placeholder="…"
        />
        {errors.message && (
          <p className="mt-1 font-mono text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      {status === 'error' && (
        <p className="font-mono text-xs text-red-400">{t('error')}</p>
      )}

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={status === 'loading'}
        className="w-full sm:w-auto"
      >
        {status === 'loading' ? t('form.sending') : t('form.submit')}
      </Button>
    </form>
  )
}
