'use client';

import { Box, Container, Grid, Stack, Typography, Button, Chip } from '@mui/material';

export default function SeoStrongCtaSection() {
  return (
    <Box
      component="section"
      id="free-seo-audit"
      sx={{
        py: { xs: 7, md: 10 },
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'grey.50',
      }}
    >
      {/* Decorative glows */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          width: 520,
          height: 520,
          borderRadius: '50%',
          top: -280,
          left: -260,
          filter: 'blur(2px)',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          width: 520,
          height: 520,
          borderRadius: '50%',
          bottom: -300,
          right: -260,
          background: 'radial-gradient(circle, rgba(76,175,80,0.18) 0%, rgba(76,175,80,0.00) 60%)',
          filter: 'blur(2px)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Box
          sx={{
            borderRadius: 5,
            border: '1px solid',
            borderColor: 'divider',
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
            overflow: 'hidden',
          }}
        >
          <Grid container>
            {/* Left: CTA content */}
            <Grid>
              <Box sx={{ p: { xs: 3, md: 5 } }}>
                <Stack spacing={2}>
                  {/* <Typography
                    variant="overline"
                    sx={{ letterSpacing: 1.2, color: 'text.secondary' }}
                  >
                    READY TO GROW?
                  </Typography> */}
                  <Chip
                    label="READY TO GROW?"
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
                      fontWeight: 950,
                      lineHeight: 1.1,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                      color: 'primary.main',
                    }}
                  >
                    Get a Free SEO Audit &amp; Growth Plan
                  </Typography>

                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.85, maxWidth: 520 }}>
                    Share your website and goals — we’ll review your current visibility, identify
                    quick wins, and outline a clear SEO plan to improve rankings and lead flow.
                  </Typography>

                  <Stack spacing={1}>
                    {[
                      'Website + technical health check',
                      'Keyword & competitor snapshot',
                      'Top priority fixes + next steps',
                    ].map((t) => (
                      <Box
                        component="ul"
                        key={t}
                        sx={{
                          display: 'flex',
                          // gap: 1.2,
                          alignItems: 'flex-start',
                          listStyleType: 'disc',
                        }}
                      >
                        {/* <Box
                          sx={{
                            width: 10,
                            height: 10,
                            mt: '7px',
                            borderRadius: 2,
                            backgroundColor: 'text.primary',
                            opacity: 0.75,
                            flexShrink: 0,
                          }}
                        /> */}
                        <Typography
                          component="li"
                          sx={{
                            color: 'text.primary',
                            lineHeight: 1.7,
                            '&::marker': {
                              color: 'primary.main',
                              fontSize: '1.5em',
                            },
                          }}
                        >
                          {t}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.2} sx={{ pt: 1 }}>
                    <Button
                      variant="contained"
                      size="large"
                      href="#audit-form"
                      sx={{
                        borderRadius: 2,
                        py: 1.2,
                        px: 3,
                        textTransform: 'none',
                        fontWeight: 800,
                      }}
                    >
                      Request Free Audit
                    </Button>

                    <Button
                      variant="outlined"
                      size="large"
                      href="#contact"
                      sx={{
                        borderRadius: 2,
                        py: 1.2,
                        px: 3,
                        textTransform: 'none',
                        fontWeight: 800,
                      }}
                    >
                      Talk to an Expert
                    </Button>
                  </Stack>

                  <Typography sx={{ color: 'text.secondary', fontSize: 13, pt: 0.5 }}>
                    No spam. No pressure. Just a clear, honest SEO direction.
                  </Typography>
                </Stack>
              </Box>
            </Grid>

            {/* Right: Compact form */}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
