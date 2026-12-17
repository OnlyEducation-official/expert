'use client';

import { Box, Container, Stack, Typography, Button } from '@mui/material';
// import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
// import CallRoundedIcon from '@mui/icons-material/CallRounded';
// import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
// import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
// import PaidRoundedIcon from '@mui/icons-material/PaidRounded';
// import Image from 'next/image';

export default function DigitalMarketingHero() {
  //   const phoneNumber = '+91 9090434376'; // replace
  //   const telLink = `tel:${phoneNumber.replace(/\s+/g, '')}`;

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 12, sm: 30 },
        pb: { xs: 8, sm: 14 },
        color: '#fff',
        backgroundImage: `
          linear-gradient(90deg,rgba(13, 13, 13, 0.50) 0%, rgba(13, 13, 13, 0.50) 14%, rgba(13, 13, 13, 0.50) 35%, rgba(13, 13, 13, 0.50) 46%, rgba(245, 245, 245, 0) 56%),
          url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Campaign_marketing_creative_d5e43d02c7.webp")
        `,
        backgroundSize: 'cover',
        backgroundPosition: { xs: '50% center', sm: '80% center', md: '30% 40%' },
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3} sx={{ maxWidth: 720 }} marginTop={10}>
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 32, sm: 44, md: 52 },
              lineHeight: 1.1,
              fontWeight: 800,
            }}
          >
            Campaign Marketing That Drives Measurable Business Growth
          </Typography>

          <Typography
            component="p"
            sx={{
              fontSize: { xs: 16, sm: 18 },
              color: 'rgba(255,255,255,0.85)',
              lineHeight: 1.7,
            }}
          >
            We plan, execute, and optimize goal-driven marketing campaigns that generate qualified
            leads, sales, and brand visibility — backed by data, strategy, and continuous
            optimization.
          </Typography>

          {/* CTAs */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1.5 }}>
            <Button
              variant="contained"
              size="large"
              href="#free-campaign-strategy"
              sx={{
                px: 3,
                py: 1.4,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 800,
              }}
            >
              Get a Free Campaign Strategy
            </Button>

            <Button
              variant="outlined"
              size="large"
              href="#contact"
              sx={{
                px: 3,
                py: 1.4,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 800,
                borderColor: 'rgba(255,255,255,0.7)',
                color: '#fff',
                '&:hover': {
                  borderColor: '#fff',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              Talk to a Campaign Expert
            </Button>
          </Stack>

          {/* Trust Line */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} sx={{ pt: 2 }}>
            {[
              'Lead & sales-driven campaigns',
              'Launch & performance expertise',
              'Data-backed decisions',
            ].map((text) => (
              <Typography
                component="span"
                key={text}
                sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}
              >
                ✓ {text}
              </Typography>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
