import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/addresses - Get user's addresses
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

    const addresses = await prisma.address.findMany({
      where: {
        userId
      },
      orderBy: {
        isDefault: 'desc'
      }
    })

    return NextResponse.json(addresses)
  } catch (error) {
    console.error('Error fetching addresses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch addresses' },
      { status: 500 }
    )
  }
}

// POST /api/addresses - Create a new address
export async function POST(request) {
  try {
    const body = await request.json()
    const {
      userId,
      type = 'SHIPPING',
      firstName,
      lastName,
      company,
      addressLine1,
      addressLine2,
      city,
      state,
      postalCode,
      country,
      phone,
      isDefault = false
    } = body

    // If this is a default address, unset other default addresses
    if (isDefault) {
      await prisma.address.updateMany({
        where: {
          userId,
          isDefault: true
        },
        data: {
          isDefault: false
        }
      })
    }

    const address = await prisma.address.create({
      data: {
        userId,
        type,
        firstName,
        lastName,
        company,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country,
        phone,
        isDefault
      }
    })

    return NextResponse.json(address, { status: 201 })
  } catch (error) {
    console.error('Error creating address:', error)
    return NextResponse.json(
      { error: 'Failed to create address' },
      { status: 500 }
    )
  }
}

// PUT /api/addresses - Update address
export async function PUT(request) {
  try {
    const body = await request.json()
    const {
      id,
      type,
      firstName,
      lastName,
      company,
      addressLine1,
      addressLine2,
      city,
      state,
      postalCode,
      country,
      phone,
      isDefault
    } = body

    // If this is a default address, unset other default addresses
    if (isDefault) {
      const address = await prisma.address.findUnique({
        where: { id }
      })
      
      if (address) {
        await prisma.address.updateMany({
          where: {
            userId: address.userId,
            isDefault: true,
            id: { not: id }
          },
          data: {
            isDefault: false
          }
        })
      }
    }

    const updatedAddress = await prisma.address.update({
      where: { id },
      data: {
        type,
        firstName,
        lastName,
        company,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        country,
        phone,
        isDefault
      }
    })

    return NextResponse.json(updatedAddress)
  } catch (error) {
    console.error('Error updating address:', error)
    return NextResponse.json(
      { error: 'Failed to update address' },
      { status: 500 }
    )
  }
}

// DELETE /api/addresses - Delete address
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Address ID is required' },
        { status: 400 }
      )
    }

    await prisma.address.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Address deleted successfully' })
  } catch (error) {
    console.error('Error deleting address:', error)
    return NextResponse.json(
      { error: 'Failed to delete address' },
      { status: 500 }
    )
  }
} 