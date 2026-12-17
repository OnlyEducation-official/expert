'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

const processSteps = [
  {
    step: '01',
    title: 'Business & Goal Discovery',
    description:
      'We start by understanding your business model, audience, budget, and campaign objective—leads, sales, launches, or awareness.',
  },
  {
    step: '02',
    title: 'Audience & Funnel Mapping',
    description:
      'We define who to target, where they are in the buying journey, and how the campaign should guide them toward conversion.',
  },
  {
    step: '03',
    title: 'Campaign Strategy & Messaging',
    description:
      'We craft the campaign structure, messaging angles, offers, and creatives aligned with user intent and platform behavior.',
  },
  {
    step: '04',
    title: 'Campaign Setup & Launch',
    description:
      'Ads, tracking, landing pages, and integrations are set up carefully before launch to ensure clean data and performance.',
  },
  {
    step: '05',
    title: 'Monitoring & Optimization',
    description:
      'We continuously monitor performance, test creatives and audiences, and optimize spend to improve results.',
  },
  {
    step: '06',
    title: 'Reporting & Scaling',
    description:
      'You receive clear reports and insights. What works gets scaled, what doesn’t gets fixed or paused.',
  },
];

function ProcessCard({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <Box
      component="article"
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.5px solid',
        borderColor: '#1F1F1F',
        backgroundColor: 'background.paper',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 4px 16px #E8DCCB',
          border: '2.5px solid #161616',
          borderColor: '#161616',
          backgroundColor: 'background.default',
          transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
        },
      }}
    >
      <Stack spacing={1.2}>
        {/* Step number */}
        <Typography
          component="span"
          sx={{
            fontWeight: 900,
            fontSize: '0.95rem',
            color: '#C77A0E',
            letterSpacing: 1,
          }}
        >
          STEP{' '}
          <Typography
            component="span"
            sx={{
              fontWeight: 900,
              fontSize: '1.9rem',
              color: '#161616',
              letterSpacing: 1,
            }}
          >
            {step}
          </Typography>
        </Typography>

        <Typography
          variant="h3"
          sx={{ fontWeight: 900, fontSize: '1.15rem', color: 'primary.main' }}
        >
          {title}
        </Typography>

        <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
          {description}
        </Typography>
      </Stack>
    </Box>
  );
}

export default function CampaignMarketingProcessSection() {
  return (
    <Box
      component="section"
      id="campaign-process"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="OUR PROCESS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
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
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Our Campaign Marketing Process
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Campaign success isn’t accidental. It comes from a structured, repeatable process that
            focuses on strategy, execution, and continuous improvement.
          </Typography>
        </Stack>

        {/* Process steps */}
        <Grid container spacing={2.5}>
          {processSteps.map((step) => (
            <Grid
              key={step.step}
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <ProcessCard step={step.step} title={step.title} description={step.description} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            This process keeps campaigns predictable, measurable, and scalable—so decisions are
            driven by data, not guesswork.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
