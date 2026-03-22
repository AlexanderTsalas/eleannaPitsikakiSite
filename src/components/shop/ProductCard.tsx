'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { Badge } from '@/components/ui/Badge'
import { formatPrice } from '@/lib/stripe'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const tShop = useTranslations('shop')
  const locale = useLocale()

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <div className="group border border-border bg-surface hover:border-gold/40 transition-colors">
      <Link href={localePath(`/shop/${product.slug}`)}>
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-ink">
          {/* ASSET: product cover image */}
          <Image
            src={product.image_url ?? '/images/placeholder-product.jpg'}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
          {/* Type badge */}
          <div className="absolute top-3 left-3">
            <Badge variant="gold">
              {product.type === 'digital' ? tShop('digital') : tShop('merch')}
            </Badge>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-display text-lg text-cream group-hover:text-gold transition-colors mb-1">
            {product.name}
          </h3>
          <p className="font-body text-xs text-muted line-clamp-2 mb-3">{product.description}</p>
          <p className="font-mono text-sm text-gold font-semibold">
            {formatPrice(product.price_cents, product.currency)}
          </p>
        </div>
      </Link>
    </div>
  )
}
