'use client';

import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import SentimentSatisfiedAltRoundedIcon from '@mui/icons-material/SentimentSatisfiedAltRounded';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
// import PublicRoundedIcon from '@mui/icons-material/PublicRounded';

type Stat = {
  icon: React.ReactNode;
  value: string;
  label: string;
  sublabel?: string;
};

const stats: Stat[] = [
  {
    icon: <StarBorderRoundedIcon />,
    value: '450+',
    label: 'Google reviews rated 4.8/5',
  },
  {
    icon: <SentimentSatisfiedAltRoundedIcon />,
    value: '1.5k',
    label: 'Happy Clients',
  },
  {
    icon: <AssignmentTurnedInRoundedIcon />,
    value: '9k',
    label: 'Completed Projects',
  },
];

export default function GradientStatsBar() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 4, sm: 5 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            borderRadius: { xs: 3, sm: 4 },
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 2.25, sm: 2.75, md: 3 },
            color: '#fff',
            overflow: 'hidden',
            background: 'linear-gradient(90deg, #161616 0%, #E59A27 100%)',
          }}
        >
          <Grid container spacing={{ xs: 2, sm: 2.5 }} alignItems="center">
            {stats.map((s) => (
              <Grid
                key={s.value + s.label}
                size={{
                  xs: 12,
                  sm: 4,
                  md: 4,
                  lg: 4,
                }}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box
                    aria-hidden
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: 'rgba(255,255,255,0.12)',
                      border: '1px solid rgba(255,255,255,0.18)',
                      flex: '0 0 auto',
                    }}
                  >
                    {s.icon}
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        fontWeight: 950,
                        fontSize: { xs: 26, sm: 30 },
                        lineHeight: 1,
                      }}
                    >
                      {s.value}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 0.35,
                        fontSize: 14.5,
                        lineHeight: 1.35,
                        color: 'rgba(255,255,255,0.88)',
                      }}
                    >
                      {s.label}
                    </Typography>

                    {s.sublabel ? (
                      <Typography
                        sx={{
                          fontSize: 14.5,
                          lineHeight: 1.35,
                          color: 'rgba(255,255,255,0.88)',
                        }}
                      >
                        {s.sublabel}
                      </Typography>
                    ) : null}
                  </Box>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
