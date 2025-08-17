import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/lens-packages - Get all lens packages or filter by lensSubtypeId
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const lensSubtypeId = searchParams.get('lensSubtypeId')

    const where = lensSubtypeId ? { lensSubtypeId } : {}

    const lensPackages = await prisma.lensPackage.findMany({
      where,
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
      },
      orderBy: [
        { lensSubtypeId: 'asc' },
        { sortOrder: 'asc' }
      ]
    })

    return NextResponse.json(lensPackages)
  } catch (error) {
    console.error('Error fetching lens packages:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lens packages' },
      { status: 500 }
    )
  }
}

// POST /api/lens-packages - Create a new lens package
export async function POST(request: Request) {
  try {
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
      sortOrder = 0 
    } = body

    // Validate required fields
    if (!title || !description || !iconName || price === undefined || !lensSubtypeId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const lensPackage = await prisma.lensPackage.create({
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
        lensSubtypeId,
        sortOrder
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

    return NextResponse.json(lensPackage, { status: 201 })
  } catch (error) {
    console.error('Error creating lens package:', error)
    return NextResponse.json(
      { error: 'Failed to create lens package' },
      { status: 500 }
    )
  }
}
