import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// GET /api/pricing-rules
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lensTypeId = searchParams.get("lensTypeId");

    const rules = await prisma.pricingRule.findMany({
      where: lensTypeId ? { lensTypeId } : undefined,
      include: { lensType: true },
      orderBy: [{ parameterType: "asc" }, { minValue: "asc" }]
    });

    return NextResponse.json(rules);
  } catch (error) {
    console.error("Error fetching pricing rules:", error);
    return NextResponse.json({ error: "Failed to fetch pricing rules" }, { status: 500 });
  }
}

// POST /api/pricing-rules
export async function POST(request: Request) {
  try {
    const { parameterType, minValue, maxValue, price, lensTypeId } = await request.json();

    if (
      !parameterType ||
      minValue === undefined ||
      maxValue === undefined ||
      price === undefined ||
      !lensTypeId
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const pricingRule = await prisma.pricingRule.create({
      data: {
        parameterType,
        minValue: parseFloat(minValue),
        maxValue: parseFloat(maxValue),
        price: parseFloat(price),
        lensTypeId
      },
      include: { lensType: true }
    });

    return NextResponse.json(pricingRule, { status: 201 });
  } catch (error) {
    console.error("Error creating pricing rule:", error);
    return NextResponse.json({ error: "Failed to create pricing rule" }, { status: 500 });
  }
}
