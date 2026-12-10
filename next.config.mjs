/** @type {import('next').NextConfig} */
const nextConfig = {
  // Prompt 08 §B — Performance.
  images: {
    // Serve AVIF where supported (smaller than WebP), fall back to WebP.
    // Source images are already WebP; this covers the remaining raster
    // assets served through next/image.
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // lucide-react ships hundreds of icons; tree-shake the import so
    // each page only bundles the icons it actually renders.
    optimizePackageImports: ['lucide-react'],
  },
  // Cache the Open Graph image for a day (revalidated weekly).
  async headers() {
    return [
      {
        source: '/og-image.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
    ];
  },
  // Prompt 09 §A: /login and /register were redirect-only pages
  // (307 to /auth?mode=...) with no content of their own and zero
  // internal links. The route folders are deleted; these permanent
  // 301s preserve any bookmarked/external link. Next.js appends the
  // original query string (returnUrl, project, ...) automatically.
  async redirects() {
    const redirects = [
      { source: '/login', destination: '/auth?mode=login', permanent: true },
      {
        source: '/register',
        destination: '/auth?mode=register',
        permanent: true,
      },
      // The /preview studio wrapper was removed — its live-demo buttons
      // now link straight to the demo sites. Old preview bookmarks land
      // on the project detail page instead of a 404.
      {
        source: '/preview/:slug',
        destination: '/projects/:slug',
        permanent: true,
      },
    ];

    // v16: the admin moved to a standalone site. Old /admin/*
    // bookmarks land on the admin site instead of a 404 — only when
    // NEXT_PUBLIC_ADMIN_URL is configured. Temporary (307) on purpose:
    // the admin URL may change while the split is being set up, and a
    // 308 would cache in visitors' browsers.
    const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL;
    if (adminUrl) {
      redirects.push({
        source: '/admin/:path*',
        destination: `${adminUrl}/admin/:path*`,
        permanent: false,
      });
    }

    return redirects;
  },
};

export default nextConfig;
