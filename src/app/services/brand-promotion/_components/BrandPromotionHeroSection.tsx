'use client';

import { Box, Container, Stack, Typography, Button, Chip } from '@mui/material';

export default function BrandPromotionHeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        pt: { xs: 12, sm: 35 },
        pb: { xs: 8, sm: 35 },
        color: '#ffffff',
        // backgroundImage: `
        //   linear-gradient(90deg,#0d0d0db3 0%, #0d0d0db3 14%, #0d0d0db3 35%, #0d0d0db3 46%, rgba(245, 245, 245, 0) 56%),
        //   url("https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_pm8fdhpm8fdhpm8f_f22b40cdbc.png")
        // `,
        backgroundImage: `linear-gradient(
25deg, #0d0d0db3 0%, #0d0d0db3 14%, rgba(245, 245, 245, 0) 56%), url(https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_pm8fdhpm8fdhpm8f_f22b40cdbc.png)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ maxWidth: 720 }}>
          <Stack spacing={2.2}>
            <Chip
              label="BRAND PROMOTION"
              sx={{
                alignSelf: 'flex-start',
                fontWeight: 900,
                borderRadius: 2,
                bgcolor: 'rgba(229,154,39,0.08)',
                border: '1px solid',
                borderColor: 'rgba(229,154,39,0.25)',
                '& .MuiChip-label': {
                  fontSize: '12.5px',
                  lineHeight: 1.2,
                },
                color: 'white',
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
              Brand promotion isn’t about being everywhere. It’s about showing up consistently,
              telling the right story, and staying top-of-mind when your audience is ready to
              choose.
            </Typography>

            {/* CTAs */}
            <Box component="nav" aria-label="Brand promotion actions">
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
                <Button
                  variant="contained"
                  size="large"
                  href="#brand-promotion-strategy"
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
                  size="large"
                  href="#how-brand-promotion-works"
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
      </Container>
    </Box>
  );
}
