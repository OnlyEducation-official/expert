/* eslint-disable react/jsx-props-no-spreading */

'use client';

import Image from 'next/image';
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

function TechCard({ name, purpose, logo }: { name: string; purpose: string; logo: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 3.5,
        p: 3,
        border: '2.5px solid',
        borderColor: 'primary.main',
        backgroundColor: 'background.default',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Stack spacing={1.4} alignItems="center">
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}
        >
          <Image
            src={logo}
            alt={`${name} logo`}
            width={40}
            height={40}
            style={{ objectFit: 'contain' }}
          />
        </Box>

        <Typography
          variant="h3"
          sx={{ lineHeight: 1.75, color: 'primary.main', typography: 'h6', fontWeight: 700 }}
        >
          {name}
        </Typography>

        <Typography
          variant="subtitle2"
          sx={{
            color: 'text.secondary',
            // lineHeight: 1.6,
          }}
        >
          {purpose}
        </Typography>
      </Stack>
    </Box>
  );
}

const TECHNOLOGIES = [
  {
    name: 'HTML',
    purpose: 'Clean, semantic structure',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/html_cf20e2fa22.webp',
  },
  {
    name: 'CSS',
    purpose: 'Responsive, modern layouts',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/png_transparent_website_web_internet_css_style_css_4680eca386.webp',
  },
  {
    name: 'JavaScript',
    purpose: 'Interactive user experiences',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/javascript_nodejs_logo_27_a300c38aed.webp',
  },
  {
    name: 'Next.js',
    purpose: 'High-performance React framework',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/nextjs_logo_12faa90df1.webp',
  },
  {
    name: 'Node.js',
    purpose: 'Scalable backend & APIs',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/nodejs_83278bffe6.webp',
  },
  {
    name: 'MySQL',
    purpose: 'Reliable data storage',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/mysql_logo_e1cfe1062d.webp',
  },
  {
    name: 'WordPress',
    purpose: 'Flexible content management',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Wordpress_1024x1024_1_2234eca210.webp',
  },
  {
    name: 'Strapi',
    purpose: 'Headless CMS for custom builds',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/strapi_logo_973734b076.webp',
  },
];

// function TechCard({ name, purpose, logo }: { name: string; purpose: string; logo: string }) {
//   return (
//     <Box
//       sx={{
//         height: '100%',
//         borderRadius: 3.5,
//         p: 3,
//         border: '2.5px solid',
//         borderColor: 'primary.main',
//         backgroundColor: 'background.default',
//         transition: 'all 220ms ease',
//         '&:hover': {
//           transform: 'translateY(-4px)',
//           boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
//         },
//       }}
//     >
//       <Stack spacing={1.4} alignItems="center">
//         <Box
//           sx={{
//             width: 64,
//             height: 64,
//             borderRadius: 3,
//             backgroundColor: 'background.paper',
//             border: '1px solid',
//             borderColor: 'divider',
//             display: 'grid',
//             placeItems: 'center',
//             overflow: 'hidden',
//           }}
//         >
//           <Image
//             src={logo}
//             alt={`${name} logo`}
//             width={40}
//             height={40}
//             style={{ objectFit: 'contain' }}
//           />
//         </Box>

//         <Typography
//           variant="h3"
//           sx={{ lineHeight: 1.75, color: 'primary.main', typography: 'h6', fontWeight: 700 }}
//         >
//           {name}
//         </Typography>

//         <Typography
//           variant="subtitle2"
//           sx={{
//             color: 'text.secondary',
//             // lineHeight: 1.6,
//           }}
//         >
//           {purpose}
//         </Typography>
//       </Stack>
//     </Box>
//   );
// }

export default function TechnologiesToolsSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="TECH STACK"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid',
              borderColor: 'rgba(229,154,39,0.22)',
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1.15,
              fontSize: { xs: '1.8rem', md: '2.3rem' },
              color: 'primary.main',
            }}
          >
            Technologies &amp; Tools We Use
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We choose technologies based on performance, scalability, and long-term maintainability
            — not trends.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={2.5}>
          {TECHNOLOGIES.map((tech) => (
            <Grid
              component="article"
              key={tech.name}
              size={{
                xs: 12,
                sm: 6,
                md: 6,
                lg: 4,
              }}
            >
              <TechCard name={tech.name} purpose={tech.name} logo={tech.logo} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
