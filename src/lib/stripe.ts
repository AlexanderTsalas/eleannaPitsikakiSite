import Stripe from 'stripe'

/**
 * Singleton Stripe client instance.
 * Initialized with the secret key and latest stable API version.
 */
// TODO: replace placeholder key with real one from dashboard.stripe.com
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? 'sk_test_placeholder', {
  apiVersion: '2025-02-24.acacia',
  typescript: true,
})

/**
 * Formats a price in cents to a localized currency string.
 * @param cents - Price in smallest currency unit (e.g. 1000 = €10.00)
 * @param currency - ISO 4217 currency code (default: 'eur')
 * @param locale - BCP 47 locale tag (default: 'de-DE')
 */
export function formatPrice(
  cents: number,
  currency = 'eur',
  locale = 'de-DE'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(cents / 100)
}
