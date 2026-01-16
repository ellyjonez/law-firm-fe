// app/robots.ts
import { headers } from 'next/headers'
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const headersList = headers()
  const currentDomain = headersList.get('host')

  const isProduction = process.env.VERCEL_ENV === 'production'
  const primaryDomain = process.env.PRIMARY_DOMAIN

  // Development/staging environment or non-primary production domain
  if (!isProduction || (isProduction && currentDomain !== primaryDomain)) {
    return {
      rules: {
        userAgent: '*',
        disallow: ['/'],
      }
    }
  }

  // Production on primary domain
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/preview/', '/_next/'],
    },
    sitemap: `${process.env.NEXT_PUBLIC_BASE_URL}/sitemap.xml`,
  }
}