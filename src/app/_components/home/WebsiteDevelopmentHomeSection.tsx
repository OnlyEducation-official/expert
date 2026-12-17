'use client';

import { Box, Container, Grid, Stack, Typography, Button, Chip } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import Image from 'next/image';
import Link from 'next/link';

function MiniPoint({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <Stack direction="row" spacing={1.25} alignItems="flex-start" sx={{ width: 'fit-content' }}>
      <Box
        aria-hidden
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'rgba(229,154,39,0.10)',
          border: '1px solid rgba(229,154,39,0.18)',
          color: 'primary.main',
          flex: '0 0 auto',
          mt: 0.2,
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontWeight: 950, fontSize: 15.5, lineHeight: 1.25 }}>{title}</Typography>
        <Typography
          sx={{
            mt: 0.35,
            color: 'text.secondary',
            fontSize: 14.5,
            lineHeight: 1.8,
            maxWidth: 520,
          }}
        >
          {desc}
        </Typography>
      </Box>
    </Stack>
  );
}

export default function WebsiteDevelopmentHomeSection() {
  return (
    <Box
      id="website-development"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        backgroundColor: 'white',

        // background: `radial-gradient(900px 420px at 12% 18%, rgba(229,154,39,0.08), transparent 55%),
        //      linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.00))`,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* LEFT: COPY */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
          >
            <Stack spacing={2} sx={{ maxWidth: { xs: '100%', lg: 760 } }}>
              <Chip
                label="Website Development"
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
                  letterSpacing: '-0.02em',
                  lineHeight: 1.12,
                }}
              >
                Website Development That Converts Visitors Into Leads
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.9,
                  maxWidth: { md: '95%', lg: 720 },
                }}
              >
                A website is not just a portfolio. It’s your digital sales asset. We build fast,
                mobile-first websites that are SEO-ready, easy to navigate, and optimized to
                convert— so your marketing actually performs.
              </Typography>

              <Stack
                spacing={1.4}
                direction={{ xs: 'column', sm: 'row', md: 'row', lg: 'column' }}
                sx={{ pt: 0.5, gap: { xs: 0, sm: 1.5, md: 0 } }}
              >
                <MiniPoint
                  icon={<SpeedRoundedIcon />}
                  title="Speed & Performance"
                  desc="Optimized for Core Web Vitals so pages load fast, reduce bounce, and improve ad + SEO performance."
                />
                <MiniPoint
                  icon={<SearchRoundedIcon />}
                  title="SEO-Ready Structure"
                  desc="Clean headings, technical setup, and page structure that helps search engines understand and rank your site."
                />
                <MiniPoint
                  icon={<VerifiedRoundedIcon />}
                  title="Conversion-Focused UX"
                  desc="Clear messaging, smart layouts, and strong CTAs so more visitors take action—calls, forms, bookings."
                />
              </Stack>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4} sx={{ pt: 1 }}>
                <Button
                  size="small"
                  variant="contained"
                  // href="#contact"
                  component={Link}
                  href="/services/web-development?to=industries-businesses-we-build-websites-for"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 900,
                    borderRadius: 2,
                    py: 1.15,
                    px: 3,
                    width: { xs: '100%', sm: 'auto' },
                    fontSize: {
                      xs: 14,
                      md: 'calc(1.2rem - clamp(0.2rem, 1.6268rem + -1.8234vw, 1rem))',
                    },
                  }}
                >
                  Industries We Serve
                </Button>

                <Button
                  size="large"
                  variant="outlined"
                  component={Link}
                  href="/services/web-development?to=types-of-websites-we-build" // change route if needed
                  sx={{
                    textTransform: 'none',
                    fontWeight: 900,
                    borderRadius: 2,
                    py: 1.15,
                    px: 3,
                    fontSize: {
                      xs: 14,
                      md: 'calc(1.2rem - clamp(0.2rem, 1.6268rem + -1.8234vw, 1rem))',
                    },
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  Explore Web Services
                </Button>
              </Stack>
            </Stack>
          </Grid>

          {/* RIGHT: VISUAL */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
            sx={{
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '1.37 / 1',
                width: '100%',
                maxWidth: { xs: '100%', sm: '80%', md: 'max(520px, min(80vw, 600px))', lg: '100%' },
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Our_Proven_Software_Development_Process_c88f450bb9.webp"
                alt="How SEO services work to improve search rankings and traffic"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'fill' }}
                priority={false}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
