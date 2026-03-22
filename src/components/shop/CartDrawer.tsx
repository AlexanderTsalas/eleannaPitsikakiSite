'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { X, ShoppingBag } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

interface CartItem {
  productId: string
  productSlug: string
  name: string
  price_cents: number
  currency: string
  quantity: number
  image_url: string | null
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === item.productId)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            }
          }
          return { items: [...state.items, { ...item, quantity: 1 }] }
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
        })),

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
    }),
    { name: 'eleanna-cart' }
  )
)

export function CartDrawer() {
  const tShop = useTranslations('shop')
  const { items, isOpen, closeCart, removeItem } = useCart()

  const total = items.reduce((sum, item) => sum + item.price_cents * item.quantity, 0)
  const currency = items[0]?.currency ?? 'eur'

  const formatPrice = (cents: number) =>
    new Intl.NumberFormat('de-DE', { style: 'currency', currency: currency.toUpperCase() }).format(
      cents / 100
    )

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full z-50 w-full sm:w-96 bg-surface border-l border-border flex flex-col transition-transform duration-300',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-gold" />
            <span className="font-mono text-sm tracking-widest uppercase text-cream">
              {tShop('cart')}
            </span>
            <span className="font-mono text-xs text-muted">({items.length})</span>
          </div>
          <button
            onClick={closeCart}
            className="text-muted hover:text-cream transition-colors"
            aria-label={tShop('continueShopping')}
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={40} className="text-border mb-4" />
              <p className="font-body text-sm text-muted">{tShop('emptyCart')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4 py-4 border-b border-border">
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-sm text-cream truncate">{item.name}</p>
                    <p className="font-mono text-xs text-gold mt-1">
                      {formatPrice(item.price_cents)}
                    </p>
                    <p className="font-mono text-xs text-muted mt-1">
                      {tShop('quantity')}: {item.quantity}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-muted hover:text-red-400 transition-colors shrink-0 self-start mt-1"
                    aria-label={tShop('remove')}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-muted tracking-widest uppercase">
                {tShop('orderTotal')}
              </span>
              <span className="font-mono text-lg text-gold font-semibold">
                {formatPrice(total)}
              </span>
            </div>
            <Button variant="primary" size="lg" className="w-full">
              {tShop('checkout')}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
