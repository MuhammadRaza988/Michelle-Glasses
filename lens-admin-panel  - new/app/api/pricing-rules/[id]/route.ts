import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

// PUT /api/pricing-rules/[id] - Update a pricing rule
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const { parameterType, minValue, maxValue, price, lensTypeId } = body

    // Validate required fields
    if (!parameterType || minValue === undefined || maxValue === undefined || price === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const pricingRule = await prisma.pricingRule.update({
      where: { id },
      data: {
        parameterType,
        minValue: parseFloat(minValue),
        maxValue: parseFloat(maxValue),
        price: parseFloat(price),
        ...(lensTypeId && { lensTypeId })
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

    return NextResponse.json(pricingRule)
  } catch (error) {
    console.error('Error updating pricing rule:', error)
    return NextResponse.json(
      { error: 'Failed to update pricing rule' },
      { status: 500 }
    )
  }
}

// DELETE /api/pricing-rules/[id] - Delete a pricing rule
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
  
    const { id } = params

    await prisma.pricingRule.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting pricing rule:', error)
    return NextResponse.json(
      { error: 'Failed to delete pricing rule' },
      { status: 500 }
    )
  }
}