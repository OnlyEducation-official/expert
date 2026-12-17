// app/layout.tsx
import type { Metadata } from 'next';

const SITE_URL = 'https://www.rankkitmedia.com/'; // change if needed
const SITE_NAME = 'Ad Expert';
const BRAND_CITY = 'Navi Mumbai';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: `${SITE_NAME} – Digital Marketing Agency in ${BRAND_CITY}`,

  description:
    'Ad Expert is a performance-driven digital marketing agency in Navi Mumbai offering SEO, website development, Google Ads, Meta Ads, and influencer marketing to help brands generate leads, sales, and long-term growth.',

  keywords: [
    'digital marketing agency',
    'digital marketing agency in navi mumbai',
    'seo services',
    'seo company in navi mumbai',
    'website development company',
    'social media marketing agency',
    'performance marketing agency',
    'google ads agency',
    'meta ads agency',
    'local seo services',
    'lead generation agency',
    'branding and marketing agency',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: `${SITE_NAME} | Digital Marketing Agency in ${BRAND_CITY}`,
    description:
      'SEO, performance marketing, website development, Google Ads, Meta Ads, and influencer marketing for measurable business growth.',
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // const jsonLd = {
  //   "@context": "https://schema.org",
  //   "@type": "Organization",
  //   name: SITE_NAME,
  //   url: SITE_URL,
  //   description:
  //     "Digital marketing agency providing SEO services, website development, performance marketing and influencer marketing.",
  //   areaServed: "IN",
  //   knowsAbout: [
  //     "Digital Marketing",
  //     "SEO Services",
  //     "Website Development",
  //     "Influencer Marketing",
  //     "Performance Marketing",
  //   ],
  // };

  return (
    // <html lang="en">
    //   <head>
    //     <meta name="viewport" content="width=device-width, initial-scale=1" />
    //     <script
    //       type="application/ld+json"
    //       dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    //     />
    //   </head>
    //   <body>
    // <ThemeRegistry>
    <>
      {children}

      {/* <FloatingActions /> */}
    </>
    // </ThemeRegistry>
    //   </body>
    // </html>
  );
}
