import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Instagram, Youtube } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'Contact | Eleanna Pitsikaki',
    description: 'Get in touch with Eleanna Pitsikaki for bookings, press, and teaching inquiries.',
    alternates: {
      canonical: locale === 'de' ? `${base}/contact` : `${base}/${locale}/contact`,
      languages: {
        en: `${base}/en/contact`,
        de: `${base}/contact`,
        el: `${base}/el/contact`,
      },
    },
    openGraph: {
      title: 'Contact | Eleanna Pitsikaki',
      description: 'Get in touch with Eleanna Pitsikaki.',
      images: [{ url: '/og/contact.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">Contact</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Social links */}
              <div>
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">
                  {t('socialLinks')}
                </p>
                <div className="space-y-3">
                  <a
                    href="https://www.instagram.com/eleanna.pitsikaki/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm text-muted hover:text-gold transition-colors"
                  >
                    <Instagram size={14} />
                    @eleanna.pitsikaki
                  </a>
                  <a
                    href="https://www.youtube.com/@eleannapitsikaki"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm text-muted hover:text-gold transition-colors"
                  >
                    <Youtube size={14} />
                    YouTube
                  </a>
                  <a
                    href="https://eleannapitsikaki.bandcamp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm text-muted hover:text-gold transition-colors"
                  >
                    <span className="text-xs font-bold">bc</span>
                    Bandcamp
                  </a>
                  <a
                    href="https://www.bandsintown.com/a/15628303-eleanna-pitsikaki"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-body text-sm text-muted hover:text-gold transition-colors"
                  >
                    <span className="text-xs font-bold">bit</span>
                    BandsInTown
                  </a>
                </div>
              </div>

              {/* Booking note */}
              <div className="border border-border bg-surface p-6">
                <p className="font-mono text-xs text-gold tracking-widest uppercase mb-2">
                  Bookings
                </p>
                <p className="font-body text-sm text-muted leading-relaxed">
                  {t('bookingAgent')}
                </p>
              </div>

              {/* Based in */}
              <div>
                <p className="font-mono text-xs text-muted tracking-widest uppercase mb-2">
                  Based in
                </p>
                <p className="font-body text-sm text-cream">Frankfurt am Main, Germany</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
