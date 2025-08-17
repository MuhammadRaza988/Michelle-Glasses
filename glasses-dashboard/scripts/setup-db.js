const { PrismaClient } = require('@prisma/client')
const readline = require('readline')

const prisma = new PrismaClient()

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

async function setupDatabase() {
  console.log('🚀 Glasses Dashboard Database Setup')
  console.log('=====================================\n')

  try {
    // Test database connection
    console.log('Testing database connection...')
    await prisma.$connect()
    console.log('✅ Database connection successful!\n')

    // Check if tables exist
    console.log('Checking database schema...')
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `
    
    if (tables.length === 0) {
      console.log('❌ No tables found. Please run the following commands:')
      console.log('   npm run db:generate')
      console.log('   npm run db:push')
      console.log('   npm run db:seed')
      return
    }

    console.log(`✅ Found ${tables.length} tables in database\n`)

    // Check for sample data
    const productCount = await prisma.product.count()
    const userCount = await prisma.user.count()

    console.log('📊 Current Data:')
    console.log(`   Products: ${productCount}`)
    console.log(`   Users: ${userCount}`)

    if (productCount === 0) {
      console.log('\n🌱 No sample data found. Would you like to seed the database? (y/n)')
      
      rl.question('', async (answer) => {
        if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
          console.log('\nSeeding database...')
          require('../prisma/seed.js')
        } else {
          console.log('\nSkipping seed. You can run "npm run db:seed" later.')
        }
        rl.close()
        await prisma.$disconnect()
      })
    } else {
      console.log('\n✅ Database is ready to use!')
      rl.close()
      await prisma.$disconnect()
    }

  } catch (error) {
    console.error('❌ Database setup failed:', error.message)
    console.log('\n🔧 Troubleshooting:')
    console.log('1. Make sure PostgreSQL is running')
    console.log('2. Check your DATABASE_URL in .env file')
    console.log('3. Ensure the database exists')
    console.log('4. Verify your database credentials')
    
    rl.close()
    await prisma.$disconnect()
    process.exit(1)
  }
}

setupDatabase() 