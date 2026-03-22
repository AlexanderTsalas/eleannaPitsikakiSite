import Link from 'next/link'
import { getTranslations, getLocale } from 'next-intl/server'
import { getFlagEmoji } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { getUpcomingEvents } from '@/lib/placeholder-data'

export async function EventsList() {
  const t = await getTranslations('tours')
  const tCommon = await getTranslations('common')
  const locale = await getLocale()
  const events = getUpcomingEvents().slice(0, 6)

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <section className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">03</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            {t('upcoming')}
          </span>
        </div>

        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-4xl lg:text-5xl text-cream">{t('title')}</h2>
          <Link
            href={localePath('/tours')}
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase hover:gap-3 transition-all"
          >
            {tCommon('viewAll')} <span>→</span>
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="font-body text-muted text-base py-12 text-center border border-border">
            {t('noEvents')}
          </p>
        ) : (
          <div className="divide-y divide-border border-t border-b border-border">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 py-6 group"
              >
                {/* Date block */}
                <div className="sm:w-28 shrink-0">
                  <p className="font-mono text-2xl text-gold leading-none">
                    {new Date(event.date).getDate().toString().padStart(2, '0')}
                  </p>
                  <p className="font-mono text-xs text-muted tracking-widest uppercase">
                    {new Date(event.date).toLocaleString(
                      locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-GB' : 'de-DE',
                      { month: 'short', year: 'numeric' }
                    )}
                  </p>
                </div>

                {/* Divider */}
                <div className="hidden sm:block w-px h-12 bg-border shrink-0" />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="font-body text-base text-cream group-hover:text-gold transition-colors truncate">
                    {event.title}
                  </p>
                  <p className="font-mono text-xs text-muted tracking-wide mt-1">
                    {getFlagEmoji(event.country_code)} {event.venue} · {event.city}, {event.country}
                  </p>
                </div>

                {/* CTA */}
                <div className="shrink-0">
                  {event.ticket_url ? (
                    <a href={event.ticket_url} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm">
                        {t('tickets')}
                      </Button>
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-muted tracking-widest uppercase">
                      TBA
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link
            href={localePath('/tours')}
            className="inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase"
          >
            {tCommon('viewAll')} <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
