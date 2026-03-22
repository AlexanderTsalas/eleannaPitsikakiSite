# Eleanna Pitsikaki — Website Revamp
## Full Implementation Plan + Claude Agent One-Shot Prompt
### Stack: Next.js 15 · TypeScript · Supabase · Tailwind CSS · Stripe · i18n (EN/DE/EL)

---

## PART 1 — IMPLEMENTATION PLAN

---

### 1. Project Overview

A full ground-up rebuild of `eleannapitsikaki.de` — the personal artist website of Eleanna Pitsikaki, a Greek qanun musician based in Germany. The new site replaces a WordPress one-page scroll site with a technically modern, SEO-perfect, multilingual Next.js 15 application that adds:

- **Checkout** — digital album/merchandise purchases via Stripe
- **Ratings** — fan concert/album review system with star ratings
- **Full i18n** — English, German, Greek
- **Structured Data** — MusicArtist, Event, Product schemas for Google rich results
- **Performance** — Core Web Vitals 90+ on all metrics

---

### 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Server Components, ISR, image optimization |
| Language | TypeScript 5.x (strict) | Type safety across all layers |
| Styling | Tailwind CSS v4 | Utility-first, JIT, design tokens |
| Database | Supabase (PostgreSQL) | Auth, realtime, row-level security |
| Payments | Stripe (Checkout Sessions) | PCI-compliant, webhook-ready |
| Email | Resend + React Email | Order confirmation, contact form |
| i18n | next-intl | App Router–native, locale routing |
| Media | Cloudinary | Artist photos, album art, video |
| Analytics | Vercel Analytics + Plausible | Privacy-first |
| Forms | React Hook Form + Zod | Type-safe, schema-validated |
| Deployment | Vercel | Edge network, serverless, CI/CD |

---

### 3. Site Architecture

```
eleannapitsikaki.de/
├── [locale]/                   ← en | de | el
│   ├── page.tsx                ← Home (hero, bio preview, latest events)
│   ├── biography/page.tsx      ← Full biography + timeline
│   ├── discography/
│   │   ├── page.tsx            ← Album grid
│   │   └── [slug]/page.tsx     ← Album detail + tracklist + ratings + buy
│   ├── tours/page.tsx          ← All concerts / events list + map
│   ├── projects/page.tsx       ← Trickster Orchestra, OMOPO, Bridges, etc.
│   ├── teaching/
│   │   ├── page.tsx            ← Lessons + workshops overview
│   │   └── workshops/page.tsx  ← Booking workshops
│   ├── press/page.tsx          ← Awards, reviews, press clips
│   ├── shop/
│   │   ├── page.tsx            ← Shop grid (digital albums, merch)
│   │   ├── [slug]/page.tsx     ← Product detail + add to cart
│   │   ├── cart/page.tsx       ← Cart review
│   │   └── success/page.tsx    ← Post-checkout confirmation
│   ├── contact/page.tsx        ← Contact form + booking inquiry
│   └── news/
│       ├── page.tsx            ← News/blog index
│       └── [slug]/page.tsx     ← News article detail
├── api/
│   ├── checkout/route.ts       ← Stripe checkout session creator
│   ├── webhook/route.ts        ← Stripe webhook handler
│   ├── ratings/route.ts        ← POST/GET ratings
│   └── contact/route.ts        ← Contact form handler (Resend)
```

---

### 4. Database Schema (Supabase / PostgreSQL)

```sql
-- Products (albums, merch, digital downloads)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  type TEXT CHECK (type IN ('album','merch','digital')),
  title_en TEXT, title_de TEXT, title_el TEXT,
  description_en TEXT, description_de TEXT, description_el TEXT,
  price_cents INTEGER NOT NULL,
  currency TEXT DEFAULT 'EUR',
  stripe_price_id TEXT,
  image_url TEXT,
  bandcamp_url TEXT,
  spotify_url TEXT,
  download_url TEXT,        -- for digital products, post-purchase
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ratings (albums and concerts)
CREATE TABLE ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT CHECK (entity_type IN ('album','concert')),
  entity_id TEXT NOT NULL,  -- album slug or concert ID
  reviewer_name TEXT,
  reviewer_email TEXT,
  stars INTEGER CHECK (stars BETWEEN 1 AND 5),
  review_text TEXT,
  verified_purchase BOOLEAN DEFAULT false,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events / Concerts
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  venue TEXT,
  city TEXT,
  country TEXT,
  date DATE NOT NULL,
  time TIME,
  ticket_url TEXT,
  description_en TEXT, description_de TEXT, description_el TEXT,
  bandsintown_id TEXT,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders (post-Stripe)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  stripe_session_id TEXT UNIQUE NOT NULL,
  customer_email TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  currency TEXT DEFAULT 'EUR',
  status TEXT DEFAULT 'pending',
  line_items JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Press / Awards
CREATE TABLE press_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT CHECK (type IN ('award','review','mention')),
  outlet TEXT,
  title TEXT,
  url TEXT,
  quote TEXT,
  date DATE,
  logo_url TEXT,
  active BOOLEAN DEFAULT true
);

-- Contact inquiries
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT,
  subject TEXT,
  message TEXT,
  inquiry_type TEXT CHECK (inquiry_type IN ('booking','press','teaching','general')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

### 5. SEO Architecture

#### 5.1 Metadata Strategy

Every page uses Next.js 15 `generateMetadata()` with:

- `title` — `Page Title | Eleanna Pitsikaki`
- `description` — unique, keyword-rich, 150–160 chars
- `openGraph` — type, title, images (1200×630), locale
- `twitter` — card, title, description, image
- `alternates.canonical` — canonical URL
- `alternates.languages` — hreflang for EN/DE/EL

#### 5.2 Structured Data (JSON-LD)

| Page | Schema Type |
|---|---|
| Home | `MusicArtist`, `WebSite` with `SearchAction` |
| Album detail | `MusicAlbum`, `AggregateRating` |
| Tour/Events | `Event` (one per concert) |
| Shop product | `Product`, `Offer`, `AggregateRating` |
| Press | `Review` blocks |
| Teaching | `EducationOrganization`, `Course` |

#### 5.3 Technical SEO

- `sitemap.ts` — dynamic, covering all locales × pages
- `robots.ts` — allow all, disallow `/api/`, `/cart/`, `/success/`
- All images use `next/image` with descriptive `alt`
- Zero render-blocking resources
- No CLS — skeleton loaders on dynamic content
- BreadcrumbList JSON-LD on all inner pages

---

### 6. Checkout Flow

```
User → /shop/[slug] → "Buy" → POST /api/checkout
  → Stripe Checkout Session (hosted)
  → Stripe redirect → /shop/success?session_id=xxx
  → Webhook POST /api/webhook → orders table update + Resend email
  → If digital: send download link via email
