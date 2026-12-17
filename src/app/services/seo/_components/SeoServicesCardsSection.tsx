'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import { Element } from 'react-scroll';

const seoServices = [
  {
    title: 'SEO Audit & Strategy',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/seo_audit_and_stratergy_d08d0ab7a7.png',
    description:
      'Deep analysis of your website, competitors, and search landscape to build a clear, data-backed SEO roadmap.',
  },
  {
    title: 'Keyword Research',
    description:
      'We identify keywords that match real search intent—not just volume—so traffic actually converts.',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Keyword_Research_eb0e8e7872.png',
  },
  {
    title: 'On-Page SEO',
    description:
      'Optimizing pages, content structure, metadata, and internal links to improve rankings and relevance.',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/on_page_seo_2e19afeed8.png',
  },
  {
    title: 'Technical SEO',
    description:
      'Fixing crawl issues, site speed, mobile usability, and indexability to keep your site search-engine friendly.',
    // href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/technical_seo_fb950755ff.webp',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_21_4e92e72e12.png',
  },
  {
    title: 'Content Optimization',
    description:
      'Enhancing existing content and creating SEO-driven pages that answer user questions and rank long-term.',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/on_page_seo_removebg_preview_5b4fadcffe.png',
  },
  {
    title: 'Authority & Link Building',
    description:
      'Building credibility through ethical backlinks and brand mentions that strengthen domain authority.',
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/authority_and_link_building_removebg_preview_179a8e2f8b.png',
  },
];

function ServiceCard({
  title,
  description,
  href,
}: {
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        // width: { xs: 400, sm: 1 },
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.default',
        transition: 'all 220ms ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.5,
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Box>
        <Image src={href} alt="seo-service-icon" width={80} height={80} />
      </Box>
      {/* <Box> */}
      {/* Tag */}
      <Box
        sx={{
          //   display: 'inline-block',
          mb: 1.4,
          px: 1.4,
          py: 0.6,
          //   borderRadius: 999,
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 0.6,
          color: 'primary.main',
          backgroundColor: 'white',
          textAlign: 'center',
          // opacity: 0.12,
        }}
      >
        {/* </Box> */}

        {/* Title */}
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: '1.15rem',
            mb: 1,
          }}
        >
          {title}
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            color: 'text.secondary',
            lineHeight: 1.75,
            fontSize: 15,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Box>
  );
}

export default function SeoServicesCardsSection() {
  return (
    <Element name="free-seo-audit">
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 10 },
          backgroundColor: 'background.paper',
        }}
      >
        <Container maxWidth="xl">
          {/* Heading */}
          <Stack spacing={1.5} sx={{ mb: { xs: 4, md: 6 } }}>
            <Chip
              label="WHAT WE DO"
              sx={{
                alignSelf: 'flex-start',
                fontWeight: 900,
                borderRadius: 999,
                bgcolor: 'rgba(229,154,39,0.08)',
                border: '1px solid rgba(229,154,39,0.22)',
              }}
            />

            <Typography
              component="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.9rem', md: '2.4rem' },
                lineHeight: 1.15,
                color: 'primary.main',
              }}
            >
              Our SEO Services
            </Typography>

            <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              We don’t offer one-size-fits-all SEO. Every service below plays a specific role in
              <Typography component="span" sx={{ color: 'primary.main' }}>
                {' '}
                improving
              </Typography>{' '}
              <Typography component="span" sx={{ color: 'primary.main' }}>
                visibility
              </Typography>
              ,{' '}
              <Typography component="span" sx={{ color: 'primary.main' }}>
                traffic quality
              </Typography>
              , and{' '}
              <Typography component="span" sx={{ color: 'primary.main' }}>
                long-term growth.
              </Typography>
            </Typography>
          </Stack>

          {/* Cards Grid */}
          <Grid container spacing={3}>
            <Grid container spacing={3}>
              {seoServices.map((service) => (
                <Grid
                  key={service.title}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 4,
                  }}
                  // sx={{
                  //   display: { xs: 'flex', sm: 'block' },
                  //   justifyContent: { xs: 'center', sm: 'unset' },
                  // }}
                >
                  <ServiceCard
                    title={service.title}
                    description={service.description}
                    href={service.href}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Element>
  );
}

/* Card Component */
