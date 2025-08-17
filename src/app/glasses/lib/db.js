import { PrismaClient } from '@prisma/client'

// Server-side only environment variable loading
let databaseUrl = "postgresql://neondb_owner:npg_6QvD9yrNAMXC@ep-proud-hall-ad136ni9-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

// Only run dotenv config on server-side
if (typeof window === 'undefined') {
  const { config } = await import('dotenv')
  const path = await import('path')
  
  // Load environment variables from the correct location
  // First try the project root, then the parent directory
  config({ path: path.resolve(process.cwd(), '../../.env') })
  config({ path: path.resolve(process.cwd(), '.env') })
  
  // Use environment variable if available
  databaseUrl = process.env.DATABASE_URL || databaseUrl
}

const globalForPrisma = globalThis

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl,
    },
  },
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma