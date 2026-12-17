'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const SELECTION_SIGNALS = [
  {
    title: 'Audience Relevance',
    description:
      'We prioritize influencers whose audience genuinely matches your target market — demographics, interests, and intent.',
  },
  {
    title: 'Engagement Quality',
    description: 'We analyze real engagement patterns, not inflated likes or automated comments.',
  },
  {
    title: 'Content Style & Brand Fit',
    description:
      'Creators must align with your brand tone, values, and communication style — not just category relevance.',
  },
  {
    title: 'Authenticity & Credibility',
    description:
      'We avoid creators with inconsistent messaging, forced promotions, or trust-diluting behavior.',
  },
  {
    title: 'Past Brand Collaborations',
    description:
      'We review how influencers have handled previous brand partnerships and audience response.',
  },
  {
    title: 'Platform Strength',
    description:
      'Some creators perform better on specific platforms. We match creators to where they perform best.',
  },
];

export default function InfluencerSelectionSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#E59A2712',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="CREATOR SELECTION"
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
            How We Choose the Right Influencers
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Choosing the wrong influencer can harm credibility. Our selection process is designed to
            protect brand trust while maximizing campaign impact.
          </Typography>
        </Stack>

        {/* Signals Grid */}
        <Grid container spacing={3}>
          {SELECTION_SIGNALS.map((signal) => (
            <Grid
              component="article"
              key={signal.title}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >
              <Box
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: 4,
                  border: '2.5px solid black',
                  backgroundColor: 'background.paper',
                }}
              >
                <Stack spacing={1}>
                  <Typography
                    component="h3"
                    sx={{
                      fontWeight: 900,
                      fontSize: '1.45rem',
                      color: 'primary.main',
                      lineHeight: 1.25,
                    }}
                  >
                    {signal.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: 'text.secondary',
                      lineHeight: 1.75,
                      fontSize: 14.5,
                    }}
                  >
                    {signal.description}
                  </Typography>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Bottom reassurance */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Every creator we recommend is vetted with your brand reputation in mind — not just
            campaign reach.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
