/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fixed-path alias handled at the routing layer (never invokes a function, so it
  // can't fail the way a Server-Component redirect() can). /dashboard is just an
  // entry point; the real default tab is /dashboard/optimize.
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/dashboard/optimize',
        permanent: false,
      },
      // Blog pagination moved from /blog?page=N (forces a dynamic render per request)
      // to static /blog/page/N. Keep old links + indexed URLs working.
      {
        source: '/blog',
        has: [{ type: 'query', key: 'page', value: '(?<page>[2-9]|[1-9][0-9]{1,3})' }],
        destination: '/blog/page/:page',
        permanent: true,
      },
      {
        source: '/blog',
        has: [{ type: 'query', key: 'page' }],
        destination: '/blog',
        permanent: true,
      },
    ];
  },
  // Proxy API requests to the NestJS backend during development
  async rewrites() {
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
    const isProd = process.env.NODE_ENV === 'production';
    return [
      // Dev-only. In production this rewrite pointed at localhost:4000, so every
      // unmatched /api/* probe from a scanner became a failing proxy request.
      ...(isProd
        ? []
        : [{
            source: '/api/:path*',
            destination: 'http://localhost:4000/api/:path*',
          }]),
      // Proxy hosted image links through the main domain
      // GET optimage.dreamintrepid.com/i/:filename → Railway /i/:filename
      {
        source: '/i/:path*',
        destination: `${apiBase}/i/:path*`,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://pagead2.googlesyndication.com https://www.googletagmanager.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https://pagead2.googlesyndication.com https://www.google-analytics.com https://www.googletagmanager.com https://res.cloudinary.com https://images.unsplash.com",
              "media-src 'self' data: blob:",
              "connect-src 'self' http://localhost:4000 ws://localhost:3000 https://optimageservice.dreamintrepid.com https://optimageservice.vercel.app https://*.supabase.co https://www.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://accounts.google.com",
              "frame-src 'self' https://googleads.g.doubleclick.net https://accounts.google.com"
            ].join('; '),
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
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
