'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

const idealFor = [
  'Startups looking to acquire customers consistently',
  'Local businesses that want more qualified leads',
  'Growing brands tired of random ads and poor ROI',
  'Founders who want clarity, not vanity metrics',
  'Businesses ready to scale with data-driven marketing',
];

export default function WhoItsIdealForSection() {
  return (
    <Box
      id="ideal-for"
      component="section"
      sx={{
        py: { xs: 7, sm: 9 },
        scrollMarginTop: 96,
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          {/* Eyebrow */}
          <Chip
            label="Who It’s Ideal For"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 800,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
            }}
          />

          {/* Heading */}
          <Typography
            component="h2"
            sx={{
              fontWeight: 950,
              fontSize: { xs: 26, sm: 32, md: 38 },
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: '#161616',
            }}
          >
            Who This Digital Marketing Service Is Ideal For
          </Typography>

          {/* Subtext */}
          <Typography
            sx={{
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.85,
              color: 'text.secondary',
            }}
          >
            This service works best for businesses that want structured growth, predictable results,
            and measurable ROI—not random marketing activity.
          </Typography>

          {/* List */}
          <Stack spacing={1.4} sx={{ pt: 1 }}>
            {idealFor.map((item) => (
              <Typography
                key={item}
                sx={{
                  fontSize: { xs: 15.5, sm: 16 },
                  lineHeight: 1.8,
                  fontWeight: 500,
                }}
              >
                • {item}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
