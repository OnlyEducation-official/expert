'use client';

import { Box, Container, Grid, Stack, Typography, Chip } from '@mui/material';
import { useState } from 'react';

type FocusKey = 'performance' | 'scalability' | 'seo' | 'maintenance';

const DIFFERENCE_MAP: Record<
  FocusKey,
  {
    label: string;
    typical: string[];
    ours: string[];
  }
> = {
  performance: {
    label: 'Performance',
    typical: [
      'Heavy pages and large assets',
      'Slow load times on mobile',
      'Performance ignored after launch',
    ],
    ours: [
      'Fast-loading, optimized pages',
      'Mobile-first performance focus',
      'Speed considered at every stage',
    ],
  },
  scalability: {
    label: 'Scalability',
    typical: [
      'Hard to add new pages or features',
      'Tightly coupled layouts and code',
      'Breaks when business grows',
    ],
    ours: [
      'Flexible, modular structure',
      'Built to grow with your business',
      'Future-ready architecture',
    ],
  },
  seo: {
    label: 'SEO Foundation',
    typical: [
      'SEO added later as an afterthought',
      'Poor structure for search engines',
      'Slow pages hurting rankings',
    ],
    ours: [
      'SEO-ready structure from day one',
      'Clean markup and logical hierarchy',
      'Performance-backed SEO foundation',
    ],
  },
  maintenance: {
    label: 'Maintainability',
    typical: [
      'Difficult to update content',
      'Dependency on developers for small changes',
      'High long-term maintenance cost',
    ],
    ours: ['Easy content updates', 'Clean, readable codebase', 'Lower long-term ownership cost'],
  },
};

export default function WhatMakesOurWebsitesDifferentSection() {
  const [active, setActive] = useState<FocusKey>('performance');
  const data = DIFFERENCE_MAP[active];

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="DIFFERENT BY DESIGN"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid',
              borderColor: 'rgba(229,154,39,0.22)',
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1.15,
              fontSize: { xs: '1.8rem', md: '2.3rem' },
              color: 'primary.main',
            }}
          >
            What Makes Our Websites Different
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We don’t just build websites that look good. We build websites that perform, scale, and
            support your business long-term.
          </Typography>
        </Stack>

        {/* Selector */}
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 4 }}>
          {(Object.keys(DIFFERENCE_MAP) as FocusKey[]).map((key) => {
            const isActive = key === active;
            return (
              <Box
                key={key}
                onClick={() => setActive(key)}
                sx={{
                  cursor: 'pointer',
                  px: 1.6,
                  py: 0.8,
                  borderRadius: 999,
                  border: '1px solid',
                  borderColor: isActive ? 'primary.main' : 'divider',
                  backgroundColor: isActive ? 'primary.main' : 'background.paper',
                  color: isActive ? '#fff' : 'text.primary',
                  fontWeight: 900,
                  fontSize: 14,
                  transition: 'all 160ms ease',
                  userSelect: 'none',
                }}
              >
                {DIFFERENCE_MAP[key].label}
              </Box>
            );
          })}
        </Stack>

        {/* Comparison */}
        <Grid container spacing={3}>
          {/* Typical */}
          <Grid>
            <Box
              sx={{
                height: '100%',
                borderRadius: 3.5,
                p: 3,
                border: '2.5px solid',
                borderColor: 'primary.main',
                backgroundColor: 'background.default',
                transition: 'all 220ms ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
                },
              }}
            >
              <Typography
                variant="h3"
                sx={{ fontWeight: 900, fontSize: '1.45rem', color: 'primary.main' }}
              >
                Typical Websites
              </Typography>

              <Stack spacing={1.2} paddingTop={1.5}>
                {data.typical.map((item) => (
                  <Typography
                    key={item}
                    variant="subtitle2"
                    sx={{ color: 'text.primary', lineHeight: 1.7 }}
                  >
                    — {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Grid>

          {/* Ours */}
          <Grid>
            <Box
              sx={{
                height: '100%',
                borderRadius: 3.5,
                p: 3,
                border: '2.5px solid',
                borderColor: 'primary.main',
                backgroundColor: 'background.default',
                transition: 'all 220ms ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
                },
              }}
            >
              <Typography
                variant="h3"
                sx={{ fontWeight: 900, fontSize: '1.45rem', color: 'primary.main' }}
              >
                Our Websites
              </Typography>

              <Stack spacing={1.2} paddingTop={1.5}>
                {data.ours.map((item) => (
                  <Typography
                    key={item}
                    variant="subtitle2"
                    sx={{ color: 'text.primary', lineHeight: 1.7 }}
                  >
                    — {item}
                  </Typography>
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            The difference isn’t just in design or code — it’s in how the website supports your
            business today and adapts as you grow.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
