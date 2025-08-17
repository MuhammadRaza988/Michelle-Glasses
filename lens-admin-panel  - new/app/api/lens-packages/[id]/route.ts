import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-packages/[id] - Get a specific lens package
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const lensPackage = await prisma.lensPackage.findUnique({
      where: { id },
      include: {
        lensSubtype: {
          select: {
            id: true,
            name: true,
            lensType: {
              select: {
                id: true,
                title: true
              }
            }
          }
        }
      }
    })

    if (!lensPackage) {
      return NextResponse.json(
        { error: 'Lens package not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(lensPackage)
  } catch (error) {
    console.error('Error fetching lens package:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lens package' },
      { status: 500 }
    )
  }
}

// PUT /api/lens-packages/[id] - Update a lens package
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const { 
      title, 
      description, 
      iconName, 
      price, 
      originalPrice, 
      isRecommended, 
      color, 
      colors, 
      badge, 
      lensSubtypeId, 
      sortOrder 
    } = body

    // Validate required fields
    if (!title || !description || !iconName || price === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const lensPackage = await prisma.lensPackage.update({
      where: { id },
      data: {
        title,
        description,
        iconName,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        isRecommended: isRecommended || false,
        color: color || null,
        colors: colors || [],
        badge: badge || null,
        ...(lensSubtypeId && { lensSubtypeId }),
        ...(sortOrder !== undefined && { sortOrder })
      },
      include: {
        lensSubtype: {
          select: {
            id: true,
            name: true,
            lensType: {
              select: {
                id: true,
                title: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json(lensPackage)
  } catch (error) {
    console.error('Error updating lens package:', error)
    return NextResponse.json(
      { error: 'Failed to update lens package' },
      { status: 500 }
    )
  }
}

// DELETE /api/lens-packages/[id] - Delete a lens package
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    await prisma.lensPackage.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting lens package:', error)
    return NextResponse.json(
      { error: 'Failed to delete lens package' },
      { status: 500 }
    )
  }
}
