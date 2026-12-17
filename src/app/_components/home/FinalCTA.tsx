'use client';

import { Box, Button, Container, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { stageSx } from '@/theme/brand';

export default function FinalCTA() {
  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 8, sm: 11 },
        ...stageSx,
      }}
    >
      <Container maxWidth="xl">
        <Stack
          sx={{
            p: { xs: 3, sm: 5 },
            alignItems: 'center',
          }}
        >
          <Stack spacing={2} sx={{ maxWidth: 760, display: 'flex', justifyContent: 'center' }}>
            <Typography
              component="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: 24, sm: 32 },
                textAlign: 'center',
              }}
            >
              Ready to Grow with a Digital Marketing Agency Built for ROI?
            </Typography>
            <Typography
              sx={{ lineHeight: 1.7, textAlign: 'center', color: 'rgba(255,255,255,0.78)' }}
            >
              Get a strategy call with actionable recommendations on SEO, performance marketing,
              website improvements, and influencer growth.
            </Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ justifyContent: 'center', alignItems: 'center', pt: 1 }}
            >
              <Button size="large" variant="contained" href="/contact-us" component={Link}>
                Book a Free Strategy Call
              </Button>
              <Button
                size="large"
                variant="outlined"
                component={Link}
                href="/services/digital-marketing?to=growth-driven-marketing-services"
                sx={{
                  px: 3.5,
                  py: 1.5,
                  color: 'white',
                  borderColor: 'rgba(255,255,255,0.35)',
                  '&:hover': { borderColor: 'secondary.main', color: 'secondary.main' },
                }}
              >
                View Services
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
