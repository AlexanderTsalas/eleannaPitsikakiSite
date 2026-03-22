import type { Metadata } from 'next'
import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/Badge'
import { buildMusicArtistSchema } from '@/lib/structured-data'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'

  return {
    title: 'Biography | Eleanna Pitsikaki',
    description:
      'Eleanna Pitsikaki is one of the most distinctive voices of the qanun on the global music scene. Born in Crete and based in Germany.',
    alternates: {
      canonical: locale === 'de' ? `${base}/biography` : `${base}/${locale}/biography`,
      languages: {
        en: `${base}/en/biography`,
        de: `${base}/biography`,
        el: `${base}/el/biography`,
      },
    },
    openGraph: {
      title: 'Biography | Eleanna Pitsikaki',
      description:
        'Eleanna Pitsikaki is one of the most distinctive voices of the qanun on the global music scene.',
      images: [{ url: '/og/biography.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

const teachingInstitutions = [
  'University of Music Mainz',
  'University of Music and Dance Cologne',
  'Freies Musikzentrum Munich',
  'Landesmusikakademie NRW',
  'University of Music Karlsruhe',
]

export default async function BiographyPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'biography' })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildMusicArtistSchema()) }}
      />

      {/* Hero */}
      <div className="pt-32 pb-16 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">01</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream leading-tight">
            {t('title')}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="bg-ink py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Portrait */}
            <div className="relative aspect-[3/4] overflow-hidden border border-border">
              {/* ASSET: eleanna-portrait-full.jpg — full artist portrait */}
              <Image
                src="/images/eleanna-portrait.jpg"
                alt="Eleanna Pitsikaki — Qanun Artist"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
                priority
              />
            </div>

            {/* Bio text */}
            <div className="lg:col-span-2">
              <p className="font-body text-base text-muted leading-relaxed mb-6">
                {t('shortBio')}
              </p>
              <p className="font-body text-base text-muted leading-relaxed mb-10">
                {/* TODO: replace with full biography text */}
                Eleanna Pitsikaki is a German-Greek qanun player, composer, and educator based in
                Frankfurt am Main. She studied classical qanun at the Conservatory of Athens before
                moving to Germany to pursue advanced studies in music and cultural theory. She holds
                a PhD candidacy at the University of Music Mainz, where her research focuses on
                transcultural music practices and the role of the qanun in contemporary improvised
                music.
              </p>

              {/* Key facts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 border-t border-border pt-8">
                <div>
                  <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                    Instrument
                  </p>
                  <p className="font-body text-sm text-cream">{t('facts.instrument')}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                    Based in
                  </p>
                  <p className="font-body text-sm text-cream">{t('facts.based')}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                    Origin
                  </p>
                  <p className="font-body text-sm text-cream">{t('facts.origin')}</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">
                    PhD Candidate
                  </p>
                  <p className="font-body text-sm text-cream">University of Music Mainz</p>
                </div>
              </div>

              {/* Awards */}
              <div className="mb-10">
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">
                  Awards & Recognition
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="gold">Silver Award — Global Music Awards</Badge>
                  <Badge variant="outline">Preis der deutschen Schallplattenkritik</Badge>
                  <Badge variant="muted">ECM Records — Trickster Orchestra</Badge>
                </div>
              </div>

              {/* Teaching */}
              <div>
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">
                  Teaching Institutions
                </p>
                <ul className="space-y-2">
                  {teachingInstitutions.map((institution) => (
                    <li key={institution} className="flex items-center gap-3">
                      <span className="w-1 h-1 bg-gold rounded-full shrink-0" />
                      <span className="font-body text-sm text-muted">{institution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
