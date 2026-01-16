/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [process.env.NEXT_IMAGE_DOMAIN],
  },
  async redirects() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap.xml',
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/api/revalidate',
          destination: '/api/revalidate',
        },
      ],
      afterFiles: [
        {
          source: "/articles",
          destination: "/articles/0",
        },
        {
          source: "/results",
          destination: "/results/0",
        },
        {
          source: '/api/:path*',
          destination: '/api/:path*',
        },
        // Rewrite rule for static files
        {
          source: '/sites/default/files/:path*',
          destination: `${process.env.NEXT_PUBLIC_DRUPAL_BASE_URL}/sites/default/files/:path*`,
        },
      ],
    }
  },
}

module.exports = nextConfig;
