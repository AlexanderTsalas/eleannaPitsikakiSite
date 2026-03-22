import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { ProductDetail } from '@/components/shop/ProductDetail'
import { RatingForm } from '@/components/ratings/RatingForm'
import { RatingDisplay } from '@/components/ratings/RatingDisplay'
import { AggregateStars } from '@/components/ratings/AggregateStars'
import { buildProductSchema } from '@/lib/structured-data'
import { getProductBySlug, staticParamsForSlug, PLACEHOLDER_PRODUCTS } from '@/lib/placeholder-data'
import type { AggregateRating } from '@/types/rating'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

const EMPTY_RATINGS: AggregateRating = { count: 0, average: 0 }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return {}
  const base = 'https://eleannapitsikaki.de'
  return {
    title: `${product.name} | Eleanna Pitsikaki`,
    description: product.description,
    alternates: {
      canonical: locale === 'de' ? `${base}/shop/${slug}` : `${base}/${locale}/shop/${slug}`,
      languages: {
        en: `${base}/en/shop/${slug}`,
        de: `${base}/shop/${slug}`,
        el: `${base}/el/shop/${slug}`,
      },
    },
    openGraph: {
      title: `${product.name} | Eleanna Pitsikaki`,
      description: product.description,
      images: product.image_url
        ? [{ url: product.image_url, width: 1200, height: 1200 }]
        : [{ url: '/og/shop.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export function generateStaticParams() {
  return staticParamsForSlug(PLACEHOLDER_PRODUCTS.map((p) => p.slug))
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations({ locale, namespace: 'shop' })
  const product = getProductBySlug(slug)
  if (!product) notFound()

  const ratings: never[] = []
  const aggregate = EMPTY_RATINGS

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildProductSchema(product, aggregate)),
        }}
      />

      <div className="pt-32 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-16">
          <p className="font-mono text-xs text-muted tracking-widest uppercase mb-8">
            Shop / {product.name}
          </p>
          <ProductDetail product={product} />
          <div className="mt-4">
            <AggregateStars aggregate={aggregate} />
          </div>
        </div>

        <div className="border-t border-border">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="font-display text-2xl text-cream mb-6">Reviews</h2>
                <RatingDisplay ratings={ratings} />
              </div>
              <div>
                <h2 className="font-display text-2xl text-cream mb-6">Write a Review</h2>
                <RatingForm entityType="product" entityId={product.id} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
