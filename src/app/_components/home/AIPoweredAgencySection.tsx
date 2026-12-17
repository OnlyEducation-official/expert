'use client';

import { Box, Container, Grid, Stack, Typography, Chip, Button } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Image from 'next/image';
import Link from 'next/link';

export default function AIPoweredAgencySection() {
  return (
    <Box
      id="how-we-use-ai"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        backgroundColor: 'white',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* LEFT: TEXT */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
          >
            <Stack spacing={2} sx={{ maxWidth: { xs: '100%', lg: 760 } }}>
              <Chip
                icon={<AutoAwesomeRoundedIcon />}
                label="AI in Digital Marketing"
                sx={{
                  alignSelf: 'flex-start',
                  fontWeight: 900,
                  borderRadius: 999,
                  bgcolor: 'rgba(229,154,39,0.08)',
                  border: '1px solid rgba(229,154,39,0.22)',
                }}
              />

              <Typography
                component="h2"
                sx={{
                  fontWeight: 950,
                  fontSize: { xs: 26, sm: 34, md: 40 },
                  letterSpacing: '-0.02em',
                  lineHeight: 1.12,
                }}
              >
                How We Use AI to Improve Digital Marketing
              </Typography>

              {/* Keep it short & readable: 3 tight paragraphs */}
              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.9,
                }}
              >
                We use AI to speed up research, generate more creative variations, and detect
                performance patterns early—so campaigns improve faster and waste less budget.
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.9,
                }}
              >
                AI helps us test more hooks, angles, and messages in less time. But strategy remains
                human-led: we decide what to test, what to scale, and how to keep your brand voice
                consistent.
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.9,
                }}
              >
                In short, AI improves speed and clarity. Human judgment protects quality, intent,
                and business outcomes—so you get marketing that is both efficient and reliable.
              </Typography>

              <Button
                size="large"
                variant="contained"
                LinkComponent={Link}
                href="/contact-us"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  alignSelf: 'flex-start',
                  mt: 0.5,
                  textTransform: 'none',
                  fontWeight: 900,
                  borderRadius: 2,
                  py: 1.15,
                  px: 3,
                }}
              >
                Get Free Consultation
              </Button>
            </Stack>
          </Grid>

          {/* RIGHT: OPTIONAL VISUAL (simple, clean) */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
            sx={{
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '1.37 / 1',
                width: '100%',
                maxWidth: { xs: '100%', sm: '80%', md: 'max(520px, min(80vw, 600px))', lg: '100%' },
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_12_cef70c8664.webp"
                alt="How SEO services work to improve search rankings and traffic"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'fill' }}
                priority={false}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
