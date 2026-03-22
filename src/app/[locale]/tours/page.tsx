import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { getFlagEmoji } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { buildEventSchema } from '@/lib/structured-data'
import { getUpcomingEvents, getPastEvents } from '@/lib/placeholder-data'
import type { Event } from '@/types/event'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Tours | Eleanna Pitsikaki',
    description: 'Upcoming concerts and tours by Eleanna Pitsikaki.',
    alternates: {
      canonical: locale === 'de' ? `${base}/tours` : `${base}/${locale}/tours`,
      languages: {
        en: `${base}/en/tours`,
        de: `${base}/tours`,
        el: `${base}/el/tours`,
      },
    },
    openGraph: {
      title: 'Tours | Eleanna Pitsikaki',
      description: 'Upcoming concerts and tours by Eleanna Pitsikaki.',
      images: [{ url: '/og/tours.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

function EventRow({ event, locale, ticketLabel }: { event: Event; locale: string; ticketLabel: string }) {
  const dateObj = new Date(event.date)
  const dayStr = dateObj.getDate().toString().padStart(2, '0')
  const monthYear = dateObj.toLocaleString(
    locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-GB' : 'de-DE',
    { month: 'short', year: 'numeric' }
  )
  const timeStr = dateObj.toLocaleTimeString(
    locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-GB' : 'de-DE',
    { hour: '2-digit', minute: '2-digit' }
  )

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 py-6 group border-b border-border last:border-0">
      {/* Date */}
      <div className="sm:w-28 shrink-0">
        <p className="font-mono text-3xl text-gold leading-none">{dayStr}</p>
        <p className="font-mono text-xs text-muted tracking-widest uppercase">{monthYear}</p>
        <p className="font-mono text-xs text-muted/60">{timeStr}</p>
      </div>

      <div className="hidden sm:block w-px h-14 bg-border shrink-0" />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-body text-base text-cream group-hover:text-gold transition-colors">
          {event.title}
        </p>
        <p className="font-mono text-xs text-muted tracking-wide mt-1">
          {getFlagEmoji(event.country_code)} {event.venue} · {event.city}, {event.country}
        </p>
        {event.description && (
          <p className="font-body text-xs text-muted/70 mt-1 line-clamp-1">{event.description}</p>
        )}
      </div>

      {/* CTA */}
      <div className="shrink-0">
        {event.ticket_url ? (
          <a href={event.ticket_url} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">{ticketLabel}</Button>
          </a>
        ) : (
          <span className="font-mono text-xs text-muted tracking-widest uppercase">TBA</span>
        )}
      </div>
    </div>
  )
}

export default async function ToursPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'tours' })
  const upcoming = getUpcomingEvents()
  const past = getPastEvents()

  return (
    <>
      {upcoming.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(upcoming.map(buildEventSchema)),
          }}
        />
      )}

      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">03</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Upcoming */}
          <section className="mb-16">
            <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6 pb-4 border-b border-border">
              {t('upcoming')}
            </h2>
            {upcoming.length === 0 ? (
              <p className="font-body text-muted py-12 text-center border border-border">
                {t('noEvents')}
              </p>
            ) : (
              <div className="border-t border-border">
                {upcoming.map((event) => (
                  <EventRow key={event.id} event={event} locale={locale} ticketLabel={t('tickets')} />
                ))}
              </div>
            )}
          </section>

          {/* Past */}
          {past.length > 0 && (
            <section>
              <h2 className="font-mono text-xs text-muted tracking-widest uppercase mb-6 pb-4 border-b border-border">
                {t('past')}
              </h2>
              <div className="border-t border-border opacity-60">
                {past.map((event) => (
                  <EventRow key={event.id} event={event} locale={locale} ticketLabel={t('tickets')} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  )
}
