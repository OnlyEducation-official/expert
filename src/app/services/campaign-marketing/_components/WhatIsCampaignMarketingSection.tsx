'use client';

import Image from 'next/image';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function WhatIsCampaignMarketingSection() {
  return (
    <Box
      component="section"
      id="what-is-campaign-marketing"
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
              sm: 12,
              md: 6,
              lg: 6,
            }}
          >
            <Stack spacing={2.2} sx={{ maxWidth: 620 }}>
              <Chip
                label="CAMPAIGN BASICS"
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
                What Is Campaign Marketing &amp; Why It Matters
              </Typography>

              <Typography
                component="p"
                variant="body1"
                sx={{ color: 'text.secondary', lineHeight: 1.85 }}
              >
                <Typography component="strong" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  Campaign marketing
                </Typography>{' '}
                is a goal-driven marketing approach where every ad, message, and channel is designed
                to achieve a specific outcome—like lead generation, sales, brand awareness, or a
                product launch—within a defined timeline and budget.
              </Typography>

              {/* Bullet points */}
              <Stack spacing={1.2} sx={{ mt: 0.5 }}>
                {[
                  {
                    text: 'Built around a clear objective like leads, sales, launches, or awareness',
                    highlight: ['clear objective', 'leads', 'sales', 'launches', 'awareness'],
                  },
                  {
                    text: 'Targets the right audience using intent and behavior signals',
                    highlight: ['right audience', 'intent', 'behavior signals'],
                  },
                  {
                    text: 'Uses creatives and messaging designed for conversions, not vanity metrics',
                    highlight: ['conversions', 'not vanity'],
                  },
                  {
                    text: 'Tracks performance so decisions are made with data, not assumptions',
                    highlight: ['Tracks performance', 'data', 'not assumptions'],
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
                        // display: 'flex',
                        // alignItems: 'center',
                        // flexWrap: 'wrap',
                        // gap: { xs: 1, sm: 3 },
                        '&::before': {
                          content: '"•"',
                          position: 'absolute',
                          left: -30,
                          top: -13.8,
                          transform: 'translateX(-50%), translateY(0)',
                          mb: 1,
                          fontSize: '2.1rem',
                          color: 'primary.main',
                          lineHeight: { xs: 0.8, sm: 1.5 },
                        },
                        listStyle: 'none',

                        // '&::marker': {
                        //   display: 'none',
                        //    position: 'absolute',
                        //   left: -30,
                        //   transform: 'translateX(-50%), translateY(-50%)',
                        //   mb: 1,
                        //   fontSize: '2.1rem',
                        //   color: 'primary.main',
                        //   lineHeight: { xs: 0.8, sm: 1.5 },
                        // },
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

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85, pt: 1 }}>
                It matters because most businesses don’t lose money due to low budgets — they lose
                it due to poor targeting, weak messaging, and no optimization. Campaign marketing
                fixes this by giving your growth a measurable structure.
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
          >
            <Box
              className="image-wrapper"
              sx={{
                position: 'relative',
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                minHeight: { xs: 400, sm: 420, md: 420 },
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/importance_of_campaign_marketing_70aad54e5f.webp" // 🔁 replace with your image
                alt="Campaign marketing funnel and performance analytics"
                fill
                className="hero-image"
                sizes="(max-width: 900px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
              {/* Subtle overlay for premium feel */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.10) 100%)',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
