'use client';

import Image from 'next/image';
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

export default function WhatIsSeoWhyItMattersSection() {
  return (
    <Box
      component="section"
      id="what-is-seo"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'white',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* LEFT CONTENT */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 6,
              lg: 6,
            }}
          >
            <Stack spacing={2.2}>
              {/* <Typography
                variant="overline"
                sx={{
                  letterSpacing: 1.2,
                  color: 'primary.main',
                  fontWeight: 700,
                  paddingInline: 1.5,
                  paddingBlock: 1.3,
                  display: 'inline-block',
                  fontSize: { xs: '0.7rem', md: '0.9rem' },
                  lineHeight: 1.5,
                  border: '2.5px solid',
                  borderRadius: 5,
                  borderColor: '#000',
                  width: 'fit-content',
                }}
              >
                SEO BASICS
              </Typography> */}
              <Chip
                label="SEO BASICS"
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
                  fontWeight: 900,
                  fontSize: { xs: '1.9rem', md: '2.4rem' },
                  lineHeight: 1.15,
                  color: 'primary.main',
                }}
              >
                What Is SEO &amp; Why It Matters
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                <strong>
                  <Typography
                    component="strong"
                    sx={{ color: 'primary.main', fontWeight: 500, lineHeight: 1.85 }}
                  >
                    Search Engine Optimization{' '}
                  </Typography>
                  <Typography component="span" sx={{ color: 'secondary.dark', lineHeight: 1.85 }}>
                    (SEO)
                  </Typography>
                </strong>{' '}
                is how your website becomes visible when people actively search for your services on
                Google. Instead of chasing customers, SEO helps you show up exactly when intent
                already exists.
              </Typography>

              {/* Bullet points */}
              <Stack spacing={1.2} sx={{ mt: 0.5 }}>
                {[
                  {
                    text: 'Brings high-intent organic traffic (not random visitors)',
                    highlight: ['high-intent', 'organic traffic'],
                  },
                  {
                    text: 'Builds long-term visibility and trust on Google',
                    highlight: ['long-term', 'trust', 'Google'],
                  },
                  {
                    text: 'Reduces dependency on paid ads over time',
                    highlight: ['Reduces dependency'],
                  },
                  {
                    text: 'Delivers compounding growth month after month',
                    highlight: ['Delivers compounding growth'],
                  },
                ].map((item) => (
                  <Box component="ul" key={item.text} sx={{ pl: 3, listStylePosition: 'outside' }}>
                    {/* <Box
                      sx={{
                        width: 9,
                        height: 9,
                        mt: '7px',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        flexShrink: 0,
                        ml: 2,
                      }}
                    /> */}

                    <Typography
                      component="li"
                      sx={{
                        color: 'text.primary',
                        position: 'relative',
                        lineHeight: 1.7,
                        // display: 'inline-flex', // key fix
                        // alignItems: 'center', // vertically centers text with marker
                        display: 'flex',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: { xs: 1, sm: 3 },
                        '&::before': {
                          content: '"•"',
                          position: 'absolute',
                          left: -30,
                          transform: 'translateX(-50%), translateY(-50%)',
                          mb: 1,
                          fontSize: '2.1rem',
                          color: 'primary.main',
                          lineHeight: { xs: 0.8, sm: 1.5 },
                        },
                      }}
                    >
                      {item.text
                        .split(new RegExp(`(${item.highlight.join('|')})`, 'gi'))
                        .map((part) =>
                          item.highlight.some(
                            (word) => word.toLowerCase() === part.toLowerCase(),
                          ) ? (
                            <Box
                              key={part}
                              component="strong"
                              sx={{
                                fontWeight: 700,
                                color: 'primary.main',
                                width: 'fit-content',
                              }}
                            >
                              {part}
                            </Box>
                          ) : (
                            part
                          ),
                        )}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, pt: 1 }}>
                In short, SEO isn’t about tricks or rankings alone — it’s about consistent
                visibility, credibility, and sustainable business growth.
              </Typography>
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
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/seo_important_creative_f62cee95ab.webp"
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
