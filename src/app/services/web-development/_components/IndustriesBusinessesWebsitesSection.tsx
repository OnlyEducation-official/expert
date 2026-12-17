'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

const INDUSTRIES = [
  {
    title: 'Startups & New Ventures',
    description:
      'Websites that establish credibility quickly and support early-stage growth and validation.',
  },
  {
    title: 'Local & Service-Based Businesses',
    description:
      'Clear, trust-focused websites designed to drive enquiries, calls, and local discovery.',
  },
  {
    title: 'Education & Training Institutions',
    description:
      'Structured websites that communicate programs, credibility, and clarity to students and parents.',
  },
  {
    title: 'Healthcare & Professionals',
    description:
      'Clean, informative websites that build trust while keeping the user experience simple and compliant.',
  },
  {
    title: 'Real Estate & Property Businesses',
    description:
      'High-clarity websites that showcase projects, build confidence, and support long decision cycles.',
  },
  {
    title: 'E-commerce & Product Brands',
    description: 'Websites focused on smooth browsing, performance, and conversion across devices.',
  },
  {
    title: 'Personal Brands & Consultants',
    description:
      'Professional online presence for founders, creators, and experts to showcase authority.',
  },
  {
    title: 'Growing Businesses & Enterprises',
    description:
      'Scalable websites built to support expansion, new services, and long-term maintenance.',
  },
];

function IndustryCard({ title, description }: { title: string; description: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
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
      <Typography
        component="h3"
        sx={{ fontWeight: 900, fontSize: '1.35rem', mb: 0.8, color: 'primary.main' }}
      >
        {title}
      </Typography>

      <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
        {description}
      </Typography>
    </Box>
  );
}

export default function IndustriesBusinessesWebsitesSection() {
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
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="WHO WE WORK WITH"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

              '&:hover': {
                bgcolor: 'rgba(229,154,39,0.08)', // keep same bg
                border: '2px solid #E59A27',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                transform: 'translateY(-1px)', // optional polish
              },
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
            Industries &amp; Businesses We Build Websites For
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We build websites for businesses at different stages — from early startups to
            established brands — adapting structure, design, and technology to their goals.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={2.5}>
          {INDUSTRIES.map((item) => (
            <Grid
              component="article"
              key={item.title}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >
              <IndustryCard title={item.title} description={item.title} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom reassurance */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 920 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            If your industry isn’t listed here, that’s okay. Our approach is flexible and designed
            around how your business communicates, converts, and grows online.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
