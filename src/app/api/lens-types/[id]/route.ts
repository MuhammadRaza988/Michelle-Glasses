import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// PUT /api/lens-types/[id] - Update a lens type
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();

    // Destructure fields you want to allow updating
    const { title, description, iconName, isActive, sortOrder } = body;

    console.log(body);

    const lensType = await prisma.lensType.update({
      where: { id },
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

// DELETE /api/lens-types/[id] - Delete a lens type
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    await prisma.lensType.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting lens type:", error);
    return NextResponse.json({ error: "Failed to delete lens type" }, { status: 500 });
  }
}
