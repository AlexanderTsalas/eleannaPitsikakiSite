'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { useCart } from '@/components/shop/CartDrawer'
import { Button } from '@/components/ui/Button'
import { X } from 'lucide-react'

export default function CartPage() {
  const tShop = useTranslations('shop')
  const locale = useLocale()
  const { items, removeItem, updateQuantity } = useCart()

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  const total = items.reduce((sum, item) => sum + item.price_cents * item.quantity, 0)
  const currency = items[0]?.currency ?? 'eur'

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(cents / 100)

  return (
    <div className="pt-32 pb-24 bg-ink min-h-screen">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <h1 className="font-display text-5xl text-cream mb-12">{tShop('cart')}</h1>

        {items.length === 0 ? (
          <div className="text-center py-24 border border-border">
            <p className="font-body text-muted mb-6">{tShop('emptyCart')}</p>
            <Link href={localePath('/shop')}>
              <Button variant="outline">{tShop('continueShopping')}</Button>
            </Link>
          </div>
        ) : (
          <>
            <div className="divide-y divide-border border-t border-b border-border mb-8">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-4 py-6">
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-base text-cream">{item.name}</p>
                    <p className="font-mono text-sm text-gold mt-1">
                      {formatPrice(item.price_cents)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-7 h-7 border border-border text-muted hover:text-cream hover:border-gold transition-colors text-sm"
                    >
                      −
                    </button>
                    <span className="font-mono text-sm text-cream w-6 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-7 h-7 border border-border text-muted hover:text-cream hover:border-gold transition-colors text-sm"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-mono text-sm text-cream w-20 text-right">
                    {formatPrice(item.price_cents * item.quantity)}
                  </p>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-muted hover:text-red-400 transition-colors"
                    aria-label={tShop('remove')}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mb-8">
              <p className="font-mono text-sm text-muted tracking-widest uppercase">
                {tShop('orderTotal')}
              </p>
              <p className="font-mono text-2xl text-gold font-semibold">{formatPrice(total)}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href={localePath('/shop')}>
                <Button variant="ghost">{tShop('continueShopping')}</Button>
              </Link>
              <Button variant="primary" size="lg">
                {tShop('checkout')}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
