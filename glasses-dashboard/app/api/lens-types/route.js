import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-types - Get all active lens types
export async function GET() {
  try {
    const lensTypes = await prisma.lensType.findMany({
      where: {
        isActive: true
      },
      include: {
        lensSubtypes: {
          where: {
            isActive: true
          },
          orderBy: {
            sortOrder: 'asc'
          }
        },
        pricingRules: {
          where: {
            isActive: true
          },
          orderBy: [
            { parameterType: 'asc' },
            { minValue: 'asc' }
          ]
        }
      },
      orderBy: {
        sortOrder: 'asc'
      }
    })

    return NextResponse.json(lensTypes)
  } catch (error) {
    console.error('Error fetching lens types:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lens types' },
      { status: 500 }
    )
  }
}

// POST /api/lens-types - Create a new lens type (admin only)
export async function POST(request) {
  try {
    const body = await request.json()
    const { title, description, iconName, sortOrder = 0 } = body

    const lensType = await prisma.lensType.create({
      data: {
        title,
        description,
        iconName,
        sortOrder
      }
    })

    return NextResponse.json(lensType, { status: 201 })
  } catch (error) {
    console.error('Error creating lens type:', error)
    return NextResponse.json(
      { error: 'Failed to create lens type' },
      { status: 500 }
    )
  }
}
