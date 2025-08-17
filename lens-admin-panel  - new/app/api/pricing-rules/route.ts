import { prisma } from '@/lib/db'
import { NextResponse } from 'next/server'

// GET /api/pricing-rules - Get all pricing rules or filter by lensTypeId
export async function GET(request: Request) {

  try {
    const { searchParams } = new URL(request.url)
    const lensTypeId = searchParams.get('lensTypeId')

    const where = lensTypeId ? { lensTypeId } : {}

    const pricingRules = await prisma.pricingRule.findMany({
      where,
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
        { parameterType: 'asc' },
        { minValue: 'asc' }
      ]
    })

    return NextResponse.json(pricingRules)
  } catch (error) {
    console.error('Error fetching pricing rules:', error)
    return NextResponse.json(
      { error: 'Failed to fetch pricing rules' },
      { status: 500 }
    )
  }
}

// POST /api/pricing-rules - Create a new pricing rule
export async function POST(request: Request) {

  try {
    const body = await request.json()
    const { parameterType, minValue, maxValue, price, lensTypeId } = body

    // Validate required fields
    if (!parameterType || minValue === undefined || maxValue === undefined || price === undefined || !lensTypeId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const pricingRule = await prisma.pricingRule.create({
      data: {
        parameterType,
        minValue: parseFloat(minValue),
        maxValue: parseFloat(maxValue),
        price: parseFloat(price),
        lensTypeId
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

    return NextResponse.json(pricingRule, { status: 201 })
  } catch (error) {

    console.error('Error creating pricing rule:', error)
    return NextResponse.json(
      { error: 'Failed to create pricing rule' },
      { status: 500 }
    )
  }
}