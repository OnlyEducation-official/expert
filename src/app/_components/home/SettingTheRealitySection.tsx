'use client';

import { Box, Container, Grid, Stack, Typography, Chip } from '@mui/material';
import Image from 'next/image';

export default function SettingTheRealitySplitSection() {
  return (
    <Box
      id="setting-the-reality"
      component="section"
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* LEFT: TEXT */}
          <Grid
            size={{
              md: 6,
              lg: 6,
            }}
          >
            <Stack spacing={2.5}>
              <Chip
                label="Setting the Reality"
                sx={{
                  alignSelf: 'flex-start',
                  fontWeight: 700,
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: 'rgba(229,154,39,0.25)',
                  bgcolor: 'rgba(229,154,39,0.08)',
                }}
              />

              <Typography
                component="h2"
                sx={{
                  fontWeight: 950,
                  fontSize: { xs: 26, sm: 32, md: 38 },
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  // color: '#161616',
                  color: '#161616',
                }}
              >
                Digital Marketing Is Everywhere.
                <br />
                <Typography
                  sx={{
                    fontWeight: 950,
                    color: '#C77A0E',
                    fontSize: { xs: 26, sm: 32, md: 38 },
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Good Digital Marketing Is Rare.
                </Typography>
              </Typography>

              <Stack spacing={1.6}>
                <Typography
                  sx={{
                    fontSize: { xs: 15.5, sm: 16.5 },
                    lineHeight: 1.9,
                    color: '#000000',
                  }}
                >
                  Most businesses today are “doing” digital marketing. Websites are live. Ads are
                  running. Reels are being posted. Yet, results often feel inconsistent.
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: 15.5, sm: 16.5 },
                    lineHeight: 1.9,
                    color: 'text.secondary',
                  }}
                >
                  That’s because marketing fails when it becomes a checklist instead of a system.
                </Typography>

                <Stack spacing={1}>
                  <Typography sx={{ fontSize: 15.5, color: 'text.secondary' }}>
                    • Random ads don’t generate quality leads.
                  </Typography>
                  <Typography sx={{ fontSize: 15.5, color: 'text.secondary' }}>
                    • Inconsistent content doesn’t build trust.
                  </Typography>
                  <Typography sx={{ fontSize: 15.5, color: 'text.secondary' }}>
                    • Disconnected execution slows growth.
                  </Typography>
                </Stack>

                <Typography
                  sx={{
                    fontSize: { xs: 15.5, sm: 16.5 },
                    lineHeight: 1.9,
                    fontWeight: 600,
                  }}
                >
                  Ad Expert exists to fix that gap.
                </Typography>
              </Stack>
            </Stack>
          </Grid>

          {/* RIGHT: IMAGE */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 6,
              lg: 6,
            }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: { xs: '1.37 / 1', sm: '1.36 / 1', md: '1 / 1' },
                maxWidth: { xs: '100%', sm: '80%', md: 'max(520px, min(80vw, 600px))', lg: 550 },
                marginInline: 'auto',
                width: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_11_1e19910f53.png"
                alt="How SEO services work to improve search rankings and traffic"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                priority={false}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
