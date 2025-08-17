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
  // Disable experimental features that might cause permission issues
  // experimental: {
  //   instrumentationHook: false,
  // },
  // Disable tracing to prevent file permission issues
  tracing: false,
}

export default nextConfig
