export default function sitemap() {
  const base = 'https://rankkitmedia.com';

  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/services/digital-marketing`, lastModified: new Date() },
    { url: `${base}/services/seo`, lastModified: new Date() },
    { url: `${base}/services/campaign-marketing`, lastModified: new Date() },
    { url: `${base}/services/brand-promotion`, lastModified: new Date() },
    { url: `${base}/services/web-development`, lastModified: new Date() },
    { url: `${base}/services/influencer-marketing`, lastModified: new Date() },
  ];
}
