'use client';

import { alpha, Box, Container, Grid, Stack, Typography, useTheme } from '@mui/material';
import Image from 'next/image';

const tools = [
  {
    name: 'SEMrush',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Semrush_logo_78822cc850.webp',
    alt: 'SEMrush SEO tool logo',
  },
  {
    name: 'SE Ranking',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/se_ranking_1b59689b60.webp',
    alt: 'SE Ranking SEO tool logo',
  },
  {
    name: 'Screaming Frog',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/screm_78a2d2a93e.webp',
    alt: 'Screaming Frog SEO Spider logo',
  },
  {
    name: 'Ubersuggest',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/ubersug_a008eedd28.webp',
    alt: 'Ubersuggest SEO tool logo',
  },
  {
    name: 'Google Analytics',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Google_ana_fe641af3a8.webp',
    alt: 'Google Analytics logo',
  },
  {
    name: 'Google Tag Manager',
    src: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Google_tag_31e9bd9a1d.webp',
    alt: 'Google Tag Manager logo',
  },
];

// function ToolCard({
//   category,
//   toolss,
//   purpose,
// }: {
//   category: string;
//   toolss: string[];
//   purpose: string;
// }) {
//   return (
//     <Box
//       sx={{
//         height: '100%',
//         borderRadius: 4,
//         p: 3,
//         border: '1px solid',
//         borderColor: 'divider',
//         backgroundColor: 'background.paper',
//         transition: 'all 200ms ease',
//         '&:hover': {
//           transform: 'translateY(-4px)',
//           boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
//         },
//       }}
//     >
//       <Typography sx={{ fontWeight: 900, fontSize: '1.15rem', mb: 1, color: 'primary.main' }}>
//         {category}
//       </Typography>

//       <Stack spacing={0.8} sx={{ mb: 1.6 }}>
//         {toolss.map((tool) => (
//           <Typography
//             key={tool}
//             sx={{
//               fontSize: 14,
//               fontWeight: 600,
//               color: 'text.primary',
//             }}
//           >
//             • {tool}
//           </Typography>
//         ))}
//       </Stack>

//       <Typography
//         sx={{
//           color: 'text.secondary',
//           lineHeight: 1.7,
//           fontSize: 14,
//         }}
//       >
//         {purpose}
//       </Typography>
//     </Box>
//   );
// }

export default function SeoToolsAndTechnologiesSection() {
  const theme = useTheme();

  return (
    <Box
      id="tools-platforms"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 96,
        bgcolor: '#FBE6C8',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Decor: Subtle Tech Dots */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `radial-gradient(${alpha(theme.palette.text.primary, 0.05)} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
          opacity: 0.6,
          zIndex: 0,
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        {/* HEADER */}
        <Stack
          spacing={2}
          sx={{
            mx: 'auto',
            mb: { xs: 6, md: 8 },
            textAlign: 'center',
            alignItems: 'center',
          }}
        >
          <Typography
            component="h2"
            variant="h3"
            sx={{
              fontWeight: 900,
              fontSize: { xs: 28, sm: 36, md: 40 },
              lineHeight: 1.2,
              color: 'primary.main',
            }}
          >
            Powered by Industry Standards
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 16, sm: 18 },
              lineHeight: 1.6,
            }}
          >
            We use industry-standard tools for campaign execution, tracking, analytics, and
            optimization—so decisions are based on accurate data, not assumptions.
          </Typography>
        </Stack>

        {/* LOGOS GRID */}
        <Grid
          container
          spacing={{ xs: 2.5, sm: 3 }}
          sx={{ mt: { xs: 3, sm: 4 } }}
          alignItems="center"
          justifyContent="center"
        >
          {tools.map((t) => (
            <Grid
              key={t.name}
              size={{
                xs: 6,
                sm: 6,
                lg: 4,
              }}
            >
              <Box
                sx={{
                  height: { xs: 76, sm: 92 },
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 4,
                  // clean, minimal "logo tile" feel (no heavy card)
                  // bgcolor: "rgba(255,255,255,0.35)",
                  // border: "1px solid rgba(0,0,0,0.06)",
                  // boxShadow: "0px 10px 26px rgba(0,0,0,0.06)",
                  transition: 'transform 200ms ease, box-shadow 200ms ease',
                  '&:hover': {
                    transform: { sm: 'translateY(-3px)' },
                    boxShadow: { sm: '0px 14px 34px rgba(0,0,0,0.10)' },
                  },
                }}
              >
                {/* Keep logos consistent size */}
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 150, sm: 190 },
                    height: { xs: 38, sm: 46 },
                    filter: 'grayscale(0%)',
                    opacity: 0.98,
                  }}
                >
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 600px) 150px, 190px"
                    style={{
                      objectFit: 'contain',
                    }}
                  />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* FOOTER NOTE */}
        <Typography
          align="center"
          sx={{
            mt: { xs: 6, sm: 8 },
            color: 'text.secondary',
            fontSize: 14,
            opacity: 0.8,
            mx: 'auto',
          }}
        >
          Tools don’t create results on their own—but when used correctly, they provide the clarity
          required to build predictable systems.
        </Typography>
      </Container>
    </Box>
  );
}

/* Tool Card Component */
