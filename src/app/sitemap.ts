import type { MetadataRoute } from 'next'
import { PLACEHOLDER_ALBUMS, PLACEHOLDER_NEWS } from '@/lib/placeholder-data'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eleannapitsikaki.de'

const locales = ['de', 'en', 'el'] as const
type Locale = (typeof locales)[number]

function localizedUrl(locale: Locale, path: string): string {
  if (locale === 'de') return `${BASE_URL}${path}`
  return `${BASE_URL}/${locale}${path}`
}

const staticRoutes = [
  { path: '/', priority: 1.0 },
  { path: '/biography', priority: 0.8 },
  { path: '/discography', priority: 0.9 },
  { path: '/tours', priority: 0.8 },
  { path: '/projects', priority: 0.7 },
  { path: '/teaching', priority: 0.7 },
  { path: '/press', priority: 0.7 },
  { path: '/shop', priority: 0.8 },
  { path: '/contact', priority: 0.7 },
  { path: '/news', priority: 0.7 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // TODO: replace with Supabase queries when credentials are ready
  const productSlugs = PLACEHOLDER_ALBUMS.map((a) => a.slug)
  const newsSlugs = PLACEHOLDER_NEWS.map((a) => a.slug)

  const entries: MetadataRoute.Sitemap = []

  // Static routes × locales
  for (const route of staticRoutes) {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, route.path),
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route.priority,
      })
    }
  }

  // Product pages
  for (const slug of productSlugs) {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, `/shop/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  // Album (discography) pages
  for (const slug of productSlugs) {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, `/discography/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  }

  // News articles
  for (const slug of newsSlugs) {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, `/news/${slug}`),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  }

  return entries
}
