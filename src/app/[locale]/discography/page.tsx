import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { PLACEHOLDER_ALBUMS } from '@/lib/placeholder-data'
import { Badge } from '@/components/ui/Badge'
import type { Product } from '@/types/product'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Discography | Eleanna Pitsikaki',
    description: 'Explore the discography of Eleanna Pitsikaki, including the debut album Àroma.',
    alternates: {
      canonical: locale === 'de' ? `${base}/discography` : `${base}/${locale}/discography`,
      languages: {
        en: `${base}/en/discography`,
        de: `${base}/discography`,
        el: `${base}/el/discography`,
      },
    },
    openGraph: {
      title: 'Discography | Eleanna Pitsikaki',
      description: 'Explore the discography of Eleanna Pitsikaki.',
      images: [{ url: '/og/discography.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function DiscographyPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'discography' })
  const displayAlbums = PLACEHOLDER_ALBUMS

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <>
      <div className="pt-32 pb-16 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">02</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayAlbums.map((album) => (
              <div key={album.id} className="group">
                <Link href={localePath(`/discography/${album.slug}`)}>
                  <div className="relative aspect-square overflow-hidden bg-surface border border-border mb-4">
                    {/* ASSET: album cover image */}
                    <Image
                      src={album.image_url ?? '/images/placeholder-album.jpg'}
                      alt={`${album.name} — album cover`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors" />
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge variant="muted">2024</Badge>
                    {album.slug === 'aroma' || album.slug === 'aroma-album' ? (
                      <Badge variant="gold">Silver Award</Badge>
                    ) : null}
                  </div>
                  <h2 className="font-display text-2xl text-cream group-hover:text-gold transition-colors mb-1">
                    {album.name}
                  </h2>
                  <p className="font-body text-sm text-muted line-clamp-2">{album.description}</p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
