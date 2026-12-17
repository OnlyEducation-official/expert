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
    name: 'Google Ads',
    note: 'Search • Display • YouTube',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/google_ads_logo_removebg_preview_00b94210bc.png',
  },
  {
    name: 'Meta Ads',
    note: 'Facebook • Instagram',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/meta_logo_a6125d5620.webp',
  },
  {
    name: 'LinkedIn Ads',
    note: 'B2B targeting',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/png_clipart_linkedin_linkedin_thumbnail_removebg_preview_834b024d68.png',
  },
  {
    name: 'YouTube',
    note: 'Video campaigns',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Youtube_logo_removebg_preview_c7cdab16ce.png',
  },
  {
    name: 'Google Analytics (GA4)',
    note: 'Performance tracking',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/google_analytics_logo_f98fab74ae.webp',
  },
  {
    name: 'Google Tag Manager',
    note: 'Events • conversions',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Google_Tag_Manager_logo_a773b196c9.webp',
  },
  {
    name: 'WhatsApp',
    note: 'Lead routing & follow-up',
    img: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/whatsapp_logo_removebg_preview_498d00eb36.png',
  },
];

function PlatformCard({ name, note, img }: { name: string; note: string; img: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 2.6,
        border: '2.5px solid',
        borderColor: '#E59A27',
        backgroundColor: 'background.default',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 4px 16px #E8DCCB',
        },
      }}
    >
      <Stack spacing={1} alignItems="center" textAlign="center">
        {/* Logo / image */}
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: 3,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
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
        </Box>

        {/* Title */}
        <Typography component="h3" sx={{ fontWeight: 900, fontSize: '1.05rem', color: '#2E2E2E' }}>
          {name}
        </Typography>

        {/* Subtitle */}
        <Typography component="p" sx={{ color: 'text.secondary', fontSize: 14, lineHeight: 1.6 }}>
          {note}
        </Typography>
      </Stack>
    </Box>
  );
}

export default function CampaignPlatformsSection() {
  return (
    <Box
      component="section"
      id="campaign-platforms"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#FCEFDD', // light blue
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="PLATFORMS & CHANNELS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

              '&:hover': {
                bgcolor: 'rgba(229,154,39,0.08)', // keep same bg
                border: '2px solid #E59A27',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                transform: 'translateY(-1px)', // optional polish
              },
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Platforms &amp; Channels We Use
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We choose channels based on your goal, audience, and funnel stage — not trends. Below
            are the core platforms and tools we use to plan, run, and measure campaigns.
          </Typography>
        </Stack>

        {/* Image cards */}
        <Grid container spacing={2.5}>
          {platforms.map((p) => (
            <Grid
              key={p.name}
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <PlatformCard name={p.name} note={p.note} img={p.img} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography component="span" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Note: Not every business needs every platform. We typically start with 1–2 channels,
            validate performance, then scale what works.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
