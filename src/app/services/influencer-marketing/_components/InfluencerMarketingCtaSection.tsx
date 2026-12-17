'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-scroll';

export default function InfluencerMarketingCtaSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 9 },
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(22,22,22,0.06) 0%, rgba(22,22,22,0.02) 100%)',
      }}
    >
      {/* Subtle background glow */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(700px 260px at 50% -120px, rgba(22,22,22,0.14), transparent 60%)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Stack
          spacing={2}
          alignItems="center"
          textAlign="center"
          sx={{ maxWidth: 880, mx: 'auto' }}
        >
          <Typography
            component="h2"
            sx={{
              fontWeight: 950,
              lineHeight: 1.1,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              color: 'primary.main',
            }}
          >
            Run Influencer Campaigns People Actually Trust
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              lineHeight: 1.85,
              fontSize: { xs: 15, md: 16 },
            }}
          >
            We help brands collaborate with the right creators, design clear campaigns, and build
            credibility without compromising authenticity.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              // href="#contact"
              component={Link}
              smooth
              offset={-20}
              to="industries-brands-we-work-with"
              sx={{
                px: 3.8,
                py: 1.3,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Start Influencer Campaign
            </Button>

            <Button
              variant="outlined"
              size="large"
              // href="#influencer-process"
              component={Link}
              smooth
              offset={-20}
              to="our-influencer-marketing-process"
              sx={{
                px: 3.8,
                py: 1.3,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              See How We Work
            </Button>
          </Stack>

          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
            Creator vetting • Clear guidelines • Transparent reporting
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
