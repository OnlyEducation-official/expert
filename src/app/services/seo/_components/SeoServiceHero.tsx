'use client';

import Image from 'next/image';
import { Box, Container, Stack, Typography, Button } from '@mui/material';

export default function SeoHeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: '72vh', md: '78vh' },
        display: 'flex',
        alignItems: 'center',
        marginTop: 11,
      }}
    >
      {/* Background Image */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_pygx8cpygx8cpygx_58df1b0d19.webp"
          alt="SEO services hero background"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        {/* Dark overlay for readability */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.20) 100%)',
          }}
        />
      </Box>

      {/* Content */}
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 1,
          py: { xs: 8, md: 10 },
        }}
      >
        <Box sx={{ maxWidth: { xs: '100%', md: 720 } }}>
          <Stack spacing={2.5}>
            {/* Small label */}
            <Typography
              variant="overline"
              sx={{
                color: 'rgba(255,255,255,0.85)',
                letterSpacing: 1.2,
              }}
            >
              SEO SERVICES
            </Typography>

            {/* H1 */}
            <Typography
              component="h1"
              sx={{
                color: '#fff',
                fontWeight: 800,
                lineHeight: 1.08,
                fontSize: { xs: '2.1rem', sm: '2.6rem', md: '3.2rem' },
              }}
            >
              SEO Services That Drive Sustainable Organic Growth
            </Typography>

            {/* Subheading */}
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.88)',
                fontSize: { xs: '1rem', sm: '1.05rem', md: '1.15rem' },
                lineHeight: 1.7,
                maxWidth: 640,
              }}
            >
              We help businesses rank higher on Google, attract high-intent organic traffic, and
              convert visibility into consistent revenue — without relying on paid ads.
            </Typography>

            {/* Proof chips / bullets */}
            {/* <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1, sm: 2 }}
              sx={{ pt: 0.5 }}
            >
              {['Data-driven strategies', 'Ethical SEO practices', 'Transparent reporting'].map(
                (text) => (
                  <Box
                    key={text}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 1.5,
                      py: 0.9,
                      borderRadius: 999,
                      backgroundColor: 'rgba(255,255,255,0.10)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      width: { xs: 'fit-content', sm: 'auto' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255,255,255,0.9)',
                      }}
                    />
                    <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: 14 }}>
                      {text}
                    </Typography>
                  </Box>
                ),
              )}
            </Stack> */}

            {/* CTAs */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1.5 }}>
              <Button
                variant="contained"
                size="large"
                href="#free-seo-audit"
                sx={{
                  px: 3,
                  py: 1.4,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 700,
                }}
              >
                Get a Free SEO Audit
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
                  fontWeight: 700,
                  borderColor: 'rgba(255,255,255,0.7)',
                  color: '#fff',
                  width: 'fit-content',
                  '&:hover': {
                    borderColor: '#fff',
                    backgroundColor: 'rgba(255,255,255,0.08)',
                  },
                }}
              >
                Talk to an SEO Expert
              </Button>
            </Stack>

            {/* Mini trust bar */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1, sm: 2 }}
              sx={{ pt: 2 }}
            >
              {[
                '5+ Years of SEO Experience',
                'Multi-Industry Campaigns',
                'Measurable, Long-Term Results',
              ].map((item) => (
                <Typography key={item} sx={{ color: 'rgba(255,255,255,0.80)', fontSize: 14 }}>
                  ✓ {item}
                </Typography>
              ))}
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
