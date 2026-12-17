'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';

const outcomes = [
  {
    icon: <VerifiedRoundedIcon />,
    title: 'Bring the right audience',
    desc: 'Not everyone. Only people with real intent.',
  },
  {
    icon: <TrackChangesRoundedIcon />,
    title: 'Turn clicks into leads',
    desc: 'Clear funnel + landing pages that convert.',
  },
  {
    icon: <InsightsRoundedIcon />,
    title: 'Show what’s working',
    desc: 'Tracking + reporting that proves ROI.',
  },
  {
    icon: <TrendingUpRoundedIcon />,
    title: 'Scale predictably',
    desc: 'Test → optimize → scale what performs.',
  },
];

export default function WhatDigitalMarketingShouldDoSimple() {
  return (
    <Box
      id="what-digital-marketing-should-do"
      component="section"
      sx={{
        py: { xs: 7, sm: 9 },
        scrollMarginTop: 96,
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        {/* Header (short) */}
        <Stack spacing={1.2} sx={{ maxWidth: 820, mb: { xs: 3, sm: 4 } }}>
          <Chip
            label="Clarity"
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
              fontWeight: 950,
              fontSize: { xs: 26, sm: 34, md: 40 },
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#161616',
            }}
          >
            What Digital Marketing Should Actually Do
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.75,
            }}
          >
            Not “posting” and “running ads”. Digital marketing should produce outcomes.
          </Typography>
        </Stack>

        {/* Outcomes (simple, clean, readable) */}
        <Grid container spacing={{ xs: 2.5, sm: 6 }}>
          {outcomes.map((o) => (
            <Grid
              key={o.title}
              size={{ xs: 12, lg: 6 }}
              sx={{
                // xs: 6,
                // lg: 12,
                display: 'flex',
                flexDirection: 'row',
                gap: 3,
              }}
            >
              {/* <Box
                sx={{
                  height: 1,
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 3,
                }}
                // alignItems="center" // 👈 critical fix
                // sx={{
                //   width: 1,
                // }}
              > */}
              {/* Icon */}
              <Box
                aria-hidden
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'rgba(229,154,39,0.10)',
                  border: '1px solid rgba(229,154,39,0.18)',
                  color: 'primary.main',
                  flexShrink: 0,
                  mt: '2px', // 👈 subtle optical alignment
                }}
              >
                {o.icon}
              </Box>

              {/* Text */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography
                  sx={{
                    fontWeight: 900,
                    fontSize: 16,
                    lineHeight: 1.25,
                  }}
                >
                  {o.title}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    color: 'text.secondary',
                    fontSize: 14.5,
                    lineHeight: 1.7,
                    maxWidth: 360, // 👈 keeps text blocks even
                  }}
                >
                  {o.desc}
                </Typography>
              </Box>
              {/* </Box> */}
            </Grid>
          ))}
        </Grid>

        {/* One-line closing (optional but useful) */}
        <Typography
          sx={{
            mt: { xs: 3, sm: 4 },
            fontWeight: 700,
            fontSize: 15.5,
          }}
        >
          A system that creates leads, trust, and measurable growth.
        </Typography>

        {/* SEO helper */}
        <Typography
          component="p"
          sx={{
            position: 'absolute',
            left: -10000,
            width: 1,
            height: 1,
            overflow: 'hidden',
          }}
        >
          Digital marketing should generate qualified leads, improve conversions, provide ROI
          visibility through tracking and reporting, and scale campaigns through testing and
          optimization.
        </Typography>
      </Container>
    </Box>
  );
}
