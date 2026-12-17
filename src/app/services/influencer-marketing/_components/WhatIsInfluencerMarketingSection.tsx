'use client';

import Image from 'next/image';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function WhatIsInfluencerMarketingSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* LEFT CONTENT */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Stack spacing={2}>
              <Chip
                label="INFLUENCER MARKETING"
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
                What Is Influencer Marketing &amp; Why It Matters
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                Influencer marketing is not about paying creators to post once. It’s about
                partnering with voices that already have trust, relevance, and influence over a
                specific audience.
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                When done correctly, influencer marketing feels natural—helping brands enter
                conversations authentically instead of interrupting them with ads.
              </Typography>

              {/* Key points */}
              <Stack spacing={1.2} sx={{ pt: 1 }}>
                {[
                  'Builds trust faster than traditional advertising',
                  'Reaches niche audiences through familiar voices',
                  'Improves brand recall and credibility',
                  'Creates content that feels organic, not promotional',
                ].map((point) => (
                  <Stack key={point} direction="row" spacing={1.2} alignItems="flex-start">
                    <Box
                      component="article"
                      sx={{
                        mt: '6px',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        flexShrink: 0,
                      }}
                    />
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {point}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 6,
              lg: 6,
            }}
            sx={{
              alignItems: 'center',
              justifyContent: 'cenetr',
              display: 'flex',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '1.32 / 1',
                width: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_28_a83585ce75.webp"
                alt="Problems with poor website"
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
