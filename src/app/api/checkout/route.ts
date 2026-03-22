import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const checkoutSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().min(1).max(10),
  locale: z.enum(['en', 'de', 'el']).optional().default('de'),
})

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json()
    const parsed = checkoutSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    // TODO: wire up Stripe when credentials are ready
    console.log('[checkout] received order for product:', parsed.data.productId)

    return NextResponse.json(
      { error: 'Checkout not yet configured' },
      { status: 503 }
    )
  } catch (err) {
    console.error('[checkout] error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
