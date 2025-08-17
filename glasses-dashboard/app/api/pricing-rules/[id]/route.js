import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

type Params = { params: { id: string } };

// PUT /api/pricing-rules/[id]
export async function PUT(request: Request, { params }: Params) {
  try {
    const { parameterType, minValue, maxValue, price, lensTypeId } = await request.json();

    if (!parameterType || minValue === undefined || maxValue === undefined || price === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const pricingRule = await prisma.pricingRule.update({
      where: { id: params.id },
      data: {
        parameterType,
        minValue: parseFloat(minValue),
        maxValue: parseFloat(maxValue),
        price: parseFloat(price),
        ...(lensTypeId && { lensTypeId })
      },
      include: { lensType: true }
    });

    return NextResponse.json(pricingRule);
  } catch (error) {
    console.error('Error updating pricing rule:', error);
    return NextResponse.json({ error: 'Failed to update pricing rule' }, { status: 500 });
  }
}

// DELETE /api/pricing-rules/[id]
export async function DELETE(_request: Request, { params }: Params) {

  try {
    await prisma.pricingRule.delete({
      where: { id: params.id }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting pricing rule:', error);
    return NextResponse.json({ error: 'Failed to delete pricing rule' }, { status: 500 });
  }
}
