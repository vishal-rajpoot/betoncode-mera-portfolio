/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the workspace root so a stray lockfile higher up the tree can't make
  // Next.js infer the wrong root (and bundle from the wrong node_modules).
  turbopack: {
    root: import.meta.dirname,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    // No <Image> assets are used today (procedural/SVG only). When real images
    // are added, remove this so Next.js can serve AVIF/WebP automatically.
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    // Strip console.* (except error/warn) from production bundles.
    removeConsole:
      process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    // Tree-shake large barrel packages so only the exports actually used are
    // bundled. NOTE: do NOT add `three` here — its barrel is huge and the
    // modularize-imports transform makes Turbopack hang while compiling.
    optimizePackageImports: ['lucide-react'],
  },
  productionBrowserSourceMaps: false,
}

export default nextConfig
