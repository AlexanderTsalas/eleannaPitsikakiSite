import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { Hero } from '@/components/sections/Hero'
import { BiographySection } from '@/components/sections/BiographySection'
import { DiscographyGrid } from '@/components/sections/DiscographyGrid'
import { EventsList } from '@/components/sections/EventsList'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { PressSection } from '@/components/sections/PressSection'
import { buildMusicArtistSchema } from '@/lib/structured-data'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const canonicalBase = 'https://eleannapitsikaki.de'

  return {
    title: 'Eleanna Pitsikaki — Qanun Artist',
    description:
      'Eleanna Pitsikaki is one of the most distinctive voices of the qanun on the global music scene. Born in Crete and based in Germany.',
    alternates: {
      canonical: locale === 'de' ? canonicalBase : `${canonicalBase}/${locale}`,
      languages: {
        en: `${canonicalBase}/en`,
        de: canonicalBase,
        el: `${canonicalBase}/el`,
      },
    },
    openGraph: {
      title: 'Eleanna Pitsikaki — Qanun Artist',
      description:
        'Eleanna Pitsikaki is one of the most distinctive voices of the qanun on the global music scene.',
      images: [{ url: '/og/home.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildMusicArtistSchema()) }}
      />
      <Hero />
      <BiographySection />
      <DiscographyGrid />
      <EventsList />
      <ProjectsSection />
      <PressSection />
    </>
  )
}
