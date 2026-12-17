import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import PaidRoundedIcon from '@mui/icons-material/PaidRounded';

export default function DigiFinalize() {
  return (
    <Stack spacing={2.5} sx={{ maxWidth: 720 }} marginTop={{ xs: 0, lg: 0 }}>
      <Chip
        label="Digital Marketing"
        sx={{
          alignSelf: 'flex-start',
          fontWeight: 600,
          borderRadius: 999,
          bgcolor: 'rgba(255, 255, 255, 0.10)',
          border: '1px solid',
          borderColor: 'rgba(214,204,190, 0.32)',
          color: '#fff',
        }}
      />

      <Typography
        component="h1"
        sx={{
          fontSize: { xs: 32, sm: 44, md: 30, lg: 40, xl: 52 },
          lineHeight: 1.1,
          fontWeight: 800,
        }}
      >
        Performance-Driven Digital Marketing That Generates Leads & Sales
      </Typography>

      <Typography
        component="p"
        sx={{
          fontSize: { xs: 16, sm: 18, md: 15, lg: 18 },
          color: 'rgba(255,255,255,0.85)',
          lineHeight: 1.7,
        }}
      >
        We plan and run multi-channel campaigns across Google and Meta to help businesses acquire
        customers profitably. Expect clear tracking, structured optimization, and decisions based on
        real performance data—not guesswork.
      </Typography>

      <Grid container spacing={1.25}>
        <Grid>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              p: 1.25,
              borderRadius: 3,
              border: '1px solid rgba(0,0,0,0.08)',
              bgcolor: '#161616',
              backdropFilter: 'blur(10px)',
            }}
          >
            <TrackChangesRoundedIcon
              sx={{
                color: '#fff',
                WebkitTextStroke: '4px red', // stroke width + color
              }}
              fontSize="small"
            />
            <Typography sx={{ fontWeight: 900, fontSize: 13.5 }}>Conversion Tracking</Typography>
          </Stack>
        </Grid>
        <Grid>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              p: 1.25,
              borderRadius: 3,
              border: '1px solid rgba(0,0,0,0.08)',
              bgcolor: '#161616',
              backdropFilter: 'blur(10px)',
            }}
          >
            <QueryStatsRoundedIcon
              sx={{
                color: '#fff',
              }}
              fontSize="small"
            />
            <Typography sx={{ fontWeight: 900, fontSize: 13.5 }}>Weekly Optimization</Typography>
          </Stack>
        </Grid>
        <Grid>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={{
              p: 1.25,
              borderRadius: 3,
              border: '1px solid rgba(0,0,0,0.08)',
              bgcolor: '#161616',
              backdropFilter: 'blur(10px)',
            }}
          >
            <PaidRoundedIcon
              sx={{
                color: '#fff',
              }}
              fontSize="small"
            />
            <Typography sx={{ fontWeight: 900, fontSize: 13.5 }}>ROI-First Approach</Typography>
          </Stack>
        </Grid>
      </Grid>

      {/* Trust line */}
      <Typography sx={{ color: 'white', fontSize: 13.5, pt: 0.5 }}>
        Services include: Google Ads, Meta Ads, landing pages, conversion tracking, retargeting, and
        performance reporting.
      </Typography>
    </Stack>
  );
}
