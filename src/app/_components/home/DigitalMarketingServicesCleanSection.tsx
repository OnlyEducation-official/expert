'use client';

import { Box, Container, Grid, Stack, Typography, Button, Chip } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Image from 'next/image';
import Link from 'next/link';

type ServiceItem = {
  title: string;
  desc: string;
  keywords: string[];
  image: string;
  alt: string;
};

const services: ServiceItem[] = [
  {
    title: 'Performance Marketing (Google Ads & Meta Ads)',
    desc: 'ROI-focused paid advertising to generate qualified leads and sales using funnel strategy, targeting, and continuous optimization.',
    keywords: ['Google Ads', 'Meta Ads', 'Lead Generation', 'ROAS'],
    image: '/send/performanceMarketing2.webp',
    alt: 'Performance Marketing',
  },
  {
    title: 'Search Engine Optimization (SEO Services)',
    desc: 'Technical SEO + content strategy to improve rankings, organic traffic, and long-term visibility for high-intent searches.',
    keywords: ['Technical SEO', 'On-Page SEO', 'Local SEO', 'Organic Traffic'],
    image: '/send/seo2.webp',
    alt: 'Search Engine Optimization',
  },
  {
    title: 'Social Media Marketing & Content Strategy',
    desc: 'Consistent content planning and platform execution to build trust, engagement, and demand—beyond random posting.',
    keywords: ['Content Strategy', 'Reels', 'Brand Growth', 'Engagement'],
    image: '/send/SocialMediaMarketing.webp',
    alt: 'Social Media Marketing',
  },
  {
    title: 'Landing Pages & Conversion Rate Optimization',
    desc: 'High-converting landing pages that turn clicks into inquiries, bookings, and purchases—improving conversion rate and CPL.',
    keywords: ['Landing Pages', 'CRO', 'Conversion Rate', 'Cost Per Lead'],
    image: '/send/landingPages2.webp',
    alt: 'Landing Pages',
  },
  {
    title: 'Retargeting & Remarketing Campaigns',
    desc: 'Convert warm audiences with structured retargeting across Meta and Google—reducing CPA and improving conversion efficiency.',
    keywords: ['Retargeting', 'Remarketing', 'CPA', 'Conversions'],
    image: '/send/retargeting2.webp',
    alt: 'Retargeting',
  },
  {
    title: 'Tracking, Analytics & Reporting (GA4 + GTM)',
    desc: 'Accurate conversion tracking and dashboards so you know what’s working and where ROI is coming from.',
    keywords: ['GA4', 'Google Tag Manager', 'Conversion Tracking', 'Reporting'],
    image: '/send/tracking2.webp',
    alt: 'Tracking',
  },
];

export default function DigitalMarketingServicesCleanSection() {
  return (
    <Box
      id="digital-marketing-services"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.6} sx={{ maxWidth: 920, mb: { xs: 3, sm: 4 } }}>
          <Chip
            label="Digital Marketing Services"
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
            sx={{
              fontWeight: 950,
              fontSize: { xs: 26, sm: 34, md: 40 },
              letterSpacing: '-0.02em',
              lineHeight: 1.12,
            }}
          >
            Different Digital Marketing Services We Offer
          </Typography>

          <Typography
            component="p"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.9,
              maxWidth: 860,
            }}
          >
            We provide end-to-end digital marketing services designed to increase visibility,
            improve conversions, and drive measurable ROI. From performance marketing and SEO
            services to landing pages and conversion tracking—everything is built as a system, not a
            checklist.
          </Typography>
        </Stack>

        {/* Clean list grid (readable, non-card feel) */}
        <Grid container sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
          {services.map((s, index) => (
            <Grid
              key={s.title}
              size={{
                xs: 12,
                sm: 6,
                lg: 4,
              }}
              sx={{
                p: { xs: 2.5, md: 3 },
                borderBottom: '1px solid',
                borderColor: 'divider',
                // override for lg (3 cols)
                ...(index % 3 === 0
                  ? { borderLeft: { lg: 'none' } }
                  : { borderLeft: { lg: '1px solid' } }),
              }}
            >
              <Stack spacing={0.9}>
                <Box sx={{ width: 1, aspectRatio: '16/9', borderRadius: 2, position: 'relative' }}>
                  <Image src={s.image} alt={s.title} fill style={{ objectFit: 'contain' }} />
                </Box>
                <Typography component="h3" sx={{ fontWeight: 950, fontSize: 18, lineHeight: 1.25 }}>
                  {s.title}
                </Typography>

                {/* <Typography sx={{ color: 'text.secondary', fontSize: 15, lineHeight: 1.9 }}>
                  {s.desc}
                </Typography> */}
                <Typography sx={{ fontSize: 13.5, color: 'rgba(0,0,0,0.55)', lineHeight: 1.8 }}>
                  <strong>Keywords:</strong> {s.keywords.join(' • ')}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ mt: { xs: 4, sm: 5 } }}>
          <Button
            size="large"
            variant="contained"
            // href="#contact"
            LinkComponent={Link}
            href="/contact-us"
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              py: 1.15,
              px: 3,
              width: { xs: '100%', sm: 'auto' },
            }}
          >
            Get Free Consultation
          </Button>

          <Button
            size="large"
            variant="outlined"
            component={Link}
            href="/services/digital-marketing?to=how-we-engineer-your-growth"
            sx={{
              textTransform: 'none',
              fontWeight: 900,
              borderRadius: 2,
              py: 1.15,
              px: 3,
              width: { xs: '100%', sm: 'auto' },
            }}
          >
            See our process
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
