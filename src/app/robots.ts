import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eleannapitsikaki.de'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/shop/cart', '/shop/success'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
