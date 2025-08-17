import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-subtypes - Get all lens subtypes
export async function GET() {
  try {
    const lensSubtypes = await prisma.lensSubtype.findMany({
      include: {
        lensType: {
          select: {
            id: true,
            title: true
          }
        }
      },
      orderBy: [
        { lensTypeId: 'asc' },
        { sortOrder: 'asc' }
      ]
    })

    return NextResponse.json(lensSubtypes)
  } catch (error) {
    console.error('Error fetching lens subtypes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lens subtypes' },
      { status: 500 }
    )
  }
}

// POST /api/lens-subtypes - Create a new lens subtype
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, description, lensTypeId, sortOrder = 0 } = body

    const lensSubtype = await prisma.lensSubtype.create({
      data: {
        name,
        description,
        lensTypeId,
        sortOrder
      },
      include: {
        lensType: {
          select: {
            id: true,
            title: true
          }
        }
      }
    })

    return NextResponse.json(lensSubtype, { status: 201 })
  } catch (error) {
    console.error('Error creating lens subtype:', error)
    return NextResponse.json(
      { error: 'Failed to create lens subtype' },
      { status: 500 }
    )
  }
}
