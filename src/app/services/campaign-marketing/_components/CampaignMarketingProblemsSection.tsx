'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const problems = [
  {
    title: 'Ad spend wasted with no ROI',
    description:
      'Campaigns run without clear targeting, funnel structure, or conversion tracking—so money gets spent but outcomes stay unclear.',
  },
  {
    title: 'Inconsistent leads & sales',
    description:
      'Results come in spikes because there’s no repeatable campaign framework or optimization cycle to stabilize performance.',
  },
  {
    title: 'Wrong audience targeting',
    description:
      'Ads reach people who aren’t ready to buy, causing low-quality leads, poor conversion rates, and higher costs.',
  },
  {
    title: 'Weak messaging & creatives',
    description:
      'Even with the right audience, poor offers and unclear creatives reduce clicks, engagement, and conversions.',
  },
  {
    title: 'High cost per lead / conversion',
    description:
      'Without testing and optimization, campaigns stay expensive—while competitors improve efficiency over time.',
  },
  {
    title: 'No clarity on what’s working',
    description:
      'Businesses run campaigns without proper tracking and reporting, making it impossible to scale confidently.',
  },
];

export default function CampaignMarketingProblemsSection() {
  return (
    <Box
      component="section"
      id="campaign-problems"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.100',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 780 }}>
          <Chip
            label="CHALLENGES WE FIX"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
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
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Problems Campaign Marketing Solves
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Campaign marketing works best when it fixes the root causes—targeting, messaging, funnel
            structure, and optimization. Here are the most common issues we solve.
          </Typography>
        </Stack>

        {/* Minimal list-style cards */}
        <Grid container spacing={2.2}>
          {problems.map((p) => (
            <Grid
              key={p.title}
              size={{
                xs: 12,
                sm: 12,
                lg: 4,
              }}
            >
              <Box
                sx={{
                  borderRadius: 2.5,
                  p: { xs: 2.2, md: 2.6 },
                  border: '2.5px solid',
                  borderColor: '#E59A27',
                  backgroundColor: 'background.default',
                }}
              >
                <Stack direction="row" spacing={1.6} alignItems="flex-start">
                  {/* Small marker */}
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      mt: '7px',
                      backgroundColor: 'primary.main',
                      opacity: 0.65,
                      flexShrink: 0,
                    }}
                  />

                  <Box>
                    <Typography
                      component="h3"
                      sx={{ fontWeight: 900, fontSize: '1.05rem', mb: 0.6, color: 'primary.main' }}
                    >
                      {p.title}
                    </Typography>
                    <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {p.description}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
