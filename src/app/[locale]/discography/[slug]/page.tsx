import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { RatingForm } from '@/components/ratings/RatingForm'
import { RatingDisplay } from '@/components/ratings/RatingDisplay'
import { AggregateStars } from '@/components/ratings/AggregateStars'
import { buildMusicAlbumSchema } from '@/lib/structured-data'
import { getProductBySlug, staticParamsForSlug, PLACEHOLDER_ALBUMS } from '@/lib/placeholder-data'
import type { AggregateRating } from '@/types/rating'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

const EMPTY_RATINGS: AggregateRating = { count: 0, average: 0 }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const album = getProductBySlug(slug)
  if (!album) return {}

  const base = 'https://eleannapitsikaki.de'
  return {
    title: `${album.name} | Eleanna Pitsikaki`,
    description: album.description,
    alternates: {
      canonical:
        locale === 'de'
          ? `${base}/discography/${slug}`
          : `${base}/${locale}/discography/${slug}`,
      languages: {
        en: `${base}/en/discography/${slug}`,
        de: `${base}/discography/${slug}`,
        el: `${base}/el/discography/${slug}`,
      },
    },
    openGraph: {
      title: `${album.name} | Eleanna Pitsikaki`,
      description: album.description,
      images: album.image_url
        ? [{ url: album.image_url, width: 1200, height: 1200 }]
        : [{ url: '/og/discography.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export function generateStaticParams() {
  return staticParamsForSlug(PLACEHOLDER_ALBUMS.map((a) => a.slug))
}

export default async function AlbumPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations({ locale, namespace: 'discography' })

  const resolvedAlbum = getProductBySlug(slug)
  if (!resolvedAlbum) notFound()

  const ratings: never[] = []
  const aggregate = EMPTY_RATINGS

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildMusicAlbumSchema(resolvedAlbum, aggregate)),
        }}
      />

      <div className="pt-32 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Breadcrumb */}
          <p className="font-mono text-xs text-muted tracking-widest uppercase mb-8">
            Discography / {resolvedAlbum.name}
          </p>

          {/* Main */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 pb-16">
            {/* Cover */}
            <div className="relative aspect-square overflow-hidden border border-border max-w-lg w-full">
              {/* ASSET: aroma-cover.jpg — Àroma album cover art */}
              <Image
                src={resolvedAlbum.image_url ?? '/images/placeholder-album.jpg'}
                alt={`${resolvedAlbum.name} — album cover`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Details */}
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="gold">Debut Album</Badge>
                <Badge variant="outline">Silver Award — Global Music Awards</Badge>
              </div>

              <h1 className="font-display text-5xl lg:text-6xl text-cream mb-4 leading-tight">
                {resolvedAlbum.name}
              </h1>

              <AggregateStars aggregate={aggregate} />

              <p className="font-body text-base text-muted leading-relaxed mt-6 mb-8">
                {resolvedAlbum.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {resolvedAlbum.bandcamp_url && (
                  <a
                    href={resolvedAlbum.bandcamp_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="lg">
                      {t('buyOn')} →
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Ratings section */}
          <div className="border-t border-border py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Reviews list */}
              <div>
                <h2 className="font-display text-2xl text-cream mb-6">{t('reviews')}</h2>
                <RatingDisplay ratings={ratings} />
              </div>

              {/* Write review */}
              <div>
                <h2 className="font-display text-2xl text-cream mb-6">{t('writeReview')}</h2>
                <RatingForm entityType="album" entityId={resolvedAlbum.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
