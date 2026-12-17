'use client';

import { Box, Container, Grid, Stack, Typography, Button } from '@mui/material';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded';
import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded';
import CampaignRoundedIcon from '@mui/icons-material/CampaignRounded';
import SavingsRoundedIcon from '@mui/icons-material/SavingsRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import Image from 'next/image';
import Link from 'next/link';

function BenefitCell({
  title,
  description,
  // icon,
  href,
}: {
  title: string;
  description: string;
  // icon: React.ReactNode;
  href: string;
}) {
  return (
    <Stack
      spacing={1.2}
      alignItems="center"
      sx={{
        textAlign: 'center',
        px: { xs: 2.5, md: 3.5 },
        py: { xs: 3, md: 4 },
        minHeight: { xs: 'auto', md: 280 },
      }}
    >
      <Image
        src={href}
        alt={title}
        width={80}
        height={80}
        style={{
          // width: 58,
          // height: 58,
          borderRadius: 3,
          background: 'transparent',
          display: 'grid',
          placeItems: 'center',
          // backgroundColor: 'rgba(255,255,255,0.9)',
          // border: '3px solid rgba(0,0,0,1)',
        }}
      />

      <Typography sx={{ fontWeight: 900, fontSize: { xs: 16, md: 18 } }}>{title}</Typography>

      <Typography
        sx={{
          color: 'text.secondary',
          lineHeight: 1.7,
          fontSize: 14,
          maxWidth: 320,
        }}
      >
        {description}
      </Typography>
    </Stack>
  );
}

const benefits = [
  {
    title: 'Improved Organic Traffic',
    description:
      'We optimize your website to attract more relevant visitors from Google, building a steady flow of potential customers over time.',
    icon: <TrendingUpRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/improved_organic_traffic_7e09ec7e1c.png',
  },
  {
    title: 'Quality Leads',
    description:
      'By targeting high-intent keywords and improving content relevance, we help you attract users who are more likely to enquire or buy.',
    icon: <GroupsRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/quality_leads_8686b3dac1.png',
  },
  {
    title: 'Increased Keyword Rankings',
    description:
      'We continuously refine your keyword strategy to improve rankings across search results, increasing visibility for your core services.',
    icon: <EmojiEventsRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/increased_keyword_ranking_ab1a3a50ef.png',
  },
  {
    title: 'Brand Awareness',
    description:
      'Consistent visibility in search results strengthens your brand presence and helps you become a trusted name in your industry.',
    icon: <CampaignRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Brand_Awareness_f7d267fcef.png',
  },
  {
    title: 'Better ROI',
    description:
      'SEO is a long-term channel. Over time, it reduces dependence on ads and improves cost per lead through sustainable traffic growth.',
    icon: <SavingsRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Better_RO_Is_2ae8a2f87c.png',
  },
  {
    title: 'Competitive Edge',
    description:
      'With competitor insights and strategic execution, we help you outperform competitors and stay ahead in high-intent searches.',
    icon: <FactCheckRoundedIcon fontSize="large" />,
    href: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Give_You_Competitors_Edge_98e9cf660d.png',
  },
];

export default function SeoBenefitsGridSection() {
  return (
    <Box
      component="section"
      id="seo-benefits"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: '#FCEFDD', // light blue like your reference
      }}
    >
      <Container maxWidth="xl">
        {/* Title */}
        <Stack spacing={1.2} alignItems="center" sx={{ mb: { xs: 4, md: 6 } }}>
          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              textAlign: 'center',
              fontSize: { xs: '1.7rem', sm: '2rem', md: '2.25rem' },
              lineHeight: 1.2,
              maxWidth: 900,
              color: 'primary.main',
            }}
          >
            What Real-Time Benefits You Can Get By Hiring Our SEO Agency in India?
          </Typography>
        </Stack>

        {/* Grid with dividers */}
        <Box
          sx={{
            // borderRadius: 4,
            backgroundColor: 'transparent',
            overflow: 'hidden',
          }}
        >
          <Grid container>
            {benefits.map((b, idx) => (
              <Grid
                key={b.title}
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 4,
                }}
                sx={{
                  position: 'relative',
                  backgroundColor: 'transparent',
                  transition: 'background-color 220ms ease',

                  '&:hover': {
                    backgroundColor: '#ffffff',
                    zIndex: 1,
                  },
                  // outer borders to mimic the table-grid look
                  // borderTop: {
                  //   xs: idx === 0 ? '1px solid rgba(0,0,0,0.20)' : '1px solid rgba(0,0,0,0.12)',
                  //   md: idx < 3 ? '1px solid rgba(0,0,0,0.20)' : '1px solid rgba(0,0,0,0.12)',
                  // },
                  // borderBottom: { md: idx >= 3 ? '1px solid rgba(0,0,0,0.20)' : 'none' },
                  // borderLeft: {
                  //   xs: '1px solid rgba(0,0,0,0.20)',
                  //   md: idx % 3 === 0 ? '1px solid rgba(0,0,0,0.20)' : '1px solid rgba(0,0,0,0.12)',
                  // },
                  // borderRight: {
                  //   xs: '1px solid rgba(0,0,0,0.20)',
                  //   md: idx % 3 === 2 ? '1px solid rgba(0,0,0,0.20)' : '1px solid rgba(0,0,0,0.12)',
                  // },
                  // borderRight: {
                  //   xs: '1px solid rgba(0,0,0,0.20)',
                  //   md: idx < 2 || (idx > 3 && idx < 4) ? '1px solid red' : '1px solid blue',
                  // },
                  // borderLeft: {
                  //   xs: '1px solid rgba(0,0,0,0.20)',
                  //   md: idx % 3 === 0 ? '1px solid rgba(0,0,0,0.20)' : '1px solid rgba(0,0,0,0.12)',
                  // },
                  borderRight: {
                    sm: [0, 2, 4].includes(idx) ? '2.5px solid rgba(0, 0, 0, 1)' : 'none',
                    md: [0, 1, 3, 4].includes(idx) ? '2.5px solid rgba(0, 0, 0, 1)' : 'none',
                  },
                  borderBottom: {
                    sm: [0, 1, 2, 3].includes(idx) ? '2.5px solid rgba(0, 0, 0, 1)' : 'none',
                    md: [0, 1, 2].includes(idx) ? '2.5px solid rgba(0, 0, 0, 1)' : 'none',
                  },
                }}
              >
                <BenefitCell
                  title={b.title}
                  description={b.description}
                  // icon={b.icon}
                  href={b.href}
                />
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Bottom CTAs (like your screenshot) */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          justifyContent="center"
          alignItems="center"
          sx={{ mt: { xs: 4, md: 5 } }}
        >
          <Button
            variant="contained"
            size="large"
            LinkComponent={Link}
            href="/contact-us"
            sx={{
              borderRadius: 2.5,
              px: 3,
              py: 1.25,
              textTransform: 'none',
              fontWeight: 800,
            }}
          >
            Get A Free Consultation
          </Button>

          <Button
            variant="outlined"
            size="large"
            href="tel:+919090434376"
            sx={{
              borderRadius: 2.5,
              px: 3,
              py: 1.25,
              textTransform: 'none',
              fontWeight: 800,
              backgroundColor: 'rgba(255,255,255,0.7)',
            }}
          >
            (+91) 9090434376
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
