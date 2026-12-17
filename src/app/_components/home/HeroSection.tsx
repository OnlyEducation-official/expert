'use client';

import { Box, Container, Stack, Typography, Button, Grid } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import heroArt from '@/assets/hero/heroImg-adexpert.webp';
import Image from 'next/image';
import Link from 'next/link';
import { brand } from '@/theme/brand';

/*
 * The hero is a dark stage lit by the logo's projector beam: a cone of orange
 * light opens from a "lens" point and projects the illustration. On load the
 * projector warms up once (a short flicker), then holds steady.
 */
const projectorOn = keyframes`
  0%   { opacity: 0; transform: scaleX(0.55); }
  18%  { opacity: 0.55; }
  24%  { opacity: 0.2; }
  34%  { opacity: 0.85; }
  100% { opacity: 1; transform: scaleX(1); }
`;

const artReveal = keyframes`
  0%   { opacity: 0; transform: scale(0.96); filter: blur(6px) brightness(0.6); }
  100% { opacity: 1; transform: scale(1); filter: blur(0) brightness(1); }
`;

const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
        pt: { xs: 6, md: 14 },
        pb: { xs: 7, md: 10 },
        color: '#fff',
        bgcolor: brand.stage,
        backgroundImage:
          'radial-gradient(ellipse 80% 60% at 75% 50%, rgba(229,154,39,0.10) 0%, rgba(22,22,22,0) 70%)',
      }}
    >
      {/* Projector beam: narrow at the lens, opening toward the right edge */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          zIndex: -1,
          top: { xs: '2%', md: '-10%' },
          bottom: { xs: '50%', md: '-10%' },
          left: { xs: '-10%', md: '47%' },
          right: 0,
          transformOrigin: 'left center',
          clipPath: 'polygon(0 46%, 100% 0, 100% 100%, 0 54%)',
          background:
            'linear-gradient(90deg, rgba(229,154,39,0.55) 0%, rgba(229,154,39,0.22) 38%, rgba(229,154,39,0.06) 75%, rgba(229,154,39,0) 100%)',
          animation: `${projectorOn} 1.6s ${ease} both`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />
      {/* Lens glint at the beam's origin */}
      <Box
        aria-hidden
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          zIndex: -1,
          left: '47%',
          top: '50%',
          width: 14,
          height: 14,
          borderRadius: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: brand.orange,
          boxShadow: '0 0 24px 8px rgba(229,154,39,0.45)',
          animation: `${projectorOn} 1.6s ${ease} both`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      />

      <Container maxWidth="xl">
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems="center"
          flexDirection={{ xs: 'column-reverse', md: 'row' }}
        >
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3.5} sx={{ maxWidth: { xs: '100%', md: 640 } }}>
              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: 32, sm: 35, lg: 40 },
                  lineHeight: 1.1,
                  fontWeight: 800,
                }}
              >
                Digital Marketing Agency for SEO, Website Development &{' '}
                <Box component="span" sx={{ color: brand.orange }}>
                  Influencer Growth
                </Box>
              </Typography>

              <Typography
                component="p"
                sx={{
                  fontSize: { xs: 16, lg: 18 },
                  color: 'rgba(255,255,255,0.78)',
                  lineHeight: 1.7,
                  maxWidth: 560,
                  '& strong': { color: '#fff', fontWeight: 600 },
                }}
              >
                We help brands generate leads and sales using <strong>performance marketing</strong>
                , <strong>SEO services</strong>, <strong>high-converting websites</strong>, and{' '}
                <strong>influencer marketing</strong>—built for measurable ROI, not vanity metrics.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ flexWrap: 'wrap', gap: 1.5 }}>
                <Button
                  size="large"
                  variant="contained"
                  LinkComponent={Link}
                  href="/contact-us"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ fontSize: { xs: 15, md: 16 } }}
                >
                  Book a Free Strategy Call
                </Button>
                <Button
                  size="large"
                  variant="outlined"
                  component={Link}
                  href="/services/digital-marketing?to=growth-driven-marketing-services"
                  sx={{
                    px: 3.5,
                    py: 1.5,
                    color: '#fff',
                    width: 'fit-content',
                    borderColor: 'rgba(255,255,255,0.35)',
                    fontSize: { xs: 15, md: 16 },
                    '&:hover': {
                      borderColor: brand.orange,
                      color: brand.orange,
                      bgcolor: 'transparent',
                    },
                  }}
                >
                  Explore Services
                </Button>
              </Stack>

              <Typography
                component="p"
                sx={{ fontSize: 14, color: 'rgba(255,255,255,0.65)', letterSpacing: '0.01em' }}
              >
                Trusted by startups, local businesses, and growing brands across India.
              </Typography>
            </Stack>
          </Grid>
          <Grid
            size={{ xs: 12, md: 6 }}
            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '898 / 953',
                maxWidth: { xs: 340, sm: 440, md: 560 },
                marginInline: 'auto',
                width: '100%',
                animation: `${artReveal} 1.4s ${ease} 0.35s both`,
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
              }}
            >
              <Image
                src={heroArt}
                alt="Illustration of a marketing growth engine: campaigns, SEO, analytics and audience growth"
                fill
                priority
                sizes="(max-width: 900px) 90vw, 560px"
                style={{ objectFit: 'contain' }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
