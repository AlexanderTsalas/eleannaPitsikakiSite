import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Teaching | Eleanna Pitsikaki',
    description: 'Eleanna Pitsikaki teaches qanun and transcultural music at leading German music universities.',
    alternates: {
      canonical: locale === 'de' ? `${base}/teaching` : `${base}/${locale}/teaching`,
      languages: {
        en: `${base}/en/teaching`,
        de: `${base}/teaching`,
        el: `${base}/el/teaching`,
      },
    },
    openGraph: {
      title: 'Teaching | Eleanna Pitsikaki',
      description: 'Eleanna Pitsikaki teaches qanun and transcultural music.',
      images: [{ url: '/og/teaching.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

const institutions = [
  {
    name: 'University of Music Mainz',
    city: 'Mainz',
    country: 'DE',
    role: 'Lecturer — Qanun & Transcultural Music',
  },
  {
    name: 'University of Music and Dance Cologne',
    city: 'Cologne',
    country: 'DE',
    role: 'Guest Lecturer',
  },
  {
    name: 'Freies Musikzentrum Munich',
    city: 'Munich',
    country: 'DE',
    role: 'Workshop Leader',
  },
  {
    name: 'Landesmusikakademie NRW',
    city: 'Heek',
    country: 'DE',
    role: 'Workshop Leader',
  },
  {
    name: 'University of Music Karlsruhe',
    city: 'Karlsruhe',
    country: 'DE',
    role: 'Guest Lecturer',
  },
]

const workshopTopics = [
  'Qanun technique for intermediate and advanced players',
  'Introduction to Maqam theory and practice',
  'Transcultural improvisation — bridging musical traditions',
  'The qanun in contemporary jazz and improvised music',
  'Eastern Mediterranean music history and aesthetics',
]

export default async function TeachingPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'teaching' })

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">05</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left column */}
            <div>
              <p className="font-body text-base text-muted leading-relaxed mb-12">
                {t('intro')}
              </p>

              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6">
                {t('institutions')}
              </h2>
              <div className="space-y-px">
                {institutions.map((inst) => (
                  <div key={inst.name} className="flex items-start gap-4 py-4 border-b border-border/50">
                    <span className="font-mono text-xs text-muted/40 mt-1 w-6 shrink-0">🇩🇪</span>
                    <div>
                      <p className="font-body text-sm text-cream">{inst.name}</p>
                      <p className="font-mono text-xs text-muted tracking-wide mt-0.5">{inst.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div>
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6">
                {t('workshops')}
              </h2>
              <p className="font-body text-sm text-muted leading-relaxed mb-8">
                {t('workshopsDescription')}
              </p>

              <div className="space-y-3 mb-10">
                {workshopTopics.map((topic, i) => (
                  <div key={i} className="flex items-start gap-3 border border-border bg-surface p-4">
                    <span className="font-mono text-xs text-gold mt-0.5 shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="font-body text-sm text-muted leading-relaxed">{topic}</p>
                  </div>
                ))}
              </div>

              <Link href={localePath('/contact')}>
                <Button variant="outline" size="lg">
                  Inquire About Workshops
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
