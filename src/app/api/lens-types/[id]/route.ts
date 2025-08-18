import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

type Params = { params: { id: string } };

// GET /api/lens-types/[id] - Get a specific lens type
export async function GET(_request: Request, { params }: Params) {
  try {
    const lensType = await prisma.lensType.findUnique({
      where: { id: params.id },
      include: {
        lensSubtypes: { where: { isActive: true }, orderBy: { sortOrder: "asc" } },
        pricingRules: {
          where: { isActive: true },
          orderBy: [{ parameterType: "asc" }, { minValue: "asc" }]
        }
      }
    });

    if (!lensType) {
      return NextResponse.json({ error: "Lens type not found" }, { status: 404 });
    }
    return NextResponse.json(lensType);
  } catch (error) {
    console.error("Error fetching lens type:", error);
    return NextResponse.json({ error: "Failed to fetch lens type" }, { status: 500 });
  }
}

// PUT /api/lens-types/[id] - Update a lens type
export async function PUT(request: Request, { params }: Params) {
  try {
    const body = await request.json();
    const { title, description, iconName, isActive, sortOrder } = body;

    const lensType = await prisma.lensType.update({
      where: { id: params.id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(iconName && { iconName }),
        ...(isActive !== undefined && { isActive }),
        ...(sortOrder !== undefined && { sortOrder })
      },
      include: {
        lensSubtypes: true,
        pricingRules: true
      }
    });

    return NextResponse.json(lensType);
  } catch (error) {
    console.error("Error updating lens type:", error);
    return NextResponse.json({ error: "Failed to update lens type" }, { status: 500 });
  }
}

// DELETE /api/lens-types/[id] - Delete a lens type (soft delete)
export async function DELETE(_request: Request, { params }: Params) {
  try {
    // Soft delete by setting isActive to false
    const lensType = await prisma.lensType.update({
      where: { id: params.id },
      data: { isActive: false }
    });

    return NextResponse.json(lensType);
  } catch (error) {
    console.error("Error deleting lens type:", error);
    return NextResponse.json({ error: "Failed to delete lens type" }, { status: 500 });
  }
}
