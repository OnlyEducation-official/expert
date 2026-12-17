'use client';

import theme from '@/theme/theme';
import { Box, Container, Typography } from '@mui/material';
import Image from 'next/image';
import { v4 as uuidv4 } from 'uuid';

// Falls back to the public S3 bucket when NEXT_PUBLIC_AWS_CDN_URL is not set (e.g. no .env locally).
const CDN_URL = (
  process.env.NEXT_PUBLIC_AWS_CDN_URL || 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com'
).replace(/\/+$/, '');

export default function LogoSlider() {
  const speed = 35;
  const height = 80;
  const gap = 48;

  const logos = [
    { src: `${CDN_URL}/comix_818721f070.webp`, alt: 'commix' },
    { src: `${CDN_URL}/eduniaa_72fbc38ff1.webp`, alt: 'eduniaaLogo' },
    { src: `${CDN_URL}/gutwrench_964cdd174e.webp`, alt: 'gutwrench' },
    { src: `${CDN_URL}/kalp_6bc14db870.webp`, alt: 'kalp' },
    { src: `${CDN_URL}/madhuban_ee11250bb6.webp`, alt: 'madhuban' },
    { src: `${CDN_URL}/onlyedu_96883a78ee.webp`, alt: 'onlyEdu' },
    {
      src: `${CDN_URL}/desi_Organic_1adc23dd6b.webp`,
      alt: 'theDesiOrganics',
    },
    { src: `${CDN_URL}/tkt_17380fe1a7.webp`, alt: 'tkt' },
    { src: `${CDN_URL}/vijay_0df05c82fe.webp`, alt: 'vijayIndiaPro' },
    { src: `${CDN_URL}/zerodegree_fe8725d28f.webp`, alt: 'zeroDegree' },
  ];

  const animationDuration = `${speed}s`;
  return (
    <Container maxWidth="xl">
      <Typography
        component="h2"
        sx={{
          fontWeight: 950,
          fontSize: { xs: 26, sm: 34, md: 40 },
          letterSpacing: '-0.02em',
          lineHeight: 1.12,
          alignItems: 'center',
        }}
      >
        Our Happy Clients
      </Typography>
      <Box
        sx={{
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          width: '100%',
          py: { xs: 2, md: 4 },
          position: 'relative',
          [theme.breakpoints.down('sm')]: {
            '&:before': { display: 'none' },
            '&:after': { display: 'none' },
          },
        }}
        className="logo-slider"
      >
        <style>
          {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }

          .track {
            display: inline-flex;
            align-items: center;
            animation: scroll linear infinite;
            animation-duration: ${animationDuration};
          }

          .logo:hover {
            transform: scale(1.15);
          }
        `}
        </style>

        {/* 2 Tracks for seamless looping */}
        <Box
          className="track"
          sx={{
            animationPlayState: 'running',
            '&:hover': { animationPlayState: 'paused' },
          }}
        >
          {[...logos, ...logos, ...logos, ...logos].map((logo) => (
            <Box
              key={uuidv4()}
              sx={{
                mx: `${gap / 16}rem`,
                height,
                display: 'flex',
                alignItems: 'center',
                transition: 'transform 0.3s ease',
              }}
              className="logo"
            >
              <Box
                sx={{
                  position: 'relative',
                  // width: '100%',
                  height: '100%',
                  aspectRatio: '18/17',
                  // aspectRatio: '12/10',
                  objectFit: 'contain',
                }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  // width={height * 2}
                  // height={height}
                  fill
                  // width={100}
                  // height={100}
                  // style={{
                  //   // height,
                  //   aspectRatio: '16/9',
                  //   // aspectRatio: '4/2',
                  //   // width: 'auto',
                  //   objectFit: 'contain',
                  // }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
