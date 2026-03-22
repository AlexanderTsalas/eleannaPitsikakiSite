'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/stripe'
import { CheckoutButton } from './CheckoutButton'
import type { Product } from '@/types/product'

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const tShop = useTranslations('shop')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-surface border border-border max-w-lg mx-auto lg:mx-0 w-full">
        {/* ASSET: product detail image */}
        <Image
          src={product.image_url ?? '/images/placeholder-product.jpg'}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>

      {/* Details */}
      <div className="flex flex-col justify-center">
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="gold">
            {product.type === 'digital' ? tShop('digital') : tShop('merch')}
          </Badge>
        </div>

        <h1 className="font-display text-4xl lg:text-5xl text-cream mb-4 leading-tight">
          {product.name}
        </h1>

        <p className="font-body text-base text-muted leading-relaxed mb-8">
          {product.description}
        </p>

        <div className="flex items-center gap-4 mb-8">
          <p className="font-mono text-3xl text-gold font-semibold">
            {formatPrice(product.price_cents, product.currency)}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <CheckoutButton productId={product.id} productSlug={product.slug} />
          {product.bandcamp_url && (
            <a
              href={product.bandcamp_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-body tracking-wide border border-border text-muted hover:text-gold hover:border-gold/40 transition-colors"
            >
              Also on Bandcamp →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
