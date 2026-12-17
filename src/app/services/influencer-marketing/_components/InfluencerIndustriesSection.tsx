'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const INDUSTRIES = [
  {
    title: 'D2C & E-commerce Brands',
    description:
      'Influencer campaigns that drive discovery, product trust, and repeat visibility across niche audiences.',
  },
  {
    title: 'Startups & Emerging Brands',
    description:
      'Launch-focused collaborations that build early credibility and accelerate awareness in competitive markets.',
  },
  {
    title: 'Education & Training',
    description:
      'Trust-first creator collaborations to reach students and parents with clarity and credibility.',
  },
  {
    title: 'Local & Service Businesses',
    description:
      'Regional and city-based creators to improve local recall and drive enquiries through familiar voices.',
  },
  {
    title: 'Healthcare & Professionals',
    description:
      'Brand-safe influencer partnerships that balance trust, compliance, and audience relevance.',
  },
  {
    title: 'Real Estate & High-Ticket',
    description:
      'Creators that build confidence and awareness for long decision-cycle purchases and premium offerings.',
  },
  {
    title: 'Lifestyle & Consumer Brands',
    description:
      'Content-led collaborations that improve brand preference and increase share-of-voice.',
  },
  {
    title: 'Personal Brands & Founders',
    description:
      'Creator strategies to position founders as credible voices and improve authority through consistent presence.',
  },
];

function IndustryCard({ title, description }: { title: string; description: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.5px solid black',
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

      <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{description}</Typography>
    </Box>
  );
}

export default function InfluencerIndustriesSection() {
  return (
    <Box
      component="section"
      id="influencer-industries"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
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
            Industries &amp; Brands We Work With
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We run influencer campaigns for brands at different stages—from early startups to
            established businesses—by matching the right creators, tone, and audience intent.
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
                sm: 6,
                lg: 4,
              }}
            >
              <IndustryCard title={item.title} description={item.description} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 920 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            If your industry isn’t listed here, that’s fine. Influencer marketing works best when
            the audience fit is strong and the creator voice feels authentic for your category.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
