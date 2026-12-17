'use client';

import { Box, Container, Grid, Stack, Typography, Button } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import VideoCameraFrontRoundedIcon from '@mui/icons-material/VideoCameraFrontRounded';
import { brand, stageSx } from '@/theme/brand';

export default function StudioHighlightSection() {
  return (
    <Box
      id="studio"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 11 },
        scrollMarginTop: 96,
        position: 'relative',
        overflow: 'hidden',
        ...stageSx,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2.5} sx={{ maxWidth: 720 }}>
              <Box
                aria-hidden
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: 2,
                  display: 'grid',
                  placeItems: 'center',
                  bgcolor: 'rgba(229,154,39,0.14)',
                  border: '1px solid rgba(229,154,39,0.4)',
                  color: brand.orange,
                }}
              >
                <VideoCameraFrontRoundedIcon />
              </Box>

              <Typography
                component="h2"
                sx={{
                  fontWeight: 950,
                  fontSize: { xs: 22, sm: 26, md: 30 },
                  lineHeight: 1.25,
                }}
              >
                We Also Have Our Own Production Studio —{' '}
                <Box component="span" sx={{ color: brand.orange }}>
                  Ad Expert Studio
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'rgba(255,255,255,0.78)',
                  fontSize: { xs: 15, sm: 16 },
                  lineHeight: 1.85,
                }}
              >
                Ad Expert Studio is a professional content creation space where we shoot podcasts,
                Instagram reels, YouTube videos, interviews, brand campaigns, and production
                content. Having an in-house studio allows us to execute faster, maintain quality
                control, and create performance-driven content that aligns perfectly with your
                marketing strategy.
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Stack
              spacing={1.5}
              sx={{
                position: 'relative',
                bgcolor: brand.inkRaised,
                border: '1px solid rgba(255,255,255,0.10)',
                borderRadius: 3,
                p: { xs: 3, sm: 4 },
                boxShadow: '0 30px 60px -30px rgba(0,0,0,0.8)',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: '0 0 auto 0',
                  height: 3,
                  background: `linear-gradient(90deg, ${brand.orange}, rgba(229,154,39,0))`,
                },
              }}
            >
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: 18,
                  color: '#fff',
                }}
              >
                Shoot. Create. Publish.
              </Typography>

              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: 15,
                  lineHeight: 1.8,
                }}
              >
                A dedicated studio for creators, brands, and businesses looking for high-quality
                video and visual production.
              </Typography>

              <Button
                variant="contained"
                href="https://rankkitstudio.com" // TODO: replace with the Ad Expert Studio URL
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{ mt: 1.5 }}
              >
                Visit the Studio Website
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
