import type { NextConfig } from 'next';
import { GIZZMOVEST_PAGE_STEMS } from './lib/gizzmovest-demo';
import { STATIC_PROSPECT_DEMO_SLUGS } from './lib/static-prospect-demos';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: process.cwd(),
  },
  agentRules: false,
  // Inline CSS into HTML to remove render-blocking stylesheet round-trips.
  // Safe here: Tailwind atomic CSS stays small.
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1536, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 78],
    minimumCacheTTL: 31536000,
  },
  async rewrites() {
    // beforeFiles runs before app/demos/[slug], so these previews are not 404s.
    const prospectRewrites = STATIC_PROSPECT_DEMO_SLUGS.flatMap((slug) => [
      {
        source: `/demos/${slug}`,
        destination: `/demos-static/${slug}/index.html`,
      },
      {
        source: `/demos/${slug}/`,
        destination: `/demos-static/${slug}/index.html`,
      },
    ]);
    // Extensionless pages before the asset catch-all. First match wins.
    const gizzmovestRewrites = [
      {
        source: '/demos/gizzmovest',
        destination: '/demos-static/gizzmovest/index.html',
      },
      {
        source: '/demos/gizzmovest/',
        destination: '/demos-static/gizzmovest/index.html',
      },
      ...GIZZMOVEST_PAGE_STEMS.flatMap((page) => [
        {
          source: `/demos/gizzmovest/${page}`,
          destination: `/demos-static/gizzmovest/${page}.html`,
        },
        {
          source: `/demos/gizzmovest/${page}/`,
          destination: `/demos-static/gizzmovest/${page}.html`,
        },
      ]),
      {
        source: '/demos/gizzmovest/:path*',
        destination: '/demos-static/gizzmovest/:path*',
      },
    ];
    return {
      beforeFiles: [...prospectRewrites, ...gizzmovestRewrites],
    };
  },
  async redirects() {
    return [
      {
        source: '/free-growth-plan',
        destination: '/book-a-call',
        permanent: true,
      },
      {
        source: '/pricing/started',
        destination: '/get-started/started',
        permanent: false,
      },
      // trailingSlash is off + skipTrailingSlashRedirect; still resolve /demos/
      {
        source: '/demos/',
        destination: '/demos',
        permanent: false,
      },
      {
        source: '/demos/sb-aesthetics-medical-spa',
        destination: '/demos',
        permanent: false,
      },
      {
        source: '/demos/sb-aesthetics-medical-spa/',
        destination: '/demos',
        permanent: false,
      },
      // OG image is a static file (app/opengraph-image.png) so @vercel/og
      // stays out of the Cloudflare Worker bundle. Keep the old path working.
      {
        source: '/opengraph-image',
        destination: '/opengraph-image.png',
        permanent: false,
      },
      {
        source: '/work/tastes-and-tunes',
        destination: '/work',
        statusCode: 301,
      },
      {
        source: '/work/tastes-and-tunes/',
        destination: '/work',
        statusCode: 301,
      },
      {
        source: '/work/santa-barbara-pest-control',
        destination: '/work/donahue-inspection',
        statusCode: 301,
      },
      {
        source: '/work/santa-barbara-pest-control/',
        destination: '/work/donahue-inspection',
        statusCode: 301,
      },
      {
        source: '/case-studies/freds-upholstery',
        destination: '/work/freds-upholstery',
        statusCode: 301,
      },
      {
        source: '/case-studies/freds-upholstery/',
        destination: '/work/freds-upholstery',
        statusCode: 301,
      },
      {
        source: '/case-studies',
        destination: '/work',
        statusCode: 301,
      },
      {
        source: '/case-studies/',
        destination: '/work',
        statusCode: 301,
      },
      {
        source: '/services/meta-ads',
        destination: '/services/social-ads',
        statusCode: 301,
      },
      {
        source: '/services/meta-ads/',
        destination: '/services/social-ads',
        statusCode: 301,
      },
      {
        source: '/services/facebook-ads',
        destination: '/services/social-ads',
        statusCode: 301,
      },
      {
        source: '/services/instagram-ads',
        destination: '/services/social-ads',
        statusCode: 301,
      },
      {
        source: '/industries/hvac-seo',
        destination: '/industries/hvac',
        statusCode: 301,
      },
      {
        source: '/industries/hvac-seo/',
        destination: '/industries/hvac',
        statusCode: 301,
      },
      {
        source: '/locations/goleta-seo',
        destination: '/goleta-seo',
        statusCode: 301,
      },
      {
        source: '/locations/goleta-seo/',
        destination: '/goleta-seo',
        statusCode: 301,
      },
      {
        source: '/locations/:slug',
        destination: '/:slug',
        statusCode: 301,
      },
      {
        source: '/industries/solar-seo',
        destination: '/industries/solar',
        statusCode: 301,
      },
      {
        source: '/industries/solar-marketing',
        destination: '/industries/solar',
        statusCode: 301,
      },
      {
        source: '/industries/solar-company',
        destination: '/industries/solar',
        statusCode: 301,
      },
      {
        source: '/services/local-citations',
        destination: '/services/local-citation-campaign',
        statusCode: 301,
      },
      {
        source: '/local-citations',
        destination: '/resources/local-citations-nap-consistency',
        statusCode: 301,
      },
      {
        source: '/resources/local-citations',
        destination: '/resources/local-citations-nap-consistency',
        statusCode: 301,
      },
      {
        source: '/resources/nap-consistency',
        destination: '/resources/local-citations-nap-consistency',
        statusCode: 301,
      },
      {
        source: '/resources/schema-markup',
        destination: '/resources/schema-markup-local-business',
        statusCode: 301,
      },
      {
        source: '/services/schema-markup',
        destination: '/resources/schema-markup-local-business',
        statusCode: 301,
      },
      {
        source: '/schema-markup',
        destination: '/resources/schema-markup-local-business',
        statusCode: 301,
      },
      {
        source: '/services/hosting',
        destination: '/services/website-hosting',
        statusCode: 301,
      },
      {
        source: '/services/website-chat',
        destination: '/services/ai-chat',
        statusCode: 301,
      },
      {
        source: '/services/chat',
        destination: '/services/ai-chat',
        statusCode: 301,
      },
      {
        source: '/santa-maria-ppc',
        destination: '/santa-maria-google-ads',
        statusCode: 301,
      },
      {
        source: '/google-ads-santa-maria',
        destination: '/santa-maria-google-ads',
        statusCode: 301,
      },
      {
        source: '/industries/portable-toilet',
        destination: '/industries/portable-restroom-rental',
        statusCode: 301,
      },
      {
        source: '/industries/porta-potty',
        destination: '/industries/portable-restroom-rental',
        statusCode: 301,
      },
      {
        source: '/industries/holiday-lights',
        destination: '/industries/holiday-lighting',
        statusCode: 301,
      },
      {
        source: '/resources/core-web-vitals',
        destination: '/resources/website-speed-core-web-vitals',
        statusCode: 301,
      },
      {
        source: '/core-web-vitals',
        destination: '/resources/website-speed-core-web-vitals',
        statusCode: 301,
      },
      {
        source: '/resources/website-redesign',
        destination: '/resources/website-redesign-without-losing-seo',
        statusCode: 301,
      },
      {
        source: '/ai-receptionist',
        destination: '/services/ai-receptionist',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), payment=(self "https://link.rankingsb.com")',
          },
        ],
      },
      // Exact /demos index (/:path* does not match the bare path).
      {
        source: '/demos',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/demos/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/demos-static/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/hp',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/hp/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/admin',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/image',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
