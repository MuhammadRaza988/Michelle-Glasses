import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/orders - Get user's orders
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

    const orders = await prisma.order.findMany({
      where: {
        userId
      },
      include: {
        orderItems: {
          include: {
            product: true
          }
        },
        address: true,
        payments: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(orders)
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

// POST /api/orders - Create a new order
export async function POST(request) {
  try {
    const body = await request.json()
    const { userId, addressId, cartItems, totalAmount, currency = 'CNY' } = body

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

    // Create order with transaction
    const order = await prisma.$transaction(async (tx) => {
      // Create the order
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId,
          addressId,
          totalAmount: parseFloat(totalAmount),
          currency
        }
      })

      // Create order items from cart items
      const orderItems = await Promise.all(
        cartItems.map(async (cartItem) => {
          return await tx.orderItem.create({
            data: {
              orderId: newOrder.id,
              productId: cartItem.productId,
              quantity: cartItem.quantity,
              price: cartItem.product.price,
              prescriptionData: cartItem.prescriptionData,
              lensSelections: cartItem.lensSelections,
              usageType: cartItem.usageType,
              submissionMethod: cartItem.submissionMethod
            }
          })
        })
      )

      // Clear user's cart
      await tx.cartItem.deleteMany({
        where: {
          userId
        }
      })

      return {
        ...newOrder,
        orderItems
      }
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
} 