import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/cart - Get user's cart items
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const cartItems = await prisma.cartItem.findMany({
      where: {
        userId
      },
      include: {
        product: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(cartItems)
  } catch (error) {
    console.error('Error fetching cart:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

// POST /api/cart - Add item to cart
export async function POST(request) {
  try {
    const body = await request.json()
    const { userId, productId, quantity, prescriptionData, lensSelections, usageType, submissionMethod } = body

    // Check if item already exists in cart
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    })

    if (existingItem) {
      // Update existing item
      const updatedItem = await prisma.cartItem.update({
        where: {
          userId_productId: {
            userId,
            productId
          }
        },
        data: {
          quantity: existingItem.quantity + quantity,
          prescriptionData,
          lensSelections,
          usageType,
          submissionMethod
        },
        include: {
          product: true
        }
      })

      return NextResponse.json(updatedItem)
    } else {
      // Create new cart item
      const cartItem = await prisma.cartItem.create({
        data: {
          userId,
          productId,
          quantity,
          prescriptionData,
          lensSelections,
          usageType,
          submissionMethod
        },
        include: {
          product: true
        }
      })

      return NextResponse.json(cartItem, { status: 201 })
    }
  } catch (error) {
    console.error('Error adding to cart:', error)
    return NextResponse.json(
      { error: 'Failed to add item to cart' },
      { status: 500 }
    )
  }
}

// PUT /api/cart - Update cart item
export async function PUT(request) {
  try {
    const body = await request.json()
    const { id, quantity, prescriptionData, lensSelections, usageType, submissionMethod } = body

    const updatedItem = await prisma.cartItem.update({
      where: { id },
      data: {
        quantity,
        prescriptionData,
        lensSelections,
        usageType,
        submissionMethod
      },
      include: {
        product: true
      }
    })

    return NextResponse.json(updatedItem)
  } catch (error) {
    console.error('Error updating cart item:', error)
    return NextResponse.json(
      { error: 'Failed to update cart item' },
      { status: 500 }
    )
  }
}

// DELETE /api/cart - Remove item from cart
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Item ID is required' },
        { status: 400 }
      )
    }

    await prisma.cartItem.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Item removed from cart' })
  } catch (error) {
    console.error('Error removing from cart:', error)
    return NextResponse.json(
      { error: 'Failed to remove item from cart' },
      { status: 500 }
    )
  }
} 