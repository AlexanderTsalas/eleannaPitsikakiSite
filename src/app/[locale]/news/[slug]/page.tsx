import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { getArticleBySlug, staticParamsForSlug, PLACEHOLDER_NEWS } from '@/lib/placeholder-data'
import { formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  published_at: string | null
  cover_image_url: string | null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}
  const base = 'https://eleannapitsikaki.de'
  return {
    title: `${article.title} | Eleanna Pitsikaki`,
    description: article.excerpt,
    alternates: {
      canonical: locale === 'de' ? `${base}/news/${slug}` : `${base}/${locale}/news/${slug}`,
      languages: {
        en: `${base}/en/news/${slug}`,
        de: `${base}/news/${slug}`,
        el: `${base}/el/news/${slug}`,
      },
    },
    openGraph: {
      title: `${article.title} | Eleanna Pitsikaki`,
      description: article.excerpt,
      images: article.cover_image_url
        ? [{ url: article.cover_image_url, width: 1200, height: 630 }]
        : [{ url: '/og/news.jpg', width: 1200, height: 630 }],
      locale,
    },
  }
}

export function generateStaticParams() {
  return staticParamsForSlug(PLACEHOLDER_NEWS.map((a) => a.slug))
}

export default async function NewsArticlePage({ params }: Props) {
  const { locale, slug } = await params
  const t = await getTranslations({ locale, namespace: 'news' })
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const localePath = (href: string) => (locale === 'de' ? href : `/${locale}${href}`)

  return (
    <div className="pt-32 pb-24 bg-ink">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        {/* Back */}
        <Link
          href={localePath('/news')}
          className="inline-flex items-center gap-2 font-mono text-xs text-muted tracking-widest uppercase hover:text-gold transition-colors mb-10"
        >
          ← {t('backToNews')}
        </Link>

        {/* Meta */}
        {article.published_at && (
          <p className="font-mono text-xs text-muted tracking-widest uppercase mb-4">
            {formatDate(
              article.published_at,
              locale === 'el' ? 'el-GR' : locale === 'en' ? 'en-GB' : 'de-DE'
            )}
          </p>
        )}

        <h1 className="font-display text-4xl lg:text-5xl text-cream mb-6 leading-tight">
          {article.title}
        </h1>

        <p className="font-body text-lg text-muted leading-relaxed mb-8 border-l-2 border-gold pl-4">
          {article.excerpt}
        </p>

        <div className="h-px w-full bg-border mb-8" />

        {/* Content */}
        <div className="font-body text-base text-muted leading-relaxed space-y-4">
          {article.content.split('\n').map((paragraph, i) =>
            paragraph.trim() ? (
              <p key={i}>{paragraph}</p>
            ) : null
          )}
        </div>
      </div>
    </div>
  )
}
