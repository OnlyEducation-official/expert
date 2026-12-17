'use client';

import { Box, Container, Stack, Typography, Button, Chip } from '@mui/material';

export default function InfluencerMarketingHeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 12, sm: 30 },
        pb: { xs: 8, sm: 20 },
        color: '#fff',
        backgroundImage: `
          linear-gradient(
25deg, #0d0d0db3 0%, #0d0d0db3 14%, rgba(245, 245, 245, 0) 56%),
          url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_o9lsxeo9lsxeo9ls_3735ea8291.webp")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ maxWidth: 760 }}>
          <Stack spacing={2.2}>
            <Chip
              label="INFLUENCER MARKETING"
              sx={{
                alignSelf: 'flex-start',
                fontWeight: 900,
                borderRadius: 999,
                bgcolor: 'rgba(229,154,39,0.08)',
                border: '1px solid',
                borderColor: 'rgba(229,154,39,0.22)',
                color: '#fff',
              }}
            />

            <Typography
              component="h1"
              sx={{
                fontWeight: 950,
                lineHeight: 1.05,
                fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.3rem' },
              }}
            >
              Influencer Campaigns
              <br />
              Built on Trust, Not Hype
            </Typography>

            <Typography
              sx={{
                color: 'rgba(255,255,255,0.85)',
                lineHeight: 1.85,
                fontSize: { xs: 15, md: 16 },
                maxWidth: 640,
              }}
            >
              We match brands with the right creators, craft clear campaign direction, and execute
              collaborations that feel authentic—driving awareness, credibility, and results.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
              <Button
                variant="contained"
                size="large"
                href="#contact"
                sx={{
                  px: 3.6,
                  py: 1.25,
                  borderRadius: 2,
                  fontWeight: 900,
                  textTransform: 'none',
                }}
              >
                Launch Influencer Campaign
              </Button>

              <Button
                variant="outlined"
                size="large"
                href="#influencer-process"
                sx={{
                  px: 3.6,
                  py: 1.25,
                  borderRadius: 2,
                  fontWeight: 900,
                  textTransform: 'none',
                  color: '#fff',
                  borderColor: 'rgba(255,255,255,0.6)',
                  '&:hover': {
                    borderColor: '#fff',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  },
                }}
              >
                See Our Approach
              </Button>
            </Stack>

            <Typography
              sx={{
                mt: 1,
                fontSize: 13,
                color: 'rgba(255,255,255,0.65)',
              }}
            >
              Creator vetting • Content guidelines • Usage rights • Transparent reporting
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
