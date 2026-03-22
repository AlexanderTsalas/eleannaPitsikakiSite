#!/usr/bin/env bash
set -e

echo "================================================"
echo "  Eleanna Pitsikaki Website — Setup"
echo "================================================"
echo ""

# Install dependencies
echo "→ Installing dependencies..."
npm install

# Copy env file
if [ ! -f .env.local ]; then
  cp .env.local.example .env.local
  echo "→ Created .env.local from .env.local.example"
  echo ""
  echo "  ⚠️  IMPORTANT: Fill in your credentials in .env.local:"
  echo "     - NEXT_PUBLIC_SUPABASE_URL"
  echo "     - NEXT_PUBLIC_SUPABASE_ANON_KEY"
  echo "     - SUPABASE_SERVICE_ROLE_KEY"
  echo "     - STRIPE_SECRET_KEY"
  echo "     - STRIPE_WEBHOOK_SECRET"
  echo "     - RESEND_API_KEY"
  echo ""
else
  echo "→ .env.local already exists, skipping"
fi

echo ""
echo "→ Database setup:"
echo "  Paste supabase/schema.sql into your Supabase SQL Editor"
echo "  Then paste supabase/seed.sql for sample data"
echo ""
echo "→ Stripe webhook (local dev):"
echo "  stripe listen --forward-to localhost:3000/api/webhook"
echo ""
echo "→ Start development server:"
echo "  npm run dev"
echo ""
echo "================================================"
echo "  Ready! Open http://localhost:3000"
echo "================================================"
