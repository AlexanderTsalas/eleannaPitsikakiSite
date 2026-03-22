import { NextRequest, NextResponse } from 'next/server'

export async function POST(_req: NextRequest) {
  // TODO: wire up Stripe webhook verification + Supabase + Resend when credentials are ready
  console.log('[webhook] received webhook event (stub)')
  return NextResponse.json({ received: true })
}

// Stripe requires raw body — disable Next.js body parsing
export const config = {
  api: { bodyParser: false },
}
