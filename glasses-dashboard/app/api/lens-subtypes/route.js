import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-subtypes - Get all active lens subtypes
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const lensTypeId = searchParams.get('lensTypeId')

    const where = {
      isActive: true,
      ...(lensTypeId && { lensTypeId })
    }

    const lensSubtypes = await prisma.lensSubtype.findMany({
      where,
      include: {
        lensType: true
      },
      orderBy: {
        sortOrder: 'asc'
      }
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
export async function POST(request) {
  try {
    const body = await request.json()
    const { name, description, lensTypeId, sortOrder = 0 } = body

    const lensSubtype = await prisma.lensSubtype.create({
      data: {
        name,
        description,
        lensTypeId,
        sortOrder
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
