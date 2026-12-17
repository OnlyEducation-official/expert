'use client';

import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Paper,
  Divider,
  Chip,
} from '@mui/material';

const seoProcessSteps = [
  {
    title: 'Audit & Baseline',
    summary: 'We diagnose what’s blocking rankings and conversions.',
    details: [
      'Technical crawl + indexability check',
      'Analytics & Search Console baseline',
      'Competitor & SERP landscape snapshot',
    ],
  },
  {
    title: 'Keyword & Intent Research',
    summary: 'We map keywords to real buyer intent (not just search volume).',
    details: [
      'High-intent keyword clusters',
      'Service + location targeting (if relevant)',
      'Content gaps & quick-win pages',
    ],
  },
  {
    title: 'On-Page Optimization',
    summary: 'We improve pages so Google understands them and users trust them.',
    details: [
      'Titles, meta, headings, internal links',
      'Content structure + topical relevance',
      'Conversion-focused page improvements',
    ],
  },
  {
    title: 'Technical SEO Fixes',
    summary: 'We make the site faster, cleaner, and easier for Google to crawl.',
    details: [
      'Speed + Core Web Vitals improvements',
      'Sitemap/robots/canonicals & duplicates',
      'Schema + crawl budget hygiene',
    ],
  },
  {
    title: 'Content & Authority Building',
    summary: 'We publish assets that attract traffic and strengthen trust signals.',
    details: [
      'SEO content plan & publishing cadence',
      'Topical authority pages & supporting blogs',
      'Ethical links & brand mentions (where needed)',
    ],
  },
  {
    title: 'Tracking, Reporting & Iteration',
    summary: 'We measure results and continuously optimize based on data.',
    details: [
      'Rankings + traffic + lead tracking',
      'Monthly insights + priority actions',
      'Continuous improvements & testing',
    ],
  },
];

export default function SeoProcessStepperSection() {
  return (
    <Box
      component="section"
      id="seo-process"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
          {/* Left: Heading + mini context */}
          <Grid size={12}>
            <Stack spacing={1.6} sx={{ position: { md: 'sticky' }, top: { md: 96 } }}>
              {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
                HOW WE WORK
              </Typography> */}
              <Chip
                label="HOW WE WORK"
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
                Our SEO Process
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                A structured workflow designed to improve{' '}
                <Typography component="span" sx={{ color: 'primary.main' }}>
                  rankings
                </Typography>
                ,{' '}
                <Typography component="span" sx={{ color: 'primary.main' }}>
                  traffic quality
                </Typography>
                , and{' '}
                <Typography component="span" sx={{ color: 'primary.main' }}>
                  lead conversion
                </Typography>{' '}
                — with clear milestones at every stage.
              </Typography>
            </Stack>
          </Grid>

          {/* Right: Stepper */}
          <Grid size={12} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 4,
                p: { xs: 2, md: 3 },
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: 'background.paper',
              }}
            >
              <Stepper orientation="vertical" sx={{ '& .MuiStepLabel-label': { fontWeight: 800 } }}>
                {seoProcessSteps.map((step) => (
                  <Step key={step.title} active>
                    <StepLabel>
                      <Typography
                        sx={{
                          fontWeight: 900,
                          fontSize: { xs: 16, md: 18 },
                          lineHeight: 1.2,
                          color: 'primary.main',
                        }}
                      >
                        {step.title}
                      </Typography>
                    </StepLabel>

                    <StepContent>
                      <Typography sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 1.5 }}>
                        {step.summary}
                      </Typography>

                      <Stack spacing={1}>
                        {step.details.map((d) => (
                          <Box
                            component="ul"
                            key={d}
                            sx={{
                              // display: 'flex',
                              // gap: 1.2,
                              // alignItems: 'flex-start',
                              pl: 2,
                              m: 0,
                              listStyleType: 'disc',
                            }}
                          >
                            {/* <Box
                              sx={{
                                width: 10,
                                height: 10,
                                mt: '6px',
                                borderRadius: 2,
                                border: '1px solid',
                                borderColor: 'divider',
                                backgroundColor: 'background.default',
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
                                  fontSize: '1.2em',
                                },
                              }}
                            >
                              {d}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>

                      <Divider sx={{ my: 2, opacity: 0.6 }} />
                    </StepContent>
                  </Step>
                ))}
              </Stepper>

              <Box sx={{ pt: 1 }}>
                <Typography sx={{ color: 'text.secondary', fontSize: 13 }}>
                  Note: Timelines vary by competition, website health, and content velocity — we
                  share realistic milestones after the initial audit.
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
