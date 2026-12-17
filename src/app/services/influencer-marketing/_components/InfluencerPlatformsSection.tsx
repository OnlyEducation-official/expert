'use client';

import Image from 'next/image';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const PLATFORMS = [
  {
    name: 'Instagram',
    use: 'Reels, Stories, Feed content',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/insta_logo_78366f5bbe.webp',
  },
  {
    name: 'YouTube',
    use: 'Reviews, Shorts, long-form videos',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Youtube_logo_removebg_preview_c7cdab16ce.png',
  },
  {
    name: 'LinkedIn',
    use: 'B2B creators & thought leadership',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/png_clipart_linkedin_linkedin_thumbnail_removebg_preview_834b024d68.png',
  },
  {
    name: 'X',
    use: 'Opinions, trends, conversations',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/x_logo_822ff578f9.webp',
  },
  {
    name: 'Regional Creators',
    use: 'Vernacular & local audiences',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_29_33e1a0f1e8.webp',
  },
];

function PlatformCard({ name, use, logo }: { name: string; use: string; logo: string }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: '16px',
        p: 3,
        border: '3px solid',
        borderColor: '#000',
        backgroundColor: '#161616',
        transition: 'all 220ms ease',
        textAlign: 'center',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
          backgroundColor: 'white',
          color: '#161616',
          '& .MuiTypography-root': {
            color: 'primary.main',
          },
        },
      }}
    >
      <Stack spacing={1.2} alignItems="center">
        <Box
          sx={{
            width: 60,
            height: 60,
            borderRadius: 3,
            backgroundColor: 'background.default',
            border: '2.5px solid black',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
          }}
        >
          <Image
            src={logo}
            alt={`${name} influencer platform`}
            width={50}
            height={50}
            style={{ objectFit: 'contain' }}
          />
        </Box>

        <Typography
          component="h3"
          sx={{
            fontWeight: 900,
            color: 'white',
          }}
        >
          {name}
        </Typography>

        <Typography
          sx={{
            fontSize: 13.5,
            lineHeight: 1.6,
            color: 'white',
          }}
        >
          {use}
        </Typography>
      </Stack>
    </Box>
  );
}
export default function InfluencerPlatformsSection() {
  return (
    <Box
      component="section"
      id="influencer-platforms"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#161616',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="PLATFORMS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '2.5px solid white',
              color: 'white',
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1.15,
              fontSize: { xs: '1.8rem', md: '2.3rem' },
              color: 'white',
            }}
          >
            Platforms We Run Influencer Campaigns On
          </Typography>

          <Typography sx={{ color: 'white', lineHeight: 1.85 }}>
            We select platforms based on where your audience already consumes content and trusts
            creator recommendations — not just where reach looks high.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={2.5}>
          {PLATFORMS.map((platform) => (
            <Grid
              component="article"
              key={platform.name}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >
              <PlatformCard name={platform.name} use={platform.use} logo={platform.logo} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Typography sx={{ color: 'white', lineHeight: 1.85 }}>
            We don’t force brands onto every platform. We start with the strongest channel, build
            consistency, and expand as campaign confidence grows.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
