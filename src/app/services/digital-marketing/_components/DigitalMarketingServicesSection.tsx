'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';

import { alpha, useTheme } from '@mui/material/styles';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';

// Helper style for SEO text
const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const services = [
  {
    i: 0,
    title: 'Search Engine Marketing (SEM)',
    desc: 'Paid advertising on Google to capture high-intent users actively searching for your products or services.',
    points: ['Google Search Ads', 'Display & YouTube Ads', 'Keyword & bid optimization'],
  },
  {
    i: 1,
    title: 'Social Media Advertising',
    desc: 'Performance-driven ads across Meta platforms designed to generate leads, sales, and brand demand.',
    points: [
      'Facebook & Instagram Ads',
      'Audience targeting & retargeting',
      'Creative testing & scaling',
    ],
  },
  {
    i: 2,
    title: 'Performance Marketing',
    desc: 'Data-backed campaigns focused strictly on ROI, CPA, and revenue—not vanity metrics.',
    points: ['Conversion tracking', 'Funnel optimization', 'ROAS & CPL monitoring'],
  },
  {
    i: 3,
    title: 'Content Marketing',
    desc: 'Strategic content that supports SEO, social media, and paid campaigns while building authority.',
    points: ['Content planning', 'Blogs & landing content', 'Campaign creatives'],
  },
  {
    i: 4,
    title: 'Landing Page Optimization',
    desc: 'High-converting landing pages designed to turn traffic into leads and customers.',
    points: ['UX-focused layouts', 'Speed & mobile optimization', 'Conversion rate improvement'],
  },
  {
    i: 5,
    title: 'Analytics & Conversion Tracking',
    desc: 'End-to-end tracking setup so every decision is driven by real, accurate data.',
    points: ['GA4 & Google Tag Manager', 'Event & goal tracking', 'Performance reporting'],
  },
];

export default function DigitalMarketingServicesSection() {
  const theme = useTheme();
  return (
    <Box
      id="digital-marketing-services"
      component="section"
      sx={{
        py: { xs: 8, md: 12 }, // More breathing room
        scrollMarginTop: 96,
        // background: `linear-gradient(180deg, ${alpha(theme.palette.background.default, 1)} 0%, ${alpha(theme.palette.primary.main, 0.03)} 100%)`,
        bgcolor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* HEADER SECTION */}
        <Stack spacing={1.2} sx={{ maxWidth: 820, mb: { xs: 3, sm: 4 } }}>
          <Chip
            label="Our Expertise"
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
            variant="h2"
            sx={{
              fontWeight: 800,
              fontSize: { xs: 28, sm: 36, md: 42 },
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              color: '#161616',
            }}
          >
            Growth-Driven Marketing Services
          </Typography>

          <Typography
            component="p"
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 16, sm: 18 },
              lineHeight: 1.6,
            }}
          >
            Digital marketing is a system, not a silo. We combine performance services to attract,
            convert, and scale revenue efficiently.
          </Typography>
        </Stack>

        {/* SERVICES GRID */}
        <Grid container spacing={3}>
          {services.map((service) => (
            <Grid
              size={{
                xs: 12,
                sm: 6,
                lg: 4,
              }}
              key={service.i}
              sx={{ display: 'flex' }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  p: 4,
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  transition: 'all 0.3s ease-in-out',
                  position: 'relative',
                  overflow: 'hidden',
                  // cursor: 'pointer',
                  // Hover Effects
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-6px)',
                    boxShadow: `0 12px 24px -10px ${alpha(theme.palette.primary.main, 0.2)}`,
                    '& .icon-box': {
                      bgcolor: 'primary.main',
                      color: 'common.white',
                    },
                    '& .learn-more': {
                      color: 'primary.main',
                      transform: 'translateX(4px)',
                    },
                  },
                }}
              >
                {/* Icon Container */}
                {/* <Box
                  className="icon-box"
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: alpha(theme.palette.primary.main, 0.1),
                    color: "primary.main",
                    mb: 3,
                    transition: "all 0.3s ease",
                  }}
                >
                  {service.icon}
                </Box> */}

                <Typography component="h3" variant="h6" sx={{ fontWeight: 800, mb: 1.5 }}>
                  {service.title}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7, flexGrow: 1 }}
                >
                  {service.desc}
                </Typography>

                {/* Feature List */}
                <Stack spacing={1.5} sx={{ mb: 3 }}>
                  {service.points.map((p) => (
                    <Stack direction="row" alignItems="center" spacing={1.5} key={p}>
                      <CheckCircleOutlineRoundedIcon
                        sx={{ fontSize: 16, color: 'primary.main', opacity: 0.8 }}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 500, fontSize: 13.5 }}>
                        {p}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Hidden SEO Text */}
        <Box sx={visuallyHidden}>
          Digital marketing services include Google Ads, Meta Ads, performance marketing, social
          media advertising, content marketing, landing page optimization, analytics, conversion
          tracking, and ROI-driven campaign management.
        </Box>
      </Container>
    </Box>
  );
}
