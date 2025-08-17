const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('Starting database seed...')

  // Create sample products
  const product1 = await prisma.product.upsert({
    where: { id: 'sample-product-1' },
    update: {},
    create: {
      id: 'sample-product-1',
      name: 'Michel - Logical jump demo',
      description: 'Premium quality glasses with advanced lens technology',
      price: 39.00,
      image: '/images/michel-glasses.webp',
      category: 'glasses'
    }
  })

  // Create lens types
  const singleVision = await prisma.lensType.upsert({
    where: { id: 'single-vision' },
    update: {},
    create: {
      id: 'single-vision',
      title: 'Single Vision',
      description: 'General use lenses for common prescriptions and seeing things from distance or nearby.',
      iconName: 'Eye',
      sortOrder: 1
    }
  })

  const bifocalProgressive = await prisma.lensType.upsert({
    where: { id: 'bifocal-progressive' },
    update: {},
    create: {
      id: 'bifocal-progressive',
      title: 'Bifocal & Progressive',
      description: 'One pair of glasses corrects vision at near, middle, and far distances.',
      iconName: 'BookOpen',
      sortOrder: 2
    }
  })

  const reading = await prisma.lensType.upsert({
    where: { id: 'reading' },
    update: {},
    create: {
      id: 'reading',
      title: 'Reading',
      description: 'General use lenses for near vision correction.',
      iconName: 'Book',
      sortOrder: 3
    }
  })

  const nonPrescription = await prisma.lensType.upsert({
    where: { id: 'non-prescription' },
    update: {},
    create: {
      id: 'non-prescription',
      title: 'Non-Prescription',
      description: 'Basic lenses with no vision correction.',
      iconName: 'Glasses',
      sortOrder: 4
    }
  })

  const frameOnly = await prisma.lensType.upsert({
    where: { id: 'frame-only' },
    update: {},
    create: {
      id: 'frame-only',
      title: 'Frame only',
      description: 'Without any lenses',
      iconName: 'Square',
      sortOrder: 5
    }
  })

  // Create pricing rules for Single Vision
  await prisma.pricingRule.createMany({
    skipDuplicates: true,
    data: [
      { parameterType: 'SPH', minValue: -6.0, maxValue: -0.25, price: 10, lensTypeId: singleVision.id },
      { parameterType: 'SPH', minValue: 0.25, maxValue: 6.0, price: 15, lensTypeId: singleVision.id },
      { parameterType: 'CYL', minValue: 0.0, maxValue: 2.0, price: 8, lensTypeId: singleVision.id },
      { parameterType: 'PD', minValue: 50, maxValue: 75, price: 5, lensTypeId: singleVision.id },
      { parameterType: 'PRISM_BASE_FEE', minValue: 0, maxValue: 0, price: 19, lensTypeId: singleVision.id },
      { parameterType: 'PRISM_VERTICAL', minValue: 0.5, maxValue: 2.0, price: 10, lensTypeId: singleVision.id },
      { parameterType: 'PRISM_HORIZONTAL', minValue: 0.5, maxValue: 2.0, price: 10, lensTypeId: singleVision.id }
    ]
  })

  // Create pricing rules for Bifocal & Progressive
  await prisma.pricingRule.createMany({
    skipDuplicates: true,
    data: [
      { parameterType: 'SPH', minValue: -8.0, maxValue: -0.25, price: 50, lensTypeId: bifocalProgressive.id },
      { parameterType: 'SPH', minValue: 0.25, maxValue: 8.0, price: 75, lensTypeId: bifocalProgressive.id },
      { parameterType: 'CYL', minValue: 0.0, maxValue: 3.0, price: 15, lensTypeId: bifocalProgressive.id },
      { parameterType: 'ADD', minValue: 0.25, maxValue: 4.0, price: 25, lensTypeId: bifocalProgressive.id },
      { parameterType: 'PRISM_BASE_FEE', minValue: 0, maxValue: 0, price: 25, lensTypeId: bifocalProgressive.id }
    ]
  })

  // Create pricing rules for Reading
  await prisma.pricingRule.createMany({
    skipDuplicates: true,
    data: [
      { parameterType: 'SPH', minValue: 0.75, maxValue: 2.0, price: 5, lensTypeId: reading.id },
      { parameterType: 'SPH', minValue: 2.25, maxValue: 4.0, price: 12, lensTypeId: reading.id },
      { parameterType: 'PRISM_BASE_FEE', minValue: 0, maxValue: 0, price: 15, lensTypeId: reading.id }
    ]
  })

  // Create lens subtypes for Single Vision
  await prisma.lensSubtype.createMany({
    skipDuplicates: true,
    data: [
      { name: 'Standard', description: 'Basic single vision lenses', lensTypeId: singleVision.id, sortOrder: 1 },
      { name: 'Premium', description: 'High-quality single vision lenses', lensTypeId: singleVision.id, sortOrder: 2 },
      { name: 'Ultra', description: 'Ultra-premium single vision lenses', lensTypeId: singleVision.id, sortOrder: 3 }
    ]
  })

  // Create lens subtypes for Bifocal & Progressive
  await prisma.lensSubtype.createMany({
    skipDuplicates: true,
    data: [
      { name: 'Bifocal', description: 'Traditional bifocal lenses', lensTypeId: bifocalProgressive.id, sortOrder: 1 },
      { name: 'Progressive', description: 'Modern progressive lenses', lensTypeId: bifocalProgressive.id, sortOrder: 2 },
      { name: 'Premium Progressive', description: 'High-quality progressive lenses', lensTypeId: bifocalProgressive.id, sortOrder: 3 }
    ]
  })

  // Create lens subtypes for Reading
  await prisma.lensSubtype.createMany({
    skipDuplicates: true,
    data: [
      { name: 'Standard Reading', description: 'Basic reading lenses', lensTypeId: reading.id, sortOrder: 1 },
      { name: 'Premium Reading', description: 'High-quality reading lenses', lensTypeId: reading.id, sortOrder: 2 }
    ]
  })

  // Create lens subtypes for Non-Prescription
  await prisma.lensSubtype.createMany({
    skipDuplicates: true,
    data: [
      { name: 'Clear', description: 'Clear non-prescription lenses', lensTypeId: nonPrescription.id, sortOrder: 1 },
      { name: 'Tinted', description: 'Tinted non-prescription lenses', lensTypeId: nonPrescription.id, sortOrder: 2 },
      { name: 'Polarized', description: 'Polarized non-prescription lenses', lensTypeId: nonPrescription.id, sortOrder: 3 }
    ]
  })

  console.log('Database seeded successfully!')
  console.log('Created products:', product1.name)
  console.log('Created lens types:', singleVision.title, bifocalProgressive.title, reading.title, nonPrescription.title, frameOnly.title)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 