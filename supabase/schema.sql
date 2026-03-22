-- Eleanna Pitsikaki Website — Supabase Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- PRODUCTS
-- ============================================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price_cents INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'eur',
  type TEXT NOT NULL CHECK (type IN ('digital', 'merch', 'ticket')),
  stripe_price_id TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  bandcamp_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- EVENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  date TIMESTAMPTZ NOT NULL,
  venue TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  country_code CHAR(2) NOT NULL,
  ticket_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- RATINGS
-- ============================================================
CREATE TABLE IF NOT EXISTS ratings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('album', 'product')),
  entity_id TEXT NOT NULL,
  reviewer_name TEXT NOT NULL,
  reviewer_email TEXT,
  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  review_text TEXT,
  approved BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Prevent duplicate approved reviews from same email per entity
CREATE UNIQUE INDEX IF NOT EXISTS ratings_unique_email_entity
  ON ratings (reviewer_email, entity_type, entity_id)
  WHERE reviewer_email IS NOT NULL AND approved = true;

-- ============================================================
-- ORDERS
-- ============================================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stripe_session_id TEXT UNIQUE NOT NULL,
  product_id UUID REFERENCES products(id),
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'eur',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'refunded')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- PRESS ITEMS
-- ============================================================
CREATE TABLE IF NOT EXISTS press_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  publication TEXT NOT NULL,
  quote TEXT NOT NULL,
  author TEXT,
  url TEXT,
  published_at DATE,
  logo_url TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- INQUIRIES (contact form submissions)
-- ============================================================
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  replied BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- NEWS / BLOG ARTICLES
-- ============================================================
CREATE TABLE IF NOT EXISTS news_articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL DEFAULT '',
  cover_image_url TEXT,
  published_at TIMESTAMPTZ,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Products: publicly readable active items
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "products_select_active" ON products
  FOR SELECT USING (is_active = true);

-- Events: publicly readable
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "events_select_all" ON events
  FOR SELECT USING (true);

-- Ratings: only approved ratings are publicly readable; anyone can insert
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ratings_select_approved" ON ratings
  FOR SELECT USING (approved = true);
CREATE POLICY "ratings_insert_public" ON ratings
  FOR INSERT WITH CHECK (true);

-- Orders: no public access (admin only via service role)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Press items: publicly readable
ALTER TABLE press_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "press_items_select_all" ON press_items
  FOR SELECT USING (true);

-- Inquiries: insert only, no public reads
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "inquiries_insert_public" ON inquiries
  FOR INSERT WITH CHECK (true);

-- News: only published articles are public
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "news_select_published" ON news_articles
  FOR SELECT USING (is_published = true);
