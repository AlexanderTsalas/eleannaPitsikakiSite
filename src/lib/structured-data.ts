import type { Product } from '@/types/product'
import type { Event } from '@/types/event'
import type { AggregateRating } from '@/types/rating'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://eleannapitsikaki.de'

/**
 * Builds JSON-LD schema for Eleanna Pitsikaki as a MusicArtist.
 */
export function buildMusicArtistSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicArtist',
    name: 'Eleanna Pitsikaki',
    url: SITE_URL,
    sameAs: [
      'https://eleannapitsikaki.bandcamp.com',
      'https://www.youtube.com/@eleannapitsikaki',
      'https://www.instagram.com/eleanna.pitsikaki/',
      'https://www.bandsintown.com/a/15628303-eleanna-pitsikaki',
    ],
    genre: ['World Music', 'Jazz', 'Transcultural Music', 'Ottoman Classical Music'],
    instrument: ['Qanun'],
    award: 'Silver Award, Global Music Awards (Album: Àroma)',
    description:
      'Eleanna Pitsikaki is one of the most distinctive voices of the qanun on the global music scene. Born in Crete and based in Germany, she weaves together makam, jazz, and ancestral sound into a contemporary transcultural language.',
    birthPlace: {
      '@type': 'Place',
      name: 'Crete, Greece',
    },
    homeLocation: {
      '@type': 'Place',
      name: 'Frankfurt, Germany',
    },
    image: `${SITE_URL}/images/eleanna-pitsikaki.jpg`,
  }
}

/**
 * Builds JSON-LD schema for a MusicAlbum with optional AggregateRating.
 */
export function buildMusicAlbumSchema(
  album: {
    name: string
    slug: string
    description: string
    image_url?: string | null
    bandcamp_url?: string | null
  },
  ratings?: AggregateRating
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MusicAlbum',
    name: album.name,
    url: `${SITE_URL}/discography/${album.slug}`,
    description: album.description,
    byArtist: {
      '@type': 'MusicArtist',
      name: 'Eleanna Pitsikaki',
    },
  }

  if (album.image_url) schema.image = album.image_url
  if (album.bandcamp_url) schema.sameAs = album.bandcamp_url

  if (ratings && ratings.count > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: ratings.average.toFixed(1),
      reviewCount: ratings.count,
      bestRating: 5,
      worstRating: 1,
    }
  }

  return schema
}

/**
 * Builds JSON-LD schema for a live Event.
 */
export function buildEventSchema(event: Event): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.date,
    location: {
      '@type': 'Place',
      name: event.venue,
      address: {
        '@type': 'PostalAddress',
        addressLocality: event.city,
        addressCountry: event.country_code,
      },
    },
    performer: {
      '@type': 'MusicArtist',
      name: 'Eleanna Pitsikaki',
    },
    url: event.ticket_url ?? `${SITE_URL}/tours`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  }
}

/**
 * Builds JSON-LD schema for a Product with optional AggregateRating.
 */
export function buildProductSchema(
  product: Product,
  ratings?: AggregateRating
): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    url: `${SITE_URL}/shop/${product.slug}`,
    offers: {
      '@type': 'Offer',
      price: (product.price_cents / 100).toFixed(2),
      priceCurrency: product.currency.toUpperCase(),
      availability: product.is_active
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  }

  if (product.image_url) schema.image = product.image_url

  if (ratings && ratings.count > 0) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: ratings.average.toFixed(1),
      reviewCount: ratings.count,
      bestRating: 5,
      worstRating: 1,
    }
  }

  return schema
}

/**
 * Builds JSON-LD schema for the WebSite with SearchAction.
 */
export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Eleanna Pitsikaki',
    url: SITE_URL,
    description:
      'Official website of Eleanna Pitsikaki — Qanun Artist, Award-Winner, Transcultural Sound Explorer.',
    inLanguage: ['en', 'de', 'el'],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}
