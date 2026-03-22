'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'

interface CheckoutButtonProps {
  productId: string
  productSlug: string
  quantity?: number
}

export function CheckoutButton({
  productId,
  productSlug: _productSlug,
  quantity = 1,
}: CheckoutButtonProps) {
  const tShop = useTranslations('shop')
  const tErrors = useTranslations('errors')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleCheckout = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity }),
      })

      if (!res.ok) {
        const data = (await res.json()) as { error?: string }
        throw new Error(data.error ?? 'Checkout failed')
      }

      const { url } = (await res.json()) as { url: string }
      window.location.href = url
    } catch (err) {
      setError(err instanceof Error ? err.message : tErrors('generic'))
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        onClick={handleCheckout}
        isLoading={isLoading}
        size="lg"
        variant="primary"
        className="w-full sm:w-auto"
      >
        {tShop('buyNow')}
      </Button>
      {error && (
        <p className="font-mono text-xs text-red-400">{error}</p>
      )}
    </div>
  )
}
