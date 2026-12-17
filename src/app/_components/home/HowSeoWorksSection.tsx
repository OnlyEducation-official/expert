'use client';

import { Box, Container, Grid, Stack, Typography, Button } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Image from 'next/image';
import Link from 'next/link';

export default function HowSeoWorksSection() {
  return (
    <Box
      id="how-seo-works"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        backgroundColor: 'white',
        // background: "background.paper",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 10',
                height: '100%',
                borderRadius: 2,
                maxWidth: { xs: '100%', sm: '80%', md: 'max(520px, min(80vw, 600px))', lg: 550 },
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/how_seo_works_fc6d01f10e.webp"
                alt="How SEO services work to improve search rankings and traffic"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                priority={false}
              />
            </Box>
          </Grid>

          {/* RIGHT: CONTENT */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              lg: 6,
            }}
          >
            <Stack spacing={2}>
              <Typography
                component="h2"
                sx={{
                  fontWeight: 950,
                  fontSize: { xs: 24, sm: 30, md: 34 },
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  color: '#161616',
                }}
              >
                How Do SEO Services Work?
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.85,
                }}
              >
                SEO works by improving how search engines understand, trust, and rank your website.
                The process starts with auditing your site and identifying technical issues, keyword
                opportunities, and content gaps. Based on this data, pages are optimized for search
                intent, site performance is improved, and authority signals are built over time.
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.85,
                }}
              >
                Unlike paid ads, SEO compounds gradually. As rankings improve, your website attracts
                consistent, high-intent organic traffic— resulting in better visibility, qualified
                leads, and long-term growth.
              </Typography>

              <Box sx={{ pt: 1 }}>
                <Button
                  size="large"
                  variant="contained"
                  component={Link}
                  href="/services/seo?to=our-seo-services"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 900,
                    borderRadius: 999,
                    px: 3,
                    py: 1.25,
                  }}
                >
                  view Seo Services
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
