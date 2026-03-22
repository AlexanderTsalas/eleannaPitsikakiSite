import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import type { AggregateRating } from '@/types/rating'

// GET /api/ratings?entityType=album&entityId=aroma
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const entityType = searchParams.get('entityType')
  const entityId = searchParams.get('entityId')

  if (!entityType || !entityId) {
    return NextResponse.json({ error: 'Missing entityType or entityId' }, { status: 400 })
  }

  // TODO: wire up Supabase when credentials are ready
  const aggregate: AggregateRating = { count: 0, average: 0 }
  return NextResponse.json({ ratings: [], aggregate })
}

const ratingInsertSchema = z.object({
  entityType: z.enum(['album', 'product']),
  entityId: z.string().min(1),
  reviewerName: z.string().min(2).max(100),
  reviewerEmail: z.string().email().optional(),
  stars: z.number().int().min(1).max(5),
  reviewText: z.string().max(500).optional(),
})

// POST /api/ratings
export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json()
    const parsed = ratingInsertSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.errors },
        { status: 400 }
      )
    }

    // TODO: wire up Supabase when credentials are ready
    console.log('[ratings] received rating from:', parsed.data.reviewerName)

    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
