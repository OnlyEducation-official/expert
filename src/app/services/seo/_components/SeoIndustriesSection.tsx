'use client';

import { Box, Container, Grid, Stack, Typography, Button, Chip } from '@mui/material';
import Link from 'next/link';

const industries = [
  {
    title: 'Local & Service Businesses',
    description:
      'Helping service providers dominate local search results, Google Maps, and “near me” queries.',
    examples: ['Clinics', 'Salons', 'Agencies', 'Consultants'],
  },
  {
    title: 'E-commerce Brands',
    description:
      'SEO strategies designed to increase product visibility, category rankings, and organic sales.',
    examples: ['D2C brands', 'Marketplaces', 'Niche stores'],
  },
  {
    title: 'Startups & Growing Businesses',
    description: 'Building search visibility from the ground up with scalable SEO foundations.',
    examples: ['Early-stage startups', 'SaaS', 'New ventures'],
  },
  {
    title: 'Education & Training',
    description:
      'Improving discoverability for courses, institutes, and education platforms in competitive markets.',
    examples: ['EdTech', 'Coaching institutes', 'Universities'],
  },
  {
    title: 'Healthcare & Professional Services',
    description: 'Trust-focused SEO for industries where credibility and compliance matter.',
    examples: ['Doctors', 'Law firms', 'Financial advisors'],
  },
  {
    title: 'Real Estate & High-Value Services',
    description:
      'Targeting location-specific, high-intent keywords for long decision-cycle industries.',
    examples: ['Real estate', 'Construction', 'B2B services'],
  },
];

function IndustryCard({
  title,
  description,
  examples,
}: {
  title: string;
  description: string;
  examples: string[];
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'white',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', mb: 1, color: 'primary.main' }}>
        {title}
      </Typography>

      <Typography
        sx={{
          color: 'text.secondary',
          lineHeight: 1.7,
          fontSize: 15,
          mb: 1.5,
        }}
      >
        {description}
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
        {examples.map((item) => (
          <Box
            key={item}
            sx={{
              px: 1.2,
              py: 0.5,
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              border: '1px solid',
              borderColor: '#000',
              backgroundColor: 'background.paper',
              mb: 0.8,
              color: 'primary.main',
            }}
          >
            {item}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

export default function SeoIndustriesSection() {
  return (
    <Box
      component="section"
      id="seo-industries"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.5} sx={{ mb: { xs: 4, md: 6 } }}>
          {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
            WHO WE WORK WITH
          </Typography> */}
          <Chip
            label="SEO FUNDAMENTALS"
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
              fontWeight: 900,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Industries &amp; Businesses We Serve
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            While every SEO strategy is customized, we’ve helped businesses across multiple
            industries improve visibility, traffic quality, and lead generation.
          </Typography>
        </Stack>

        {/* Industry Cards */}
        <Grid container spacing={3}>
          {industries.map((industry) => (
            <Grid
              key={industry.title}
              size={{
                xs: 12,
                lg: 4,
              }}
            >
              <IndustryCard
                title={industry.title}
                description={industry.description}
                examples={industry.examples}
              />
            </Grid>
          ))}
        </Grid>

        {/* CTA BLOCK */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            border: '1px solid',
            borderColor: 'divider',
            background: 'linear-gradient(180deg, rgba(229,154,39,0.06), rgba(229,154,39,0.02))',
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '1.25rem', md: '1.45rem' },
                  mb: 0.8,
                }}
              >
                Not sure if SEO will work for your industry?
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                SEO isn’t industry-dependent — it’s intent-dependent. If people search for your
                service, SEO can help you capture demand and grow sustainably.
              </Typography>
            </Grid>

            <Grid>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.2}
                alignItems={{ md: 'flex-end' }}
              >
                <Button
                  variant="contained"
                  size="large"
                  LinkComponent={Link}
                  href="/contact-us"
                  sx={{
                    px: 3,
                    py: 1.3,
                    fontWeight: 700,
                    textTransform: 'none',
                    borderRadius: 2,
                  }}
                >
                  Get in Touch for SEO
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  href="tel:+919090434376"
                  sx={{
                    px: 3,
                    py: 1.3,
                    fontWeight: 700,
                    textTransform: 'none',
                    borderRadius: 2,
                  }}
                >
                  Talk to an SEO Expert
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

/* Industry Card */
