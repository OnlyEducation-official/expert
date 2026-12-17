'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

const WEBSITE_TYPES = [
  {
    title: 'Business Websites',
    description:
      'Professional websites designed to build trust, clearly explain your services, and convert visitors into enquiries.',
  },
  {
    title: 'Landing Pages',
    description:
      'High-conversion pages built for campaigns, ads, or product launches with a single focused goal.',
  },
  {
    title: 'Brand & Portfolio Websites',
    description:
      'Visually refined websites that showcase your brand identity, work, and story with clarity and confidence.',
  },
  {
    title: 'E-commerce Websites',
    description:
      'Online stores built for smooth browsing, secure checkout, and scalable product management.',
  },
  {
    title: 'CMS-Based Websites',
    description:
      'Websites powered by easy-to-manage content systems so you can update pages without technical help.',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Tailored web solutions for unique workflows, dashboards, or business-specific requirements.',
  },
];

function WebsiteTypeCard({ title, description }: { title: string; description: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.5px solid',
        borderColor: '#000',
        backgroundColor: '#E59A27',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
        color: 'primary.main',
      }}
    >
      <Stack spacing={1}>
        <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', color: 'white' }}>
          {title}
        </Typography>

        <Typography sx={{ lineHeight: 1.75, color: 'white' }}>{description}</Typography>
      </Stack>
    </Box>
  );
}

export default function TypesOfWebsitesSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'primary.main',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="WHAT WE BUILD"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid white',
              color: 'white',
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
              color: 'white',
            }}
          >
            Types of Websites We Build
          </Typography>

          <Typography sx={{ color: 'white', lineHeight: 1.85 }}>
            Every business has different goals. We design and develop websites based on what your
            brand needs to communicate, support, and achieve.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={2.5}>
          {WEBSITE_TYPES.map((item) => (
            <Grid
              component="article"
              key={item.title}
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <WebsiteTypeCard title={item.title} description={item.description} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
