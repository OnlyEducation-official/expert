'use client';

import Image from 'next/image';
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

export default function WhatIsWebsiteDevelopmentSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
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
                label="WEBSITE DEVELOPMENT"
                sx={{
                  alignSelf: 'flex-start',
                  fontWeight: 900,
                  borderRadius: 999,
                  bgcolor: 'rgba(229,154,39,0.08)',
                  border: '1px solid rgba(229,154,39,0.22)',
                  //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
                  transition:
                    'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

                  '&:hover': {
                    bgcolor: 'rgba(229,154,39,0.08)', // keep same bg
                    border: '2px solid #E59A27',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                    transform: 'translateY(-1px)', // optional polish
                  },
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
                What Is Website Development &amp; Why It Matters
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                <Typography
                  component="span"
                  sx={{
                    color: 'primary.main',
                    fontWeight: 800,
                    lineHeight: 1.85,
                    fontSize: 'clamp(1rem, 1rem + 0.5vw, 1.1rem)',
                    fontStyle: 'italic',
                  }}
                >
                  {' '}
                  Website development is not just about designing pages or writing code.{' '}
                </Typography>
                It’s about building a{' '}
                <Typography
                  component="strong"
                  sx={{ color: 'text.secondary', lineHeight: 1.85, fontWeight: 'bold' }}
                >
                  digital foundation{' '}
                </Typography>
                that supports{' '}
                <Typography
                  component="strong"
                  sx={{ color: 'text.secondary', lineHeight: 1.85, fontWeight: 'bold' }}
                >
                  your business goals
                </Typography>
                ,{' '}
                <Typography
                  component="strong"
                  sx={{ color: 'text.secondary', lineHeight: 1.85, fontWeight: 'bold' }}
                >
                  communicates trust
                </Typography>
                , and{' '}
                <Typography
                  component="strong"
                  sx={{ color: 'text.secondary', lineHeight: 1.85, fontWeight: 'bold' }}
                >
                  converts visitors into customers
                </Typography>
                .
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                A well-built website works silently in the background—loading fast, guiding users
                clearly, and making it easy for people to take action.
              </Typography>

              {/* Bullet-style highlights */}
              <Stack spacing={1.2} sx={{ pt: 1 }}>
                {[
                  'Creates a strong first impression and builds credibility',
                  'Improves conversion rates through better structure and UX',
                  'Supports SEO, performance, and long-term scalability',
                  'Works seamlessly across mobile, tablet, and desktop',
                ].map((point) => (
                  <Box
                    component="ul"
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'flex-start',
                      gap: 1.2,
                      listStyle: 'none',
                    }}
                    key={point}
                  >
                    <Box
                      component="li"
                      sx={{
                        mt: '6px',
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        flexShrink: 0,
                      }}
                    />
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                      {point}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: { xs: 260, sm: 340, md: 420 },
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/why_web_dev_matters_88468b58fb.webp"
                alt="Website development process illustration"
                fill
                style={{ objectFit: 'cover' }}
                priority
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
