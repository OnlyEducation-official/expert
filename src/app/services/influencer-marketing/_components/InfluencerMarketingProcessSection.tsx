'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brand & Audience Understanding',
    description:
      'We start by understanding your brand positioning, campaign goals, target audience, and success metrics.',
  },
  {
    step: '02',
    title: 'Influencer Discovery & Vetting',
    description:
      'Creators are shortlisted based on relevance, audience quality, engagement authenticity, and brand alignment.',
  },
  {
    step: '03',
    title: 'Campaign Planning & Guidelines',
    description:
      'We define content formats, messaging boundaries, timelines, usage rights, and approval workflows.',
  },
  {
    step: '04',
    title: 'Creator Outreach & Coordination',
    description:
      'We handle creator communication, negotiations, timelines, and coordination to keep execution smooth.',
  },
  {
    step: '05',
    title: 'Campaign Execution',
    description:
      'Creators publish content as planned while we monitor quality, timing, and compliance in real time.',
  },
  {
    step: '06',
    title: 'Tracking, Reporting & Optimization',
    description:
      'We track performance, analyze outcomes, and refine strategy for future campaigns.',
  },
];

export default function InfluencerMarketingProcessSection() {
  return (
    <Box
      component="section"
      id="brand-promotion-process"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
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
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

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
            Our Influencer Marketing Process
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Influencer marketing works only when it’s planned, controlled, and measured. Our process
            ensures clarity for brands, creators, and audiences alike.
          </Typography>
        </Stack>

        {/* Timeline */}
        <Stack
          spacing={0}
          sx={{
            padding: { xs: 1, sm: 3 },
            backgroundColor: 'background.default',
            border: '2px solid',
            borderColor: 'primary.main',
            borderRadius: 4,
            width: 'fit-content',
          }}
        >
          {PROCESS_STEPS.map((item, index) => (
            <Grid key={item.step} container spacing={2.5} alignItems="flex-start" flexWrap="nowrap">
              {/* Step number */}
              <Grid
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flexShrink: 0,
                  width: 56,
                  alignSelf: 'stretch', // 🔑 CRITICAL
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 900,
                    border: '2.5px solid',
                    borderColor: '#000',
                    backgroundColor: 'background.default',
                    color: 'primary.main',
                    flexShrink: 0,
                  }}
                >
                  {item.step}
                </Box>

                {/* Connector */}
                {index !== PROCESS_STEPS.length - 1 && (
                  <Box
                    sx={{
                      width: 2,
                      // height: 44,
                      minHeight: 24,
                      flex: 1,
                      mx: 'auto',
                      backgroundColor: '#000',
                    }}
                  />
                )}
              </Grid>

              {/* Content */}
              <Grid>
                <Typography
                  sx={{
                    fontWeight: 900,
                    fontSize: 'clamp(1.05rem, 2.5vw, 1.25rem)',
                    mt: 'clamp(0.5rem, 1vw, 0.75rem)',
                    mb: 'clamp(0.4rem, 0.8vw, 0.6rem)',
                    color: 'primary.main',
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: 'text.secondary',
                    // lineHeight: 1.8,
                    fontSize: 'clamp(0.9rem, 2.2vw, 1rem)',
                    lineHeight: 'clamp(1.6, 2.8vw, 1.8)',
                  }}
                >
                  {item.description}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Stack>

        {/* Closing line */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Influencer marketing works only when it’s planned, controlled, and measured. Our process
            ensures clarity for brands, creators, and audiences alike.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
