'use client';

import { Box, Container, Stack, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function WebsiteDevelopmentCtaSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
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
          sx={{ maxWidth: 900, mx: 'auto' }}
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
            Build a Website That Grows With Your Business
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              lineHeight: 1.85,
              fontSize: { xs: 15, md: 16 },
            }}
          >
            A website should do more than look good. It should support your goals, scale as you
            grow, and work reliably every day.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              // href="#contact"
              component={Link}
              href="/contact-us"
              sx={{
                px: 3.6,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Start My Website Project
            </Button>

            <Button
              variant="outlined"
              size="large"
              // href="#website-process"
              component={Link}
              href="/services/web-development?to=types-of-websites-we-build"
              sx={{
                px: 3.6,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              See How We Build
            </Button>
          </Stack>

          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
            Performance-first • SEO-ready • Scalable architecture
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
