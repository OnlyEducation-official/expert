'use client';

import { Box, Container, Grid, Stack, Typography, Chip } from '@mui/material';

const differentiators = [
  {
    title: 'Strategy Before Execution',
    description:
      'We don’t start with random tasks. We start with a roadmap based on your goals, competition, and search intent.',
    metric: 'Clear SEO roadmap',
  },
  {
    title: 'Ethical, Algorithm-Safe SEO',
    description:
      'No shortcuts, no risky tactics. We follow sustainable practices that survive updates and build trust long-term.',
    metric: 'No black-hat tactics',
  },
  {
    title: 'Conversion-Focused Approach',
    description:
      'Rankings are useless without enquiries. We optimize pages for leads—copy, UX, internal flow, and intent.',
    metric: 'Leads > vanity traffic',
  },
  {
    title: 'Transparent Reporting',
    description:
      'You’ll know what we did, why we did it, and what changed—rankings, traffic, and lead impact.',
    metric: 'Actionable reports',
  },
  {
    title: 'Technical + Content Expertise',
    description:
      'SEO is both engineering and storytelling. We cover technical health, content depth, and authority building together.',
    metric: 'Full-stack SEO',
  },
  {
    title: 'Continuous Optimization',
    description:
      'SEO isn’t a one-time setup. We iterate monthly using data, rankings movement, and user behavior signals.',
    metric: 'Monthly improvements',
  },
];

function WhyCard({
  title,
  description,
  metric,
}: {
  title: string;
  description: string;
  metric: string;
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      {/* Small metric pill */}
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          borderRadius: 999,
          px: 1.5,
          py: 0.8,
          mt: 1,
          border: '1px solid',
          borderColor: '#000',
          backgroundColor: 'background.default',
          mb: 1.4,
        }}
      >
        <Typography sx={{ fontSize: 12, fontWeight: 800, color: 'primary.main' }}>
          {metric}
        </Typography>
      </Box>

      <Typography sx={{ fontWeight: 900, fontSize: '1.1rem', mb: 1, color: 'primary.main' }}>
        {title}
      </Typography>

      <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: 15 }}>
        {description}
      </Typography>
    </Box>
  );
}

export default function WhyChooseUsSeoSection() {
  return (
    <Box
      component="section"
      id="why-choose-us-seo"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="flex-start">
          <Grid>
            <Stack spacing={1.6} sx={{ position: { md: 'sticky' }, top: { md: 96 } }}>
              {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
                WHY US
              </Typography> */}
              <Chip
                label="WHY US"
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
                Why Choose Us for SEO
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                Most agencies sell “SEO packages.” We build SEO systems that improve visibility,
                traffic quality, and conversions—without shortcuts.
              </Typography>

              {/* Mini CTA */}
              {/* <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.2}
                sx={{ mt: 1 }}
                alignItems={{ md: 'flex-end' }}
              >
                <Button
                  variant="contained"
                  size="large"
                  href="#free-seo-audit"
                  sx={{ borderRadius: 2, py: 1.2, textTransform: 'none', fontWeight: 700 }}
                >
                  Get a Free SEO Audit
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  href="#contact"
                  sx={{
                    borderRadius: 2,
                    py: 1.2,
                    textTransform: 'none',
                    fontWeight: 700,
                    width: 'fit-content',
                  }}
                >
                  Talk to an SEO Expert
                </Button>
              </Stack> */}
            </Stack>
          </Grid>

          {/* Right: Differentiators grid */}
          <Grid>
            <Grid container spacing={2.5}>
              {differentiators.map((item) => (
                <Grid
                  key={item.title}
                  size={{
                    xs: 12,
                    lg: 4,
                  }}
                >
                  <WhyCard title={item.title} description={item.description} metric={item.metric} />
                </Grid>
              ))}
            </Grid>

            {/* Bottom reassurance */}
            <Box
              sx={{
                mt: 3,
                borderRadius: 4,
                p: { xs: 2.5, md: 3 },
                border: '1px solid',
                borderColor: 'divider',
                background: 'linear-gradient(180deg, rgba(229,154,39,0.06), rgba(229,154,39,0.02))',
              }}
            >
              <Typography sx={{ fontWeight: 900, mb: 0.6 }}>
                Realistic expectations. Clear milestones.
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                SEO takes time, but it shouldn’t feel vague. After the initial audit, we share
                priorities, timelines, and measurable checkpoints—so you always know what progress
                looks like.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
