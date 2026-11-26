import type { NextConfig } from 'next'

const inmutable = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [50, 72, 80],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 204, 246, 256, 280, 384],
  },
  // data/datos.json se lee en el build; las páginas son estáticas.
  outputFileTracingIncludes: { '/**': ['./data/**', './assets/og/**'] },
  async headers() {
    return [
      { source: '/capturas/:path*', headers: inmutable },
      { source: '/fotos/:path*', headers: inmutable },
      { source: '/app/:path*', headers: inmutable },
    ]
  },
}

export default nextConfig
