'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-scroll';

export default function BrandPromoFinalize() {
  return (
    <Box sx={{ maxWidth: 720 }}>
      <Stack spacing={2.5}>
        <Chip
          label="Brand Promotion"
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

        {/* Main Heading */}
        <Typography
          component="h1"
          sx={{
            fontWeight: 950,
            lineHeight: 1.05,
            fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.2rem' },
          }}
        >
          Build a Brand People
          <br />
          Remember &amp; Trust
        </Typography>

        {/* Sub text */}
        <Typography
          component="p"
          sx={{
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.8,
            fontSize: { xs: 15, md: 16 },
            maxWidth: 620,
          }}
        >
          Brand promotion isn’t about being everywhere. It’s about showing up consistently, telling
          the right story, and staying top-of-mind when your audience is ready to choose.
        </Typography>

        {/* CTAs */}
        <Box component="nav" aria-label="Brand promotion actions">
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              offset={-20}
              smooth
              to="types-of-brand-promotion-we-handle"
              sx={{
                px: 3.6,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Build My Brand
            </Button>

            <Button
              variant="outlined"
              component={Link}
              offset={-20}
              smooth
              to="our-brand-promotion-process"
              size="large"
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
              See How It Works
            </Button>
          </Stack>
        </Box>

        {/* Trust line */}
        <Typography
          sx={{
            mt: 1,
            fontSize: 13,
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          Consistent visibility • Clear positioning • Long-term brand recall
        </Typography>
      </Stack>
    </Box>
  );
}
