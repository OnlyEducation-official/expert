import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import React, { ReactNode } from 'react';
import CheckCircleOutlineTwoToneIcon from '@mui/icons-material/CheckCircleOutlineTwoTone';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Image from 'next/image';

type TDigiMarkServiceData = {
  uid: string;
  src: string;
  title: React.ReactNode;
  description: string;
};

const digiMarkServiceData: TDigiMarkServiceData[] = [
  {
    uid: 'ds1',
    src: '/image/digitalMarketingImg.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Performance Marketing &
        <Box component="br" />
        Revenue Growth
      </Typography>
    ),
    description:
      'A full-funnel performance strategy combining paid media, SEO, and analytics to consistently generate qualified leads and scalable revenue.',
  },
  {
    uid: 'ds2',
    src: '/image/smmImg.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Social Media Strategy &
        <Box component="br" />
        Brand Authority
      </Typography>
    ),
    description:
      'Strategic social campaigns designed to attract high-intent audiences, build brand credibility, and convert engagement into measurable business results.',
  },
  {
    uid: 'ds3',
    src: '/image/seoImg.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Search Engine Optimization &
        <Box component="br" />
        Organic Acquisition
      </Typography>
    ),
    description:
      'Technical SEO, authority building, and intent-driven content strategies that improve rankings, drive organic traffic, and reduce paid ad dependency.',
  },
  {
    uid: 'ds4',
    src: '/image/googleAds.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Google Ads &
        <Box component="br" />
        Conversion Optimization
      </Typography>
    ),
    description:
      'Precision-targeted PPC campaigns optimized for conversions, cost efficiency, and maximum return on ad spend — not vanity clicks.',
  },
  {
    uid: 'ds5',
    src: '/image/smoImg.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Social Media Optimization &
        <Box component="br" />
        Positioning
      </Typography>
    ),
    description:
      'Profile positioning, strategic content frameworks, and performance creatives designed to strengthen brand perception and long-term trust.',
  },
  {
    uid: 'ds6',
    src: '/image/contentImg.webp',
    title: (
      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Content Marketing &
        <Box component="br" />
        Conversion Strategy
      </Typography>
    ),
    description:
      'Conversion-focused content engineered to educate prospects, nurture trust, and move audiences strategically through the buying journey.',
  },
];

function CardDigiServiceComp({
  title,
  img,
  description,
}: {
  title: ReactNode;
  img: string;
  description: string;
}) {
  return (
    <Stack sx={{ gap: 3, paddingInline: 4, paddingBlock: 5 }}>
      {/* <Icon path={mdiHandshakeOutline} size={3} color="#6bb02a" /> */}
      {/* {icon} */}
      <Box sx={{ aspectRatio: '1 / 1', width: 72, position: 'relative' }}>
        <Image src={img} alt="img222" fill style={{ objectFit: 'contain' }} />
      </Box>

      {title}
      {/* <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, letterSpacing: 0.1, lineHeight: 1.25, wordSpacing: 1 }}
      >
        Custom Web &
        <Box component="br" />
        Mobile App Development
      </Typography> */}
      <Typography variant="body2">
        {/* Scalable, secure, and user-centric solutions crafted to fit your business goals—built for
        performance, innovation, and growth. */}
        {description}
      </Typography>
      {/* Right  arrow text */}
      <Box sx={{ width: 'max-content', display: 'flex', alignItems: 'center' }}>
        Get Started
        <ArrowRightAltIcon sx={{ marginInlineStart: 0.35 }} />{' '}
      </Box>
    </Stack>
  );
}

export default function DigitalSubService() {
  return (
    <Box sx={{ bgcolor: '#f7f7f7', paddingBlock: 8 }}>
      <Container maxWidth="lg">
        <Typography
          component="p"
          variant="caption"
          sx={{ fontWeight: 700, color: 'grey.700', marginBlockEnd: 1 }}
        >
          Performance-Driven Digital Growth
        </Typography>
        {/* <CardDigiServiceComp /> */}
        <Grid container spacing={{ xs: 4, md: 4, lg: 6 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
              Our Proven Systems Help You Acquire, Convert, and Scale —{' '}
              <Box
                component="span"
                sx={{ textDecoration: 'underline', textDecorationColor: '#C77A0E' }}
              >
                Predictably
              </Box>
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="caption">
              We combine data intelligence, performance marketing, and conversion-focused technology
              to help ambitious brands generate consistent leads and revenue. Every strategy is
              engineered around measurable outcomes — lower acquisition costs, higher conversion
              rates, and scalable growth systems.
            </Typography>

            <Grid container spacing={2} sx={{ marginBlockStart: 4 }}>
              {[
                'Lower Customer Acquisition Cost (CAC)',
                'Increase Qualified Lead Volume',
                'Improve Conversion Rates',
                'Build Scalable Marketing Systems',
                'Track ROI With Full Transparency',
                'Create Long-Term Brand Authority',
              ].map((str) => (
                <Grid
                  key={str}
                  size={{ xs: 12, sm: 6, md: 6 }}
                  sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                >
                  <CheckCircleOutlineTwoToneIcon sx={{ color: 'success.main' }} />
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    {str}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
        <Grid container spacing={2} sx={{ marginBlockStart: 6 }}>
          {digiMarkServiceData.map((ele, i) => (
            <Grid
              size={{ xs: 12, sm: 6, md: 4 }}
              key={ele.uid}
              sx={{
                transition: 'box-shadow 0.6s ease',
                boxShadow: { xs: '0 5px 83px #2828281f', md: 'none' },
                '&:hover': { boxShadow: '0 5px 83px #2828281f' },
              }}
            >
              <CardDigiServiceComp img={ele.src} title={ele.title} description={ele.description} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
