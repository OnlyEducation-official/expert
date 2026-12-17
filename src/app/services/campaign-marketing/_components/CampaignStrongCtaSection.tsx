'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { Link as ScrollLink } from 'react-scroll';

export default function CampaignStrongCtaSection() {
  return (
    <Box
      component="section"
      id="campaign-cta"
      sx={{
        py: { xs: 6, md: 8 },
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(229,154,39,0.08) 0%, rgba(229,154,39,0.02) 100%)',
      }}
    >
      {/* Soft background accent */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(800px 300px at 50% -100px, rgba(229,154,39,0.18), transparent 60%)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Stack
          spacing={2}
          alignItems="center"
          textAlign="center"
          sx={{ maxWidth: 880, mx: 'auto' }}
        >
          <Typography
            component="h2"
            sx={{
              fontWeight: 950,
              lineHeight: 1.1,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
            }}
          >
            Ready to Run Campaigns That Actually Convert?
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              lineHeight: 1.8,
              fontSize: { xs: 15, md: 16 },
            }}
          >
            Let’s design a campaign strategy aligned with your business goals, audience intent, and
            realistic growth targets.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              LinkComponent={Link}
              href="/contact-us"
              sx={{
                px: 3.5,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Request a Campaign Blueprint
            </Button>

            <Button
              variant="outlined"
              size="large"
              component={ScrollLink}
              to="our-campaign"
              offset={-20}
              smooth
              sx={{
                px: 3.5,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Explore Our Campaign Services
            </Button>
          </Stack>

          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
            No long-term contracts. No hype. Just performance-driven campaigns.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
