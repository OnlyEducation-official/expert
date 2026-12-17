'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-scroll';

export default function BrandPromotionCtaSection() {
  return (
    <Box
      component="section"
      id="brand-promotion-cta"
      sx={{
        py: { xs: 6, md: 8 },
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(22,22,22,0.06) 0%, rgba(22,22,22,0.02) 100%)',
      }}
    >
      {/* Soft top glow */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(700px 260px at 50% -120px, rgba(22,22,22,0.15), transparent 60%)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Stack
          spacing={2}
          alignItems="center"
          textAlign="center"
          sx={{ maxWidth: 900, mx: 'auto' }}
        >
          <Typography
            component="h2"
            sx={{
              fontWeight: 950,
              lineHeight: 1.1,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              color: 'primary.main',
            }}
          >
            Build a Brand People Remember
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              lineHeight: 1.85,
              fontSize: { xs: 15, md: 16 },
            }}
          >
            Brand promotion isn’t about being louder — it’s about being consistent, recognizable,
            and trusted when your audience is ready to choose.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              smooth
              to="industries-brands-we-promote"
              offset={-20}
              sx={{
                px: 3.6,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Build My Brand Presence
            </Button>

            <Button
              variant="outlined"
              size="large"
              component={Link}
              smooth
              to="types-of-brand-promotion-we-handle"
              offset={-20}
              sx={{
                px: 3.6,
                py: 1.25,
                borderRadius: 2,
                fontWeight: 900,
                textTransform: 'none',
              }}
            >
              Explore Brand Promotion
            </Button>
          </Stack>

          <Typography sx={{ fontSize: 13, color: 'text.secondary' }}>
            Long-term visibility • Clear positioning • Consistent presence
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
