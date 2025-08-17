import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-subtypes/[id] - Get a specific lens subtype
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const lensSubtype = await prisma.lensSubtype.findUnique({
      where: { id },
      include: {
        lensType: {
          select: {
            id: true,
            title: true
          }
        }
      }
    })

    if (!lensSubtype) {
      return NextResponse.json(
        { error: 'Lens subtype not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(lensSubtype)
  } catch (error) {
    console.error('Error fetching lens subtype:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lens subtype' },
      { status: 500 }
    )
  }
}

// PUT /api/lens-subtypes/[id] - Update a lens subtype
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { name, description, sortOrder, isActive } = body

    const lensSubtype = await prisma.lensSubtype.update({
      where: { id },
      data: {
        name,
        description,
        sortOrder: sortOrder !== undefined ? sortOrder : 0,
        isActive: isActive !== undefined ? isActive : true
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

    return NextResponse.json(lensSubtype)
  } catch (error) {
    console.error('Error updating lens subtype:', error)
    return NextResponse.json(
      { error: 'Failed to update lens subtype' },
      { status: 500 }
    )
  }
}

// DELETE /api/lens-subtypes/[id] - Soft delete a lens subtype
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Soft delete by setting isActive to false
    const lensSubtype = await prisma.lensSubtype.update({
      where: { id },
      data: { isActive: false }
    })

    return NextResponse.json({ message: 'Lens subtype deleted successfully' })
  } catch (error) {
    console.error('Error deleting lens subtype:', error)
    return NextResponse.json(
      { error: 'Failed to delete lens subtype' },
      { status: 500 }
    )
  }
}
