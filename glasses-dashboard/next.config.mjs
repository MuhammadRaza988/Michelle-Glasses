import { config } from 'dotenv'
import path from 'path'

// Load environment variables from parent directory
config({ path: path.resolve(process.cwd(), '../.env') })

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
