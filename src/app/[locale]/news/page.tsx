import type { Metadata } from 'next'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { PLACEHOLDER_NEWS } from '@/lib/placeholder-data'
import { formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ locale: string }>
}

interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  published_at: string | null
  cover_image_url: string | null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const base = 'https://eleannapitsikaki.de'
  return {
    title: 'News | Eleanna Pitsikaki',
    description: 'Latest news from Eleanna Pitsikaki.',
    alternates: {
      canonical: locale === 'de' ? `${base}/news` : `${base}/${locale}/news`,
      languages: {
        en: `${base}/en/news`,
        de: `${base}/news`,
        el: `${base}/el/news`,
      },
    },
  }
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'news' })
  const articles = PLACEHOLDER_NEWS

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <>
      <div className="pt-32 pb-8 bg-ink">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="font-mono text-xs text-gold tracking-widest uppercase mb-4">News</p>
          <h1 className="font-display text-5xl lg:text-7xl text-cream">{t('title')}</h1>
        </div>
      </div>

      <div className="bg-ink pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {articles.length === 0 ? (
            <p className="font-body text-muted py-24 text-center border border-border">
              {t('noNews')}
            </p>
          ) : (
            <div className="divide-y divide-border border-t border-b border-border">
              {articles.map((article) => (
                <div key={article.id} className="py-8 group">
                  <Link href={localePath(`/news/${article.slug}`)}>
                    <div className="flex items-start justify-between gap-8">
                      <div className="flex-1">
                        {article.published_at && (
                          <p className="font-mono text-xs text-muted tracking-widest uppercase mb-2">
                            {formatDate(article.published_at, locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-GB' : 'de-DE')}
                          </p>
                        )}
                        <h2 className="font-display text-2xl text-cream group-hover:text-gold transition-colors mb-2">
                          {article.title}
                        </h2>
                        <p className="font-body text-sm text-muted leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-gold tracking-widest uppercase shrink-0 mt-1 group-hover:gap-3 transition-all">
                        {t('readMore')} →
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
