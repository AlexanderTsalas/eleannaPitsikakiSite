import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { ProductCard } from '@/components/shop/ProductCard'
import { PLACEHOLDER_PRODUCTS } from '@/lib/placeholder-data'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Shop | Eleanna Pitsikaki',
    description: 'Buy music and merchandise from Eleanna Pitsikaki.',
    alternates: {
      canonical: locale === 'de' ? `${base}/shop` : `${base}/${locale}/shop`,
      languages: {
        en: `${base}/en/shop`,
        de: `${base}/shop`,
        el: `${base}/el/shop`,
      },
    },
    openGraph: {
      title: 'Shop | Eleanna Pitsikaki',
      description: 'Buy music and merchandise from Eleanna Pitsikaki.',
      images: [{ url: '/og/shop.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function ShopPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'shop' })
  const products = PLACEHOLDER_PRODUCTS

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">Shop</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {products.length === 0 ? (
            <p className="font-body text-muted py-24 text-center border border-border">
              {t('emptyCart')}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
