'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import Image from 'next/image';

function SolutionRow({ text }: { text: string }) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        alignItems: 'flex-start',
      }}
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          mt: '7px',
          borderRadius: '50%',
          backgroundColor: 'success.main',
          flexShrink: 0,
        }}
      />
      <Typography sx={{ color: 'text.primary', lineHeight: 1.7, fontWeight: 500 }}>
        {text}
      </Typography>
    </Box>
  );
}

function ProblemRow({ text }: { text: string }) {
  return (
    <Box
      sx={{
        display: 'flex',
        gap: 1.5,
        alignItems: 'flex-start',
      }}
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          mt: '7px',
          borderRadius: '50%',
          backgroundColor: 'secondary.dark',
          flexShrink: 0,
        }}
      />
      <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{text}</Typography>
    </Box>
  );
}

export default function SeoProblemsSolvedSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.5} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 720 }}>
          {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
            CHALLENGES WE FIX
          </Typography> */}
          <Chip
            label="CHALLENGES WE FIX"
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
              fontWeight: 800,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Problems Our SEO Service Solves
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            Most businesses don’t fail at SEO because of effort — they fail because they solve the
            wrong problems. Here’s what we fix at the root level.
          </Typography>
        </Stack>

        {/* Comparison Grid */}
        <Grid container spacing={3} justifyContent="space-between">
          {/* Left – Problems */}
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <Box
              sx={{
                borderRadius: 4,
                p: { xs: 2.5, md: 3.5 },
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.paper',
                height: '100%',
              }}
            >
              <Typography sx={{ fontWeight: 800, mb: 2 }}>🚫 Common SEO Problems</Typography>

              <Stack spacing={2}>
                {[
                  'Website exists but doesn’t rank on Google',
                  'Traffic comes, but no real leads or enquiries',
                  'Local customers can’t find your business',
                  'Heavy dependence on paid ads to survive',
                  'Competitors consistently rank above you',
                  'Google updates break your visibility',
                ].map((problem) => (
                  <ProblemRow key={problem} text={problem} />
                ))}
              </Stack>
            </Box>
          </Grid>
          <Grid
            size={{ xs: 12, lg: 4 }}
            sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center' }}
          >
            <Box
              sx={{
                position: 'relative',
                height: 400,
                width: '100%', // ✅ responsive
                maxWidth: 700, // ✅ cap on large screens
                aspectRatio: '1 / 1', // ✅ responsive height
                overflow: 'hidden',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/SEO_right_or_wrong_97650949ba.webp"
                alt="SEO Problems Solved"
                // width={100}
                // height={100}
                fill
                sizes="100vw"
                style={{ objectFit: 'contain' }}
              />
            </Box>
          </Grid>
          {/* Right – Solutions */}
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <Box
              sx={{
                borderRadius: 4,
                p: { xs: 2.5, md: 3.5 },
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(180deg, rgba(229,154,39,0.06), rgba(229,154,39,0.02))',
                height: '100%',
              }}
            >
              <Typography sx={{ fontWeight: 800, mb: 2 }}>✅ How SEO Fixes Them</Typography>

              <Stack spacing={2}>
                {[
                  'Strategic keyword targeting that matches search intent',
                  'Conversion-focused pages, not just traffic',
                  'Strong local SEO & Google Business optimization',
                  'Reduced cost per lead over time',
                  'Authority-building content & backlinks',
                  'Algorithm-safe, long-term SEO practices',
                ].map((solution) => (
                  <SolutionRow key={solution} text={solution} />
                ))}
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

/* Small reusable rows */
