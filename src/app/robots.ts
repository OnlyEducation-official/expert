import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = 'https://www.rankkitmedia.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // disallow: ["/admin", "/private"], // optional
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
