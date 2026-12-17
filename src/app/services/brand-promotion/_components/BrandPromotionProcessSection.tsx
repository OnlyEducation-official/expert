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
    title: 'Brand Audit & Understanding',
    description:
      'We start by understanding your brand identity, current visibility, audience perception, and competitive landscape.',
  },
  {
    step: '02',
    title: 'Positioning & Message Clarity',
    description:
      'We define how your brand should be perceived—tone, messaging, and core narratives that stay consistent everywhere.',
  },
  {
    step: '03',
    title: 'Channel & Visibility Planning',
    description:
      'We identify the platforms where your audience actually discovers and remembers brands, not just where it’s easy to post.',
  },
  {
    step: '04',
    title: 'Content & Promotion Strategy',
    description:
      'We plan what type of content, frequency, and promotion approach will reinforce recognition and recall over time.',
  },
  {
    step: '05',
    title: 'Execution & Consistent Presence',
    description:
      'Brand promotion is about showing up consistently. We execute with repetition, alignment, and clarity.',
  },
  {
    step: '06',
    title: 'Monitoring, Refinement & Growth',
    description:
      'We track visibility signals, engagement quality, and recall indicators, refining the approach as your brand grows.',
  },
];

export default function BrandPromotionProcessSection() {
  return (
    <Box
      component="section"
      id="brand-promotion-process"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 } }}>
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
            Our Brand Promotion Process
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            <Typography
              component="strong"
              sx={{
                color: 'primary.main',
                lineHeight: 1.85,
                fontWeight: 900,
                fontStretch: 'ultra-condensed',
              }}
            >
              Brand promotion works best when it follows a clear structure—focused
            </Typography>{' '}
            on{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: '#000',
                fontStyle: 'italic',
                lineHeight: 1.85,
                fontWeight: 900,
                fontStretch: 'ultra-condensed',
              }}
            >
              consistency
            </Typography>
            ,{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: '#000',
                fontStyle: 'italic',

                lineHeight: 1.85,
                fontWeight: 900,
                fontStretch: 'ultra-condensed',
              }}
            >
              recognition
            </Typography>
            , and{' '}
            <Typography
              component="strong"
              variant="subtitle1"
              sx={{
                color: '#000',
                fontStyle: 'italic',
                lineHeight: 1.85,
                fontWeight: 900,
                fontStretch: 'ultra-condensed',
              }}
            >
              long-term presence
            </Typography>{' '}
            rather than short bursts of activity.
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
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            This process ensures your brand doesn’t just get seen—but gets remembered, recognized,
            and trusted over time.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
