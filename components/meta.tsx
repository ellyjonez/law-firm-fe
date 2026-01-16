import Head from "next/head";
import { useRouter } from "next/router";
import siteConfig from "site.config";
import { absoluteUrl, baseUrl } from "lib/utils";

export interface MetaProps {
  title?: string;
  description?: string;
  path?: string;
  metatag?: Array<{ tag: string; attributes: { [key: string]: string } }>;
}

export function Meta({ title, description, metatag }: MetaProps) {
  const router = useRouter();
  const isHomePage = router.asPath === "/";

  // Format title differently for homepage
  const formattedTitle = isHomePage ? siteConfig.name : `${title} | ${siteConfig.name}`;

  // Default meta image with fallback
  const metaImageUrl = baseUrl("/meta.png");

  return (
    <Head>
      {/* Drupal metatags take precedence */}
      {metatag?.map((meta, index) => {
        if (meta.tag === "meta") {
          return <meta key={index} {...meta.attributes} />;
        }
        if (meta.tag === "link") {
          return <link key={index} {...meta.attributes} />;
        }
        return null;
      })}

      {/* Fallback meta tags if Drupal doesn't provide them */}
      <title>{formattedTitle}</title>
      <meta name="description" content={description || siteConfig.slogan} />

      {/* OpenGraph tags */}
      <meta property="og:title" content={formattedTitle} />
      <meta property="og:description" content={description || siteConfig.slogan} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={baseUrl(router.asPath)} />
      <meta property="og:site_name" content={siteConfig.name} />
      <meta property="og:image" content={metaImageUrl} />
      <meta property="og:image:secure_url" content={metaImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter Card tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={formattedTitle} />
      <meta name="twitter:description" content={description || siteConfig.slogan} />
      <meta name="twitter:image" content={metaImageUrl} />

      {/* Additional tags */}
      <meta name="author" content={siteConfig.name} />
      <link rel="canonical" href={baseUrl(router.asPath)} />

      {/* Add structured data for homepage only if not provided by Drupal */}
      {isHomePage && !metatag?.some(meta =>
        meta.attributes?.type === "application/ld+json"
      ) && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LawFirm",
                "name": siteConfig.name,
                "description": siteConfig.slogan,
                "url": baseUrl("/"),
                "areaServed": "California",
                "additionalType": "Administrative Law Firm",
                "priceRange": "$$",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": `${siteConfig.address.street}, ${siteConfig.address.suite}`,
                  "addressLocality": siteConfig.address.city,
                  "addressRegion": siteConfig.address.state,
                  "postalCode": siteConfig.address.zip,
                  "addressCountry": siteConfig.address.country
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": siteConfig.contact.phone,
                  "contactType": "legal services"
                }
              })
            }}
          />
        )}
    </Head>
  );
}