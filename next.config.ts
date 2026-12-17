// import type { NextConfig } from 'next';

// const nextConfig: NextConfig = {
//   /* config options here */
//   transpilePackages: ['mui-tel-input'],
// };

// export default nextConfig;

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['mui-tel-input'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'api.rankkit.in',
        pathname: '/**', // allow all image paths
      },
      {
        protocol: 'https',
        hostname: 'd2bycivxg9nhe2.cloudfront.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
    ],
    // Alternative (legacy, simpler):
    domains: ['api.rankkit.in', 'rankkit-strapi-db.s3.ap-south-1.amazonaws.com'],
  },
};

export default nextConfig;
