import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig = {
  images: {
    // Every photo in /public/images is already a compressed WebP (max ~2000px,
    // under 250 KB), so they are served as-is straight from the CDN. On Vercel
    // the on-demand optimiser re-encoded each size on its first request, which
    // is what made photos appear late; serving the files directly removes it.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd8j0ntlcm91z4.cloudfront.net',
      },
    ],
  },
  async headers() {
    return [
      {
        // Let browsers keep photos for a week (and quietly refresh for a month
        // after), so repeat visits show them instantly from cache.
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' },
        ],
      },
    ]
  },
}

export default withNextIntl(nextConfig)
