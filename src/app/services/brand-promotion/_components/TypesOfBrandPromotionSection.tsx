'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const BRAND_PROMOTION_TYPES = [
  {
    title: 'Digital Brand Presence',
    description:
      'Building a consistent and recognizable presence across key digital platforms where your audience already spends time.',
    outcome: 'Stronger visibility & familiarity',
  },
  {
    title: 'Content-Driven Promotion',
    description:
      'Using meaningful, brand-aligned content to communicate value, build trust, and reinforce positioning.',
    outcome: 'Authority & recall over time',
  },
  {
    title: 'Influencer & Creator Promotion',
    description:
      'Partnering with relevant creators to extend reach and borrow trust from voices your audience already follows.',
    outcome: 'Credibility through association',
  },
  {
    title: 'Launch & Awareness Campaigns',
    description:
      'Promoting new brands, products, or initiatives with focused visibility during critical launch windows.',
    outcome: 'High-impact initial awareness',
  },
  {
    title: 'Local & Regional Brand Visibility',
    description:
      'Increasing brand presence within specific cities or regions through targeted promotion and repetition.',
    outcome: 'Top-of-mind local recall',
  },
  {
    title: 'Reputation & Trust Building',
    description:
      'Strengthening brand perception through reviews, mentions, and credibility-focused promotion.',
    outcome: 'Increased confidence & trust',
  },
];

function BrandPromotionCard({
  title,
  description,
  outcome,
}: {
  title: string;
  description: string;
  outcome: string;
}) {
  return (
    <Box
      component="article"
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
      <Stack spacing={1.3}>
        <Typography
          component="h3"
          sx={{ fontWeight: 900, fontSize: '1.45rem', color: 'primary.main' }}
        >
          {title}
        </Typography>

        <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
          {description}
        </Typography>

        {/* Outcome tag */}
        <Box
          component="strong"
          sx={{
            mt: 'auto',
            pt: 1,
            display: 'inline-flex',
            alignItems: 'center',
            borderRadius: 999,
            px: 1.3,
            py: 0.6,
            border: '2.5px solid',
            borderColor: '#000',
            backgroundColor: 'background.paper',
            width: 'fit-content',
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: 'text.secondary' }}>
            {outcome}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}

export default function TypesOfBrandPromotionSection() {
  return (
    <Box
      component="section"
      id="types-of-brand-promotion"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="OUR SERVICES"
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
            Types of Brand Promotion We Handle
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Brand promotion isn’t one-size-fits-all. We choose the right approach based on how your{' '}
            <Typography
              component="span"
              sx={{
                fontWeight: 900,
                color: 'primary.main',
                fontStretch: 'expanded',
                fontStyle: 'italic',
                fontSize: { xs: '1.15rem', md: '1.125rem' },
              }}
            >
              audience discovers
            </Typography>
            ,{' '}
            <Typography
              component="span"
              sx={{
                fontWeight: 900,
                color: 'primary.main',
                fontStretch: 'expanded',
                fontStyle: 'italic',
                fontSize: { xs: '1.15rem', md: '1.125rem' },
              }}
            >
              remembers
            </Typography>{' '}
            and trusts brands in your market.
          </Typography>
        </Stack>

        {/* Cards */}
        <Grid container spacing={2.5}>
          {BRAND_PROMOTION_TYPES.map((item) => (
            <Grid
              component="article"
              key={item.title}
              size={{
                xs: 12,
                md: 6,
              }}
            >
              <BrandPromotionCard
                description={item.description}
                outcome={item.outcome}
                title={item.title}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
