'use client';

import { Box, Container, Stack, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function WebsiteDevelopmentHeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 12, sm: 30 },
        pb: { xs: 8, sm: 18 },
        color: '#fff',
        // backgroundImage: `
        //   linear-gradient(
        //     to right,
        //     rgba(22,22,22,0.92),
        //     rgba(22,22,22,0.75),
        //     rgba(8, 79, 223, 0.35)
        //   ),
        //   url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Web_dev_hero_section_354f2c2f96.webp")
        // `,
        // linear-gradient(90deg, rgba(13, 13, 13, 0.5) 0%, rgba(13, 13, 13, 0.5) 14%, rgba(13, 13, 13, 0.5) 35%, rgba(13, 13, 13, 0.5) 46%, rgba(245, 245, 245, 0) 56%), url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Campaign_marketing_creative_d5e43d02c7.webp")
        backgroundImage: `
          linear-gradient(90deg, rgba(13, 13, 13, 0.5) 0%, rgba(13, 13, 13, 0.5) 14%, rgba(13, 13, 13, 0.5) 35%, rgba(13, 13, 13, 0.5) 46%, rgba(245, 245, 245, 0) 56%),
          url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Web_dev_hero_section_354f2c2f96.webp")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ maxWidth: 760 }}>
          <Stack spacing={2.2} sx={{ padding: 2 }}>
            <Typography
              variant="overline"
              sx={{
                letterSpacing: 1.4,
                color: 'rgba(255,255,255,0.75)',
                alignSelf: 'flex-start',
                fontWeight: 900,
                paddingInline: 2,
                paddingBlock: 0.5,
                borderRadius: 999,
                bgcolor: 'rgba(229,154,39,0.08)',
                border: '2px solid rgba(229,154,39,0.22)',
                //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
                transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

                '&:hover': {
                  bgcolor: 'rgba(229,154,39,0.08)', // keep same bg
                  border: '2px solid #E59A27',
                  boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                  transform: 'translateY(-1px)', // optional polish
                },
              }}
            >
              WEBSITE DEVELOPMENT
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontWeight: 950,
                lineHeight: 1.05,
                fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.3rem' },
              }}
            >
              High-Performance Websites
              <br />
              Built to Convert &amp; Scale
            </Typography>

            <Typography
              sx={{
                color: 'rgba(255,255,255,0.85)',
                lineHeight: 1.85,
                fontSize: { xs: 15, md: 16 },
                maxWidth: 640,
              }}
            >
              We build fast, SEO-ready, mobile-first websites that look premium, load instantly, and
              turn visitors into leads. Clean code, modern UI, and a structure built for growth.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
              <Button
                variant="contained"
                size="large"
                // href="/contact-us"
                component={Link}
                sx={{
                  px: 3.6,
                  py: 1.25,
                  borderRadius: 2,
                  fontWeight: 900,
                  textTransform: 'none',
                }}
              >
                Build My Website
              </Button>

              <Button
                variant="outlined"
                size="large"
                // href="/services/web-development?to=website-development-process-agile"
                // component={Link}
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
                See Our Process
              </Button>
            </Stack>

            <Typography
              sx={{
                mt: 1,
                fontSize: 13,
                color: 'rgba(255,255,255,0.65)',
              }}
            >
              Mobile-first • SEO-friendly structure • Fast load times • Scalable architecture
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
