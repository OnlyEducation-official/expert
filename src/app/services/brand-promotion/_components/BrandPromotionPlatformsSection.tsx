'use client';

import Image from 'next/image';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const platforms = [
  {
    name: 'Instagram',
    note: 'Reels • Stories • Posts',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/insta_logo_78366f5bbe.webp',
  },
  {
    name: 'Facebook',
    note: 'Community • Reach',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/facebook_logo_cabe973c60.webp',
  },
  {
    name: 'YouTube',
    note: 'Long + Shorts',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Youtube_logo_removebg_preview_c7cdab16ce.png',
  },
  {
    name: 'Google Ads',
    note: 'Search • Display',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/google_ads_logo_removebg_preview_00b94210bc.png',
  },
  {
    name: 'LinkedIn',
    note: 'B2B visibility',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/png_clipart_linkedin_linkedin_thumbnail_removebg_preview_834b024d68.png',
  },
  {
    name: 'Google Maps',
    note: 'Local discovery',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/gmap_logo_742fad203b.webp',
  },
];

function PlatformCard({ name, note, img }: { name: string; note: string; img: string }) {
  return (
    <Box
      component="article"
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 2.6,
        border: '3px solid',
        borderColor: '#000',
        backgroundColor: '#161616',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          backgroundColor: 'background.default',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
          '& .MuiTypography-root': {
            color: 'primary.main',
          },
        },
      }}
    >
      <Stack spacing={1.6} alignItems="center" textAlign="center">
        {/* Logo / image */}
        <Box
          component="figure"
          sx={{
            width: 64,
            height: 64,
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '2.5px solid',
            borderColor: '#000',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}
        >
          <Image
            src={img}
            alt={`${name} logo`}
            width={44}
            height={44}
            style={{ objectFit: 'contain' }}
          />
          {/* Optional but excellent for SEO */}
          <Box
            component="figcaption"
            sx={{
              position: 'absolute',
              // width: 1,
              height: 1,
              overflow: 'hidden',
              clip: 'rect(0 0 0 0)',
            }}
          >
            {name}
          </Box>
        </Box>

        {/* Title */}
        <Typography
          component="h3"
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: '1.05rem',
            color: 'white',
          }}
        >
          {name}
        </Typography>

        {/* Subtitle */}
        <Typography component="p" sx={{ color: 'white', fontSize: 14, lineHeight: 1.6 }}>
          {note}
        </Typography>
      </Stack>
    </Box>
  );
}

export default function BrandPromotionPlatformsSection() {
  return (
    <Box
      component="section"
      id="campaign-platforms"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'primary.main',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, width: { xs: '100%', md: 850, lg: 890 } }}>
          <Chip
            label="PLATFORMS & CHANNELS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '2px solid white',
              color: 'white',
              paddingInline: 1,
              paddingBlock: 1.8,
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                bgcolor: 'rgba(229,154,39, 0.34)', // keep same bg
                border: '2px solid white',
                transform: 'translateY(-3px)', // optional polish
                transition: 'all 220ms ease',
              },
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: '#fff',
            }}
          >
            Platforms &amp; Channels We Use
          </Typography>

          <Typography
            component="p"
            sx={{
              // display: 'flex',
              // flexDirection: 'column',
              lineHeight: 1.85,
              color: '#fff',
              width: 'fit-content',
              // wordBreak: 'break-word',
            }}
          >
            <Typography
              component="strong"
              sx={{
                fontWeight: 900,
                // color: '#ff8787',
                color: '#E59A27',
                opacity: 0.9,
                fontStretch: 'expanded',
                fontStyle: 'italic',
                fontSize: { xs: '1.15rem', md: '1.125rem' },
                wordBreak: 'break-word',
              }}
            >
              We choose channels based on your goal, audience, and funnel stage — not trends.
            </Typography>
            Below are the core platforms and tools we use to plan, run, and measure campaigns.
          </Typography>
        </Stack>

        {/* Image cards */}
        <Grid container spacing={2.5}>
          {platforms.map((p) => (
            <Grid
              component="article"
              key={p.name}
              size={{
                xs: 12,
                sm: 6,
                lg: 4,
              }}
            >
              <PlatformCard name={p.name} note={p.note} img={p.img} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 } }}>
          <Typography sx={{ color: '#fff', lineHeight: 1.85 }}>
            Note: Not every business needs every platform. We typically start with 1–2 channels,
            validate performance, then scale what works.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
