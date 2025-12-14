/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for GitHub Pages
  output: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true' ? 'export' : 'standalone',
  // Base path for GitHub Pages (if using subdirectory)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // Trailing slash for static export
  trailingSlash: true,
  images: {
    remotePatterns: [],
    unoptimized: process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true', // Required for static export
  },
}

module.exports = nextConfig
