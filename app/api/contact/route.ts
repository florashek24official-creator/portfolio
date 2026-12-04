import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ObjectId } from 'mongodb'
import { z } from 'zod'
import { getDB } from '@/lib/mongodb'

export const runtime = 'nodejs'

// Simple in-memory rate limiting
const rateLimitMap = new Map<string, { count: number; lastRequest: number }>()
const RATE_LIMIT_THRESHOLD = 3
const RATE_LIMIT_WINDOW = 3600000 // 1 hour in ms

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must not exceed 50 characters"),
  email: z.string().trim().email("Invalid email address"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message must not exceed 2000 characters"),
})

async function isAdminAuthenticated() {
  const cookieStore = await cookies()
  return cookieStore.get('admin_auth')?.value === 'true'
}

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const db = await getDB()
    const docs = await db
      .collection('messages')
      .find({})
      .sort({ createdAt: -1 })
      .toArray()

    const messages = docs.map((doc) => ({
      id: doc._id.toString(),
      name: String(doc.name ?? 'Visitor'),
      email: String(doc.email ?? ''),
      message: String(doc.message ?? ''),
      ip: doc.ip ? String(doc.ip) : undefined,
      read: Boolean(doc.read),
      createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(doc.createdAt ?? ''),
    }))

    return NextResponse.json({ success: true, messages })
  } catch (error) {
    console.error('Contact GET Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to load messages.' },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { id, read } = z.object({ id: z.string(), read: z.boolean() }).parse(body)

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid message ID' }, { status: 400 })
    }

    const db = await getDB()
    await db.collection('messages').updateOne(
      { _id: new ObjectId(id) },
      { $set: { read } }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact PATCH Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to update message.' },
      { status: 500 }
    )
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    const id = req.nextUrl.searchParams.get('id')
    if (!id || !ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: 'Invalid message ID' }, { status: 400 })
    }

    const db = await getDB()
    await db.collection('messages').deleteOne({ _id: new ObjectId(id) })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact DELETE Error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to delete message.' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'anonymous'
    const now = Date.now()
    
    // Rate limit check
    const rateLimit = rateLimitMap.get(ip)
    if (rateLimit) {
      if (now - rateLimit.lastRequest < RATE_LIMIT_WINDOW) {
        if (rateLimit.count >= RATE_LIMIT_THRESHOLD) {
          return NextResponse.json(
            { success: false, message: 'Too many requests. Please try again in an hour.' },
            { status: 429 }
          )
        }
        rateLimit.count += 1
      } else {
        rateLimit.count = 1
        rateLimit.lastRequest = now
      }
    } else {
      rateLimitMap.set(ip, { count: 1, lastRequest: now })
    }

    const body = await req.json()
    const validatedData = contactSchema.parse(body)

    const { name, email, message } = validatedData

    const db = await getDB()
    await db.collection('messages').insertOne({
      name,
      email,
      message,
      ip,
      read: false,
      createdAt: new Date(),
    })

    return NextResponse.json({
      success: true,
      message: 'Message sent successfully!',
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: error.errors[0].message },
        { status: 400 }
      )
    }

    console.error('Contact API Error:', error)
    return NextResponse.json(
      { success: false, message: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
