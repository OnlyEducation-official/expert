'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Link from 'next/link';
import { Link as ScrollLink } from 'react-scroll';

export default function DigitalMarketingFinalCTA() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, sm: 9 },
        background: 'linear-gradient(135deg, #161616 0%, #2E2E2E 100%)',
        color: 'white',
        textAlign: 'center',
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={2.5} alignItems="center">
          <Typography
            component="h2"
            sx={{
              fontWeight: 950,
              fontSize: { xs: 28, sm: 36, md: 42 },
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}
          >
            Let’s Turn Your Digital Marketing
            <br /> Into Predictable Growth
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.8,
              opacity: 0.9,
            }}
          >
            If your ads, SEO, or content feel scattered, we’ll help you build a structured system
            that generates leads, conversions, and measurable ROI.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
            <Button
              size="large"
              variant="contained"
              component={Link}
              href="/contact-us"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                px: 3.5,
                py: 1.3,
                fontWeight: 900,
                borderRadius: 2,
                textTransform: 'none',
                bgcolor: '#fffafa',
                border: '2.5px solid',
                borderColor: '#121212',
                // color: '#C77A0E',
                color: '#fff',
                '&:hover': {
                  bgcolor: '#fff',
                },
              }}
            >
              Book Free Strategy Call
            </Button>

            <Button
              size="large"
              variant="outlined"
              component={ScrollLink}
              to="how-we-engineer-your-growth"
              smooth
              sx={{
                px: 3.5,
                py: 1.3,
                fontWeight: 900,
                borderRadius: 2,
                textTransform: 'none',
                borderColor: 'rgba(255,255,255,0.6)',
                color: 'white',
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                },
              }}
            >
              Get a Marketing Audit
            </Button>
          </Stack>

          {/* SEO helper */}
          <Typography
            component="p"
            sx={{
              position: 'absolute',
              left: -10000,
              width: 1,
              height: 1,
              overflow: 'hidden',
            }}
          >
            Digital marketing agency offering performance marketing, SEO services, lead generation,
            conversion optimization, and ROI-driven growth strategies.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
