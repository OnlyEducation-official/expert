'use client';

import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from 'react-scroll';

export default function CampaignFinalize() {
  return (
    <Stack spacing={2.5} sx={{ maxWidth: 720 }} marginTop={10}>
      <Chip
        label="Campaign Marketing"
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
          fontSize: { xs: 32, sm: 44, md: 52 },
          lineHeight: 1.1,
          fontWeight: 800,
        }}
      >
        Campaign Marketing That Drives Measurable Business Growth
      </Typography>

      <Typography
        component="p"
        sx={{
          fontSize: { xs: 16, sm: 18 },
          color: 'rgba(255,255,255,0.85)',
          lineHeight: 1.7,
        }}
      >
        We plan, execute, and optimize goal-driven marketing campaigns that generate qualified
        leads, sales, and brand visibility — backed by data, strategy, and continuous optimization.
      </Typography>

      {/* CTAs */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1.5 }}>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="our-campaign-strategy"
          offset={-20}
          smooth
          sx={{
            px: 3,
            py: 1.4,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 800,
          }}
        >
          Get a Free Campaign Strategy
        </Button>

        <Button
          variant="outlined"
          size="large"
          href="tel:+919090434376"
          sx={{
            px: 3,
            py: 1.4,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 800,
            borderColor: 'rgba(255,255,255,0.7)',
            color: '#fff',
            '&:hover': {
              borderColor: '#fff',
              backgroundColor: 'rgba(255,255,255,0.08)',
            },
          }}
        >
          Talk to a Campaign Expert
        </Button>
      </Stack>

      {/* Trust Line */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} sx={{ pt: 2 }}>
        {[
          'Lead & sales-driven campaigns',
          'Launch & performance expertise',
          'Data-backed decisions',
        ].map((text) => (
          <Typography
            component="span"
            key={text}
            sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}
          >
            ✓ {text}
          </Typography>
        ))}
      </Stack>
    </Stack>
  );
}
