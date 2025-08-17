import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/users - Get user by email
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        addresses: true,
        cartItems: {
          include: {
            product: true
          }
        }
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Error fetching user:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}

// POST /api/users - Create or get user
export async function POST(request) {
  try {
    const body = await request.json()
    const { email, name } = body

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      )
    }

    // Try to find existing user
    let user = await prisma.user.findUnique({
      where: { email },
      include: {
        addresses: true,
        cartItems: {
          include: {
            product: true
          }
        }
      }
    })

    if (!user) {
      // Create new user
      user = await prisma.user.create({
        data: {
          email,
          name
        },
        include: {
          addresses: true,
          cartItems: {
            include: {
              product: true
            }
          }
        }
      })
    }

    return NextResponse.json(user)
  } catch (error) {
    console.error('Error creating/fetching user:', error)
    return NextResponse.json(
      { error: 'Failed to create/fetch user' },
      { status: 500 }
    )
  }
} 