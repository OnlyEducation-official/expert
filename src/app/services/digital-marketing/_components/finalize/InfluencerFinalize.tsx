'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-scroll';

export default function InfluencerFinalize() {
  return (
    <Box sx={{ maxWidth: 760 }}>
      <Stack spacing={2.2}>
        <Chip
          label="INFLUENCER MARKETING"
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
            fontWeight: 950,
            lineHeight: 1.05,
            fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.3rem' },
          }}
        >
          Influencer Campaigns
          <br />
          Built on Trust, Not Hype
        </Typography>

        <Typography
          sx={{
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.85,
            fontSize: { xs: 15, md: 16 },
            maxWidth: 640,
          }}
        >
          We match brands with the right creators, craft clear campaign direction, and execute
          collaborations that feel authentic—driving awareness, credibility, and results.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
          <Button
            variant="contained"
            size="large"
            // href="#contact"
            component={Link}
            offset={-20}
            smooth
            to="types-of-influencer-campaigns-we-run"
            sx={{
              px: 3.6,
              py: 1.25,
              borderRadius: 2,
              fontWeight: 900,
              textTransform: 'none',
            }}
          >
            Launch Influencer Campaign
          </Button>

          <Button
            variant="outlined"
            size="large"
            component={Link}
            smooth
            offset={-20}
            to="our-influencer-marketing-process"
            sx={{
              px: 3.6,
              py: 1.25,
              borderRadius: 2,
              fontWeight: 900,
              textTransform: 'none',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.6)',
              '&:hover': {
                borderColor: '#fff',
                backgroundColor: 'rgba(255,255,255,0.08)',
              },
            }}
          >
            See Our Approach
          </Button>
        </Stack>

        <Typography
          sx={{
            mt: 1,
            fontSize: 13,
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          Creator vetting • Content guidelines • Usage rights • Transparent reporting
        </Typography>
      </Stack>
    </Box>
  );
}
