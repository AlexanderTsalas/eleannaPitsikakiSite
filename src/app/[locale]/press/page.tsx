import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { PLACEHOLDER_PRESS } from '@/lib/placeholder-data'
import { Badge } from '@/components/ui/Badge'

interface Props {
  params: Promise<{ locale: string }>
}

interface PressItem {
  id: string
  publication: string
  quote: string
  author: string | null
  url: string | null
  is_featured: boolean
  sort_order: number
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Press | Eleanna Pitsikaki',
    description: 'Press coverage and awards for Eleanna Pitsikaki and her album Àroma.',
    alternates: {
      canonical: locale === 'de' ? `${base}/press` : `${base}/${locale}/press`,
      languages: {
        en: `${base}/en/press`,
        de: `${base}/press`,
        el: `${base}/el/press`,
      },
    },
    openGraph: {
      title: 'Press | Eleanna Pitsikaki',
      description: 'Press coverage and awards for Eleanna Pitsikaki.',
      images: [{ url: '/og/press.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function PressPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'press' })
  const pressItems = PLACEHOLDER_PRESS

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">06</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Awards */}
          <section className="mb-16">
            <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-8 pb-4 border-b border-border">
              {t('awards')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="border border-gold/30 bg-gold/5 p-6">
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                  {t('silverAward')}
                </p>
                <p className="font-display text-xl text-cream">{t('globalMusicAwards')}</p>
                <p className="font-body text-sm text-muted mt-2">Album: Àroma</p>
              </div>
              <div className="border border-border bg-surface p-6">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-2">
                  Nomination
                </p>
                <p className="font-display text-lg text-cream leading-snug">
                  Preis der deutschen Schallplattenkritik
                </p>
              </div>
              <div className="border border-border bg-surface p-6">
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-2">
                  Label
                </p>
                <p className="font-display text-xl text-cream">ECM Records</p>
                <p className="font-body text-sm text-muted mt-2">Trickster Orchestra</p>
              </div>
            </div>
          </section>

          {/* Press quotes */}
          {pressItems.length > 0 && (
            <section>
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-8 pb-4 border-b border-border">
                {t('quotes')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pressItems.map((item) => (
                  <div
                    key={item.id}
                    className={`border bg-surface p-8 ${item.is_featured ? 'border-gold/30' : 'border-border'}`}
                  >
                    {item.is_featured && (
                      <Badge variant="gold" className="mb-4">Featured</Badge>
                    )}
                    <div className="text-gold text-5xl font-display leading-none mb-4">&ldquo;</div>
                    <blockquote className="font-body text-base text-muted leading-relaxed mb-6">
                      {item.quote}
                    </blockquote>
                    <footer className="border-t border-border/50 pt-4">
                      {item.author && (
                        <p className="font-mono text-xs text-muted/60 tracking-wide">{item.author}</p>
                      )}
                      {item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs text-gold tracking-widest uppercase hover:text-gold-light transition-colors"
                        >
                          {item.publication} →
                        </a>
                      ) : (
                        <p className="font-mono text-xs text-gold tracking-widest uppercase">
                          {item.publication}
                        </p>
                      )}
                    </footer>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Press kit CTA */}
          <div className="mt-16 border border-border bg-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                Media
              </p>
              <p className="font-display text-2xl text-cream">{t('pressKit')}</p>
              <p className="font-body text-sm text-muted mt-1">
                High-res photos, biography, and press materials available on request.
              </p>
            </div>
            <a href="mailto:contact@eleannapitsikaki.de">
              <button className="px-6 py-2.5 text-sm font-body tracking-wide border border-gold text-gold hover:bg-gold hover:text-ink transition-colors">
                Request Press Kit
              </button>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
