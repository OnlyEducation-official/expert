'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';

const INDUSTRIES = [
  {
    title: 'Startups & Emerging Brands',
    description:
      'Helping new brands establish visibility, clarity, and early recognition in competitive markets.',
  },
  {
    title: 'Local & Service-Based Businesses',
    description:
      'Building strong local presence and recall for businesses that rely on trust and familiarity.',
  },
  {
    title: 'Education & Institutions',
    description:
      'Promoting credibility, awareness, and consistent messaging for education-focused brands.',
  },
  {
    title: 'Healthcare & Professionals',
    description:
      'Strengthening trust-first brand presence while maintaining clarity and compliance.',
  },
  {
    title: 'Real Estate & Lifestyle Brands',
    description:
      'Creating brand familiarity in long decision-cycle industries where recall matters most.',
  },
  {
    title: 'D2C, Retail & Product Brands',
    description: 'Building recognition and preference beyond discounts and short-term promotions.',
  },
  {
    title: 'Personal Brands & Founders',
    description:
      'Positioning individuals as credible, visible, and trusted voices in their domain.',
  },
  {
    title: 'Growing Businesses & Enterprises',
    description: 'Maintaining consistent brand presence while scaling visibility across platforms.',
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
        backgroundColor: 'background.paper',
        borderColor: '#000',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: 'primary.main',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Typography variant="h3" sx={{ fontWeight: 900, fontSize: '1.45rem', color: 'primary.main' }}>
        {title}
      </Typography>

      <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{description}</Typography>
    </Box>
  );
}

export default function IndustriesBrandsWePromoteSection() {
  return (
    <Box
      component="section"
      id="industries-brands-we-promote"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 } }}>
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
            Industries &amp; Brands We Promote
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                lineHeight: 1.85,
                fontStyle: 'italic',
              }}
            >
              Brand promotion
            </Typography>{' '}
            isn’t limited to a single industry. We work with{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                lineHeight: 1.85,
                fontStyle: 'italic',
              }}
            >
              brands at different stages
            </Typography>{' '}
            helping them build{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                lineHeight: 1.85,
                fontStyle: 'italic',
              }}
            >
              visibility
            </Typography>
            ,{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: 'primary.main',
                fontWeight: 900,
                lineHeight: 1.85,
                fontStyle: 'italic',
              }}
            >
              recognition
            </Typography>
            , and{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{ color: 'primary.main', fontWeight: 900, lineHeight: 1.85, fontStyle: 'italic' }}
            >
              trust
            </Typography>{' '}
            where it matters.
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
              }}
            >
              <IndustryCard title={item.title} key={item.title} description={item.description} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom reassurance */}
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            If your industry isn’t listed here, it doesn’t mean we’re not a fit. Our approach adapts
            to how your audience discovers, remembers, and trusts brands.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
