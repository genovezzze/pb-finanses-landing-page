 import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig = {
  images: {
    // WebP only: AVIF encodes several times slower, which made the first
    // visitor of every image wait. Sizes stop at 1920 so no 4K variants.
    formats: ['image/webp'],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    // Optimised variants are cached for a year instead of re-encoded.
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd8j0ntlcm91z4.cloudfront.net',
      },
    ],
  },
}

export default withNextIntl(nextConfig)
