import Image from 'next/image'
import Link from 'next/link'
import { getTranslations, getLocale } from 'next-intl/server'
import { Badge } from '@/components/ui/Badge'
import { PLACEHOLDER_ALBUMS } from '@/lib/placeholder-data'

export async function DiscographyGrid() {
  const t = await getTranslations('discography')
  const tCommon = await getTranslations('common')
  const locale = await getLocale()
  const albums = PLACEHOLDER_ALBUMS

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <section className="py-24 lg:py-32 bg-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-xs text-muted tracking-widest uppercase">02</span>
          <div className="h-px flex-1 bg-border max-w-[60px]" />
          <span className="font-mono text-xs text-gold tracking-widest uppercase">
            {t('title')}
          </span>
        </div>

        <div className="flex items-end justify-between mb-10">
          <h2 className="font-display text-4xl lg:text-5xl text-cream">{t('title')}</h2>
          <Link
            href={localePath('/discography')}
            className="hidden sm:inline-flex items-center gap-2 font-mono text-xs text-gold tracking-widest uppercase hover:gap-3 transition-all"
          >
            {tCommon('viewAll')} <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album) => (
            <div key={album.id} className="group">
              <Link href={localePath(`/discography/${album.slug}`)}>
                <div className="relative aspect-square overflow-hidden bg-surface border border-border mb-4">
                  {/* ASSET: aroma-cover.jpg — album cover art */}
                  <Image
                    src={album.image_url ?? '/images/placeholder-album.jpg'}
                    alt={`${album.name} — album cover`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300" />
                </div>
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-1">2024</p>
                <h3 className="font-display text-xl text-cream group-hover:text-gold transition-colors">
                  {album.name}
                </h3>
                <div className="flex gap-2 mt-2">
                  <Badge variant="gold">Debut Album</Badge>
                  <Badge variant="outline">Silver Award</Badge>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
