'use client';

import { Box, Container, Stack, Typography, Chip } from '@mui/material';
import Image from 'next/image';

type Technology = {
  name: string;
  desc: string;
  logo: string; // /public/images/tech/...
  alt: string;
};

const technologies: Technology[] = [
  {
    name: 'Next.js',
    desc: 'Production-grade React framework for fast, SEO-friendly websites.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/next_js_63af528d08.webp',
    alt: 'Next.js web framework logo',
  },
  {
    name: 'React',
    desc: 'Component-based UI library for scalable frontend applications.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/png_transparent_js_react_js_logo_react_react_native_logos_icon_thumbnail_removebg_preview_6fc55490cf.webp',
    alt: 'React JavaScript library logo',
  },
  {
    name: 'Node.js',
    desc: 'Backend runtime for APIs, integrations, and server-side logic.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/node_js_ae5a409865.webp',
    alt: 'Node.js backend runtime logo',
  },
  {
    name: 'WordPress',
    desc: 'CMS for content-driven and SEO-focused websites.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Wordpress_1024x1024_1_2234eca210.webp',
    alt: 'WordPress CMS logo',
  },
  {
    name: 'MongoDB',
    desc: 'NoSQL database for flexible, scalable data storage.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/mongodb_qtf35g5rmklpcbzu0jtuye_629dfafa22.webp',
    alt: 'MongoDB database logo',
  },
  {
    name: 'AWS',
    desc: 'Cloud infrastructure for hosting, scaling, and deployment.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/aws_12da009493.png',
    alt: 'Amazon Web Services logo',
  },
];

export default function WebTechnologiesSection() {
  return (
    <Box
      id="web-technologies"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        // background: 'linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0))',
        bgcolor: '#FBE6C8',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.6} alignItems="center" textAlign="center" sx={{ mb: { xs: 3, sm: 4 } }}>
          <Chip
            label="Technology Stack"
            sx={{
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
              fontWeight: 950,
              fontSize: { xs: 26, sm: 34, md: 40 },
              letterSpacing: '-0.02em',
              lineHeight: 1.12,
              color: '#161616',
            }}
          >
            Web Technologies We Work With
          </Typography>

          <Box
            aria-hidden
            sx={{
              width: '100%',
              maxWidth: 980,
              height: 2,
              borderRadius: 999,
              bgcolor: '#E59A27',
              opacity: 0.95,
            }}
          />

          <Typography
            component="p"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.85,
              maxWidth: 880,
            }}
          >
            We use modern, battle-tested web technologies to build fast, secure, and scalable
            digital products—optimized for performance, SEO, and long-term growth.
          </Typography>
        </Stack>

        {/* Technology Cards */}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)', // mobile: 2 columns
              md: 'repeat(3, 1fr)', // desktop: 3 columns
              lg: 'repeat(4, 1fr)', // desktop: 3 columns
            },
            gap: 2.5,
          }}
        >
          {technologies.map((tech) => (
            <Box
              key={tech.name}
              sx={{
                height: '100%',
                p: { xs: 2.5, sm: 3 },
                backdropFilter: 'blur(10px)',
                transition: 'transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease',
                '&:hover': {
                  transform: { md: 'translateY(-5px)' },
                  borderColor: 'rgba(229,154,39,0.35)',
                  boxShadow: { md: '0px 16px 42px rgba(0,0,0,0.10)' },
                },
                textAlign: 'center',
              }}
            >
              <Stack spacing={1.4} alignItems="center">
                {/* Logo */}
                <Box
                  sx={{
                    position: 'relative',
                    width: 64,
                    height: 64,
                  }}
                >
                  <Image
                    src={tech.logo}
                    alt={tech.alt}
                    fill
                    sizes="64px"
                    style={{ objectFit: 'contain' }}
                  />
                </Box>

                {/* Title */}
                <Typography
                  component="h3"
                  sx={{
                    fontWeight: 950,
                    fontSize: 17.5,
                    lineHeight: 1.25,
                  }}
                >
                  {tech.name}
                </Typography>
              </Stack>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
