'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useTranslations, useLocale } from 'next-intl'
import { Badge } from '@/components/ui/Badge'

export function BiographySection() {
  const t = useTranslations('biography')
  const tCommon = useTranslations('common')
  const locale = useLocale()

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <section className="py-24 lg:py-32 bg-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">01</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            {t('title')}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Portrait */}
          <div className="relative aspect-[4/3] max-w-lg mx-auto lg:mx-0 overflow-hidden">
            {/* ASSET: eleanna-portrait.jpg — cinematic Cretan coast shoot */}
            <Image
              src="/images/eleanna-portrait.jpg"
              alt="Eleanna Pitsikaki — Qanun Artist"
              fill
              className="object-cover object-right grayscale hover:grayscale-0 transition-all duration-700"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          </div>

          {/* Text */}
          <div>
            <h2 className="font-display text-4xl lg:text-5xl text-cream mb-6 leading-tight">
              {t('title')}
            </h2>
            <p className="font-body text-base text-muted leading-relaxed mb-8">
              {t('shortBio')}
            </p>

            {/* Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="border-l-2 border-gold pl-4">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                  Instrument
                </p>
                <p className="font-body text-sm text-cream">{t('facts.instrument')}</p>
              </div>
              <div className="border-l-2 border-gold pl-4">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                  Based in
                </p>
                <p className="font-body text-sm text-cream">{t('facts.based')}</p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                  Origin
                </p>
                <p className="font-body text-sm text-cream">{t('facts.origin')}</p>
              </div>
              <div className="border-l-2 border-border pl-4">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                  Genres
                </p>
                <p className="font-body text-xs text-cream leading-relaxed">
                  {t('facts.genres')}
                </p>
              </div>
            </div>

            {/* Awards badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="gold">Silver Award — Global Music Awards</Badge>
              <Badge variant="outline">Preis der deutschen Schallplattenkritik</Badge>
            </div>

            <Link
              href={localePath('/biography')}
              className="inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase hover:gap-3 transition-all"
            >
              {tCommon('learnMore')}
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
