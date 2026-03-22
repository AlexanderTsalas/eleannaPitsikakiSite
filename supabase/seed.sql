-- Seed data for Eleanna Pitsikaki website
-- Run AFTER schema.sql

-- ============================================================
-- PRODUCTS
-- ============================================================
INSERT INTO products (slug, name, description, price_cents, currency, type, stripe_price_id, bandcamp_url, is_active)
VALUES (
  'aroma-album',
  'Àroma — Digital Album',
  'A sonic diary deeply personal and crafted with care — Eleanna''s debut album, weaving memory, tradition and jazz improvisation into a transcultural musical journey.',
  1000,
  'eur',
  'digital',
  'price_PLACEHOLDER_replace_with_stripe_price_id',
  'https://eleannapitsikaki.bandcamp.com/album/aroma-2',
  true
)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- EVENTS
-- ============================================================
INSERT INTO events (title, date, venue, city, country, country_code, ticket_url, is_featured)
VALUES
  (
    'Eleanna Pitsikaki — Solo Concert',
    '2025-06-15 20:00:00+02',
    'Mousonturm',
    'Frankfurt',
    'Germany',
    'DE',
    'https://mousonturm.de',
    true
  ),
  (
    'OMOPO Orchestra — European Tour',
    '2025-07-22 19:30:00+02',
    'Haus der Kulturen der Welt',
    'Berlin',
    'Germany',
    'DE',
    'https://hkw.de',
    true
  ),
  (
    'Trickster Orchestra — International Festival',
    '2025-09-05 20:00:00+02',
    'Heraklion Summer Arts Festival',
    'Heraklion',
    'Greece',
    'GR',
    NULL,
    false
  );

-- ============================================================
-- PRESS ITEMS
-- ============================================================
INSERT INTO press_items (publication, quote, author, is_featured, sort_order)
VALUES
  (
    'Global Music Awards',
    'A stunning debut that bridges cultures with rare sensitivity and musicianship.',
    'Jury Statement',
    true,
    1
  ),
  (
    'Preis der deutschen Schallplattenkritik',
    'Àroma is a work of genuine transcultural artistry — Pitsikaki commands her instrument with extraordinary depth.',
    'Selection Committee',
    true,
    2
  ),
  (
    'Neue Musikzeitung',
    'One of the most compelling qanun voices to emerge from the German music scene in recent years.',
    'TODO: replace with real critic name',
    false,
    3
  );

-- ============================================================
-- NEWS
-- ============================================================
INSERT INTO news_articles (slug, title, excerpt, content, is_published, published_at)
VALUES (
  'silver-award-global-music-awards',
  'Àroma Wins Silver Award at Global Music Awards',
  'Eleanna Pitsikaki''s debut album Àroma has been honoured with the Silver Award at the Global Music Awards.',
  'Eleanna Pitsikaki''s debut album Àroma has been honoured with the Silver Award at the Global Music Awards. The jury praised the album for its "stunning transcultural sensitivity and rare musicianship." This recognition marks a significant milestone for Eleanna and the wider qanun community in Europe.',
  true,
  '2024-10-01 10:00:00+00'
)
ON CONFLICT (slug) DO NOTHING;
