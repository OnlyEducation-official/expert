'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const stats = [
  {
    value: '2× – 5×',
    label: 'Lead quality improvement',
    note: 'Strategy-led funnels vs random execution',
  },
  {
    value: '30% – 60%',
    label: 'Lower cost per lead (CPL)',
    note: 'With tracking + weekly optimization',
  },
  { value: '1.5× – 4×', label: 'Typical ROAS range', note: 'Performance-focused paid campaigns' },
  {
    value: '20% – 45%',
    label: 'Higher conversion rate',
    note: 'Landing page + messaging optimization',
  },
  { value: '14 – 30', label: 'Days to launch', note: 'From onboarding to live campaigns' },
  { value: '60 – 90', label: 'Days to stabilize', note: 'Iteration + data-driven refinement' },
];

export default function DigitalMarketingStatsSection() {
  return (
    <Box
      id="digital-marketing-stats"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 96,
        background: '#161616', // Deep, clean dark background
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Ambience */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '100%',
          background: `
            radial-gradient(circle at 15% 50%, rgba(229,154,39, 0.08), transparent 25%),
            radial-gradient(circle at 85% 30%, rgba(16, 185, 129, 0.08), transparent 25%)
          `,
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Stack spacing={2} sx={{ mb: { xs: 6, md: 8 } }}>
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 28, sm: 36, md: 42 },
              lineHeight: 1.1,
              color: '#fff',
              letterSpacing: '-0.02em',
            }}
          >
            Numbers That Matter in Performance Marketing
          </Typography>

          <Typography
            component="p"
            sx={{
              color: 'rgba(255,255,255,0.78)',
              fontSize: { xs: 16, sm: 18 },
              lineHeight: 1.6,
            }}
          >
            Realistic ranges you can expect when strategy, tracking, and execution are aligned.
            Results vary by industry, offer, competition, and budget.
          </Typography>
        </Stack>

        {/* Stats Grid */}
        <Grid container spacing={3}>
          {stats.map((s) => (
            <Grid
              key={s.label}
              size={{
                xs: 12,
                sm: 6,
                md: 6,
                lg: 4,
              }}
            >
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 3, md: 4 },
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'rgba(255,255,255,0.08)',
                  background: 'rgba(255,255,255,0.02)',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.04)',
                    borderColor: 'rgba(255,255,255,0.2)',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
                  },
                }}
              >
                <Stack spacing={1}>
                  {/* The Value (Hero) */}
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: { xs: 36, sm: 42, md: 48 },
                      lineHeight: 1,
                      letterSpacing: '-0.03em',
                      color: '#fff',
                      mb: 1,
                    }}
                  >
                    {s.value}
                  </Typography>

                  {/* Label */}
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 16,
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                    }}
                  >
                    {s.label}
                  </Typography>

                  {/* Note */}
                  <Typography
                    sx={{
                      color: 'rgba(255,255,255,0.5)',
                      fontSize: 14,
                      lineHeight: 1.6,
                      pt: 1,
                      borderTop: '1px solid rgba(255,255,255,0.08)',
                      mt: 1,
                    }}
                  >
                    {s.note}
                  </Typography>
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
