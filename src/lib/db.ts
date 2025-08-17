import { PrismaClient } from '@prisma/client'
import { config } from 'dotenv'
import path from 'path'

// Load environment variables from the correct location
// First try the project root, then the parent directory
config({ path: path.resolve(process.cwd(), '../../.env') })
config({ path: path.resolve(process.cwd(), '.env') })

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Ensure DATABASE_URL is available
const databaseUrl = process.env.DATABASE_URL || "postgresql://neondb_owner:npg_6QvD9yrNAMXC@ep-proud-hall-ad136ni9-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  datasources: {
    db: {
      url: databaseUrl,
    },
  },
})

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
