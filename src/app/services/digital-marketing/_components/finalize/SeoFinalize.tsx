'use client';

import { Box, Stack, Typography, Button, Chip } from '@mui/material';
import { Link } from 'react-scroll';

export default function SeoFinalize() {
  return (
    <Box sx={{ maxWidth: { xs: '100%', md: 720 } }}>
      <Stack spacing={2.5}>
        {/* Small label */}
        <Chip
          label="Seo Service"
          sx={{
            alignSelf: 'flex-start',
            fontWeight: 600,
            borderRadius: 999,
            bgcolor: 'rgba(255, 255, 255, 0.10)',
            border: '1px solid',
            borderColor: 'rgba(214,204,190, 0.32)',
            color: '#fff',
          }}
        />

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
          We help businesses rank higher on Google, attract high-intent organic traffic, and convert
          visibility into consistent revenue — without relying on paid ads.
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
            component={Link}
            to="free-seo-audit"
            smooth
            offset={-20}
            sx={{
              px: 3,
              py: 1.4,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 700,
            }}
          >
            Explore Our SEO Services
          </Button>

          <Button
            variant="outlined"
            size="large"
            href="tel:+919090434376"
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
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} sx={{ pt: 2 }}>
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
  );
}
