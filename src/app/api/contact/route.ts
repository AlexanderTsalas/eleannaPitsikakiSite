import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.enum(['booking', 'press', 'teaching', 'general']),
  message: z.string().min(10).max(2000),
})

export async function POST(req: NextRequest) {
  try {
    const body: unknown = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.errors },
        { status: 400 }
      )
    }

    // TODO: wire up Supabase + Resend when credentials are ready
    console.log('[contact] received inquiry from:', parsed.data.email)

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