```

**Stripe config:**
- Mode: `payment` (single purchases), `subscription` not needed initially
- Payment methods: `card`, `sepa_debit` (EU-friendly)
- Success/cancel URLs include `{CHECKOUT_SESSION_ID}` for order lookup

---

### 7. Ratings System

- Anonymous (name + optional email) or future Supabase Auth
- Star widget (1–5) + optional text review
- `approved = false` by default; admin panel (or Supabase dashboard) to approve
- Aggregate rating computed per album via SQL view → used in JSON-LD
- Rate limit: 1 rating per email per entity (checked server-side)
- Spam: Cloudflare Turnstile (free tier) on review submission

---

### 8. i18n Strategy (next-intl)

```
messages/
├── en.json
├── de.json
└── el.json
```

- URL structure: `/en/`, `/de/`, `/el/`
- Default locale: `de` (primary market)
- Language switcher in navbar
- All SEO content (meta, JSON-LD, OG) served in active locale
- hreflang alternate links on every page

---

### 9. Performance Targets

| Metric | Target |
|---|---|
| LCP | < 2.5s |
| FID/INP | < 200ms |
| CLS | < 0.1 |
| Lighthouse Score | 95+ (all categories) |
| TTFB | < 200ms (Edge + ISR) |

**Strategies:**
- Hero background: blur placeholder + priority load
- Background video (like current site): deferred, `preload="none"`, play on load
- Font loading: `next/font` with `display: swap`
- Product/event images: `sizes` attribute + responsive srcset
- Route-based code splitting (App Router default)
- ISR revalidation: 3600s for static content, 60s for events/products

---

### 10. Component Structure

```
src/
├── app/
│   └── [locale]/...       ← routes (see architecture above)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── LocaleSwitcher.tsx
│   ├── ui/
│   │   ├── StarRating.tsx
│   │   ├── Button.tsx
│   │   ├── Modal.tsx
│   │   └── Badge.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── BiographySection.tsx
│   │   ├── EventsList.tsx
│   │   ├── DiscographyGrid.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── PressCarousel.tsx
│   │   └── ContactForm.tsx
│   ├── shop/
│   │   ├── ProductCard.tsx
│   │   ├── ProductDetail.tsx
│   │   ├── CartDrawer.tsx
│   │   └── CheckoutButton.tsx
│   └── ratings/
│       ├── RatingForm.tsx
│       ├── RatingDisplay.tsx
│       └── AggregateStars.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   └── server.ts
│   ├── stripe.ts
│   ├── resend.ts
│   └── utils.ts
├── types/
│   ├── product.ts
│   ├── event.ts
│   ├── rating.ts
│   └── order.ts
└── middleware.ts            ← next-intl locale routing
```

---

### 11. Admin / Content Management

- Supabase Studio (built-in) for direct DB management
- Products/events managed via Supabase table editor
- Rating moderation: approve/reject in Supabase
- Future upgrade path: Sanity CMS or custom `/admin` route

---

### 12. Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Stripe
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

# Resend
RESEND_API_KEY=
FROM_EMAIL=hello@eleannapitsikaki.de

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Site
NEXT_PUBLIC_SITE_URL=https://eleannapitsikaki.de
```

---

### 13. Deployment Pipeline

1. **Dev** → Vercel Preview (auto on PR)
2. **Staging** → `staging.eleannapitsikaki.de` (auto on `main`)
3. **Production** → `eleannapitsikaki.de` (manual promote or tag)

CI checks: TypeScript, ESLint, Prettier, Lighthouse CI (score gates)

---

### 14. Content Migration Checklist

- [ ] Biography text (EN/DE/EL)
- [ ] Album "Àroma" — cover art, tracklist, Bandcamp/Spotify links
- [ ] All events from Bandsintown API + manual entries
- [ ] Press items: Global Music Awards Silver, Preis der deutschen Schallplattenkritik nomination
- [ ] Projects: Trickster Orchestra (ECM), OMOPO, Bridges Kammerorchester
- [ ] Teaching: University positions, workshop formats
- [ ] Social links: Instagram, YouTube, Bandcamp, Facebook
- [ ] Hero video: existing `.webm` from current site
- [ ] Press/media photos (high-res from Cloudinary)

---

