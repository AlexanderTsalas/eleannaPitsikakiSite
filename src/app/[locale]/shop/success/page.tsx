import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { Button } from '@/components/ui/Button'

interface Props {
  params: Promise<{ locale: string }>
}

export default async function ShopSuccessPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'shop' })

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <div className="pt-32 pb-24 bg-ink min-h-screen flex items-center justify-center">
      <div className="max-w-lg mx-auto px-6 text-center">
        {/* Checkmark */}
        <div className="w-16 h-16 border border-gold/40 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C9A96E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 className="font-display text-4xl text-cream mb-4">{t('successTitle')}</h1>
        <p className="font-body text-base text-muted mb-8 leading-relaxed">
          {t('successMessage')}
        </p>

        <div className="h-px w-16 bg-gold mx-auto mb-8" />

        <Link href={localePath('/shop')}>
          <Button variant="outline">{t('backToShop')}</Button>
        </Link>
      </div>
    </div>
  )
}
