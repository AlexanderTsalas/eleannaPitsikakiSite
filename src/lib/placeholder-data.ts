import type { Product } from '@/types/product'
import type { Event } from '@/types/event'

// ---------------------------------------------------------------------------
// Albums / Products
// ---------------------------------------------------------------------------

export const PLACEHOLDER_ALBUMS: Product[] = [
  {
    id: 'aroma-static',
    slug: 'aroma',
    name: 'Àroma',
    description:
      'A sonic diary deeply personal and crafted with care — Eleanna\'s debut album, weaving memory, tradition and jazz improvisation into a transcultural musical journey.',
    price_cents: 1000,
    currency: 'eur',
    type: 'digital',
    stripe_price_id: '',
    image_url: '/images/aroma-cover.jpg',
    bandcamp_url: 'https://eleannapitsikaki.bandcamp.com/album/aroma-2',
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
]

export const PLACEHOLDER_PRODUCTS: Product[] = [
  ...PLACEHOLDER_ALBUMS,
]

export function getProductBySlug(slug: string): Product | null {
  return PLACEHOLDER_PRODUCTS.find((p) => p.slug === slug) ?? null
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

export const PLACEHOLDER_EVENTS: Event[] = [
  {
    id: 'event-1',
    title: 'Àroma — Konzert & Albumvorstellung',
    date: '2026-05-14T20:00:00Z',
    venue: 'Mousonturm',
    city: 'Frankfurt am Main',
    country: 'Germany',
    country_code: 'DE',
    ticket_url: null,
    description: 'Album release concert for Àroma.',
    is_featured: true,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 'event-2',
    title: 'Eleanna Pitsikaki Quartet',
    date: '2026-06-07T19:30:00Z',
    venue: 'Jazzclub Unterfahrt',
    city: 'Munich',
    country: 'Germany',
    country_code: 'DE',
    ticket_url: null,
    description: null,
    is_featured: false,
    created_at: '2025-01-01T00:00:00Z',
  },
  {
    id: 'event-3',
    title: 'Trickster Orchestra — European Tour',
    date: '2026-07-22T21:00:00Z',
    venue: 'Heraklion Philharmonic Hall',
    city: 'Heraklion',
    country: 'Greece',
    country_code: 'GR',
    ticket_url: null,
    description: null,
    is_featured: false,
    created_at: '2025-01-01T00:00:00Z',
  },
]

export function getUpcomingEvents(): Event[] {
  const now = new Date()
  return PLACEHOLDER_EVENTS.filter((e) => new Date(e.date) >= now).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  )
}

export function getPastEvents(): Event[] {
  const now = new Date()
  return PLACEHOLDER_EVENTS.filter((e) => new Date(e.date) < now).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
}

// ---------------------------------------------------------------------------
// Press items
// ---------------------------------------------------------------------------

export interface PressItem {
  id: string
  publication: string
  quote: string
  author: string | null
  url: string | null
  is_featured: boolean
  sort_order: number
}

export const PLACEHOLDER_PRESS: PressItem[] = [
  {
    id: 'press-1',
    publication: 'Deutschlandfunk Kultur',
    quote:
      'Eleanna Pitsikaki transports the qanun into spaces it has never inhabited before — with breathtaking intimacy and a sound that seems to carry centuries of memory.',
    author: null,
    url: null,
    is_featured: true,
    sort_order: 1,
  },
  {
    id: 'press-2',
    publication: 'Global Music Awards',
    quote:
      'Silver Award recipient. Àroma stands as one of the most striking debut recordings in world music this decade.',
    author: null,
    url: null,
    is_featured: true,
    sort_order: 2,
  },
  {
    id: 'press-3',
    publication: 'Jazzzeitung',
    quote:
      'A meditation on rootlessness and belonging, rendered in tones of extraordinary beauty. Pitsikaki is an artist to watch.',
    author: null,
    url: null,
    is_featured: false,
    sort_order: 3,
  },
]

// ---------------------------------------------------------------------------
// News articles
// ---------------------------------------------------------------------------

export interface NewsArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  published_at: string | null
  cover_image_url: string | null
}

export const PLACEHOLDER_NEWS: NewsArticle[] = [
  {
    id: 'news-1',
    slug: 'aroma-silver-award',
    title: 'Àroma Receives Silver Award at Global Music Awards',
    excerpt:
      'Eleanna Pitsikaki\'s debut album Àroma has been awarded the Silver Award at the Global Music Awards, recognising outstanding achievement in world music.',
    content: `Eleanna Pitsikaki's debut album Àroma has been awarded the Silver Award at the Global Music Awards.

The jury praised the album's unique blend of makam, jazz, and ancestral Cretan sounds, calling it "one of the most striking debut recordings in world music this decade."

Àroma was recorded and produced in Frankfurt, and features Eleanna alongside musicians from Germany, Greece, and the Middle East. The album is available on Bandcamp and at select concerts.

This recognition follows nominations at the Preis der deutschen Schallplattenkritik, cementing Eleanna's place as a distinctive voice on the global music scene.`,
    published_at: '2024-09-15T10:00:00Z',
    cover_image_url: '/images/aroma-cover.jpg',
  },
]

export function getArticleBySlug(slug: string): NewsArticle | null {
  return PLACEHOLDER_NEWS.find((a) => a.slug === slug) ?? null
}

// ---------------------------------------------------------------------------
// Static params helpers (for generateStaticParams)
// ---------------------------------------------------------------------------

export const LOCALES = ['de', 'en', 'el'] as const

export function staticParamsForSlug(slugs: string[]) {
  return slugs.flatMap((slug) =>
    LOCALES.map((locale) => ({ locale, slug }))
  )
}
