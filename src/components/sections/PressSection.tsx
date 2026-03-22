import Link from 'next/link'
import { getTranslations, getLocale } from 'next-intl/server'
import { PLACEHOLDER_PRESS } from '@/lib/placeholder-data'

export async function PressSection() {
  const t = await getTranslations('press')
  const tCommon = await getTranslations('common')
  const locale = await getLocale()
  const pressItems = PLACEHOLDER_PRESS.filter((p) => p.is_featured)

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <section className="py-24 lg:py-32 bg-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">05</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            {t('title')}
          </span>
        </div>

        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-4xl lg:text-5xl text-cream">{t('title')}</h2>
          <Link
            href={localePath('/press')}
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase hover:gap-3 transition-all"
          >
            {tCommon('viewAll')} <span>→</span>
          </Link>
        </div>

        {/* Awards row */}
        <div className="flex flex-wrap gap-4 mb-12">
          <div className="border border-gold/30 bg-gold/5 px-6 py-4">
            <p className="font-mono text-xs text-gold tracking-widest uppercase mb-1">
              {t('silverAward')}
            </p>
            <p className="font-body text-sm text-cream">{t('globalMusicAwards')}</p>
          </div>
          <div className="border border-border bg-surface px-6 py-4">
            <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
              Nomination
            </p>
            <p className="font-body text-sm text-cream">{t('preis')}</p>
          </div>
        </div>

        {/* Press quotes */}
        {pressItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressItems.map((item) => (
              <div key={item.id} className="border border-border bg-surface p-6">
                <div className="text-gold text-4xl font-display leading-none mb-4">&ldquo;</div>
                <blockquote className="font-body text-sm text-muted leading-relaxed mb-4">
                  {item.quote}
                </blockquote>
                <footer>
                  {item.author && (
                    <p className="font-mono text-xs text-muted/60 tracking-wide">{item.author}</p>
                  )}
                  <p className="font-mono text-xs text-gold tracking-widest uppercase mt-1">
                    {item.publication}
                  </p>
                </footer>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
