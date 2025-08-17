import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// GET /api/admin/dashboard - Get comprehensive admin dashboard data
export async function GET() {
  try {
    // Get all lens types with their subtypes and pricing rules
    const lensTypes = await prisma.lensType.findMany({
      where: {
        isActive: true,
      },
      include: {
        lensSubtypes: {
          where: {
            isActive: true
          },
          include: {
            lensPackages: {
              where: {
                isActive: true
              },
              orderBy: {
                sortOrder: 'asc'
              }
            }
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

    // Get summary statistics
    const totalLensTypes = await prisma.lensType.count({ where: { isActive: true } })
    const totalLensSubtypes = await prisma.lensSubtype.count({ where: { isActive: true } })
    const totalLensPackages = await prisma.lensPackage.count({ where: { isActive: true } })
    const totalPricingRules = await prisma.pricingRule.count({ where: { isActive: true } })

    const dashboardData = {
      lensTypes,
      summary: {
        totalLensTypes,
        totalLensSubtypes,
        totalLensPackages,
        totalPricingRules
      }
    }

    return NextResponse.json(dashboardData)
  } catch (error) {
    console.error('Error fetching admin dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch admin dashboard data' },
      { status: 500 }
    )
  }
}
