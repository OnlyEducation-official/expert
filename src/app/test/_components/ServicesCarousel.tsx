'use client';

import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';
import { ReactNode, useCallback, useMemo, useRef } from 'react';
import { Box, Button, Container, IconButton, Stack, Typography, useTheme } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import Diversity2SharpIcon from '@mui/icons-material/Diversity2Sharp';
import TabletAndroidSharpIcon from '@mui/icons-material/TabletAndroidSharp';
import TravelExploreSharpIcon from '@mui/icons-material/TravelExploreSharp';
import LanguageSharpIcon from '@mui/icons-material/LanguageSharp';
import SwipeVerticalSharpIcon from '@mui/icons-material/SwipeVerticalSharp';
import Diversity3SharpIcon from '@mui/icons-material/Diversity3Sharp';

type ServiceItem = {
  title: string;
  description: string;
  href: string;
  iconSrc: ReactNode;
};

const SERVICES: ServiceItem[] = [
  {
    title: 'APP DEVELOPMENT',
    description:
      'Ad Expert builds scalable, high-performance mobile applications designed to solve real business problems. From intuitive UI/UX to robust backend architecture, we develop apps that enhance user engagement, streamline operations, and drive measurable growth across iOS and Android platforms.',
    href: '/services/app-development',
    iconSrc: <TabletAndroidSharpIcon fontSize="large" sx={{ color: 'white' }} />,
  },
  {
    title: 'SOCIAL MEDIA ADS',
    description:
      'We create data-driven social media advertising campaigns that target the right audience with precision. Through strategic creatives, advanced audience segmentation, and performance optimization, Ad Expert helps brands increase visibility, generate qualified leads, and maximize return on ad spend.',
    href: '/services/social-media-ads',
    iconSrc: <Diversity3SharpIcon fontSize="large" sx={{ color: 'white' }} />,
  },
  {
    title: 'LOCAL SEO',
    description:
      'Ad Expert strengthens your local search presence through structured SEO strategies, Google Business optimization, and location-focused content. We help businesses rank higher in local results, attract nearby customers, and convert search traffic into real-world inquiries and sales.',
    href: '/services/local-seo',
    iconSrc: <TravelExploreSharpIcon fontSize="large" sx={{ color: 'white' }} />,
  },
  {
    title: 'WEBSITE DEVELOPMENT',
    description:
      'We design and develop fast, SEO-optimized, and conversion-focused websites using modern technologies like React and Next.js. Ad Expert ensures your website is not just visually impressive but technically sound, scalable, and built to support long-term digital growth.',
    href: '/services/web-development',
    iconSrc: <LanguageSharpIcon fontSize="large" sx={{ color: 'white' }} />,
  },
  {
    title: 'BRANDING',
    description:
      'Ad Expert crafts powerful brand identities that combine visual storytelling, strategic positioning, and consistent messaging. From logo design to content tone and brand guidelines, we build cohesive brand systems that increase recognition, credibility, and customer trust.',
    href: '/services/branding',
    iconSrc: <SwipeVerticalSharpIcon fontSize="large" sx={{ color: 'white' }} />,
  },
];

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <Box
      sx={{
        position: 'relative',
        bgcolor: '#fff',
        border: '1px solid rgba(12, 28, 74, 0.12)',
        boxShadow: '0 10px 24px rgba(12, 28, 74, 0.06)',
        p: { xs: 2.25, md: 3 },
        minHeight: { xs: 260, md: 290 },
        height: 1,
        display: 'flex',
        flexDirection: 'column',
        // ✅ prevent anything from breaking layout
        overflow: 'visible',
      }}
    >
      <Typography
        sx={{
          fontWeight: 800,
          letterSpacing: 0.5,
          color: 'primary.main',
          fontSize: { xs: 18, md: 20 },
          mb: 1.5,
        }}
      >
        {item.title}
      </Typography>

      <Typography
        sx={{
          color: 'grey.700',
          lineHeight: 1.75,
          fontSize: { xs: 14, md: 15 },
          pr: { md: 1 },
          // ✅ let text wrap properly instead of forcing cut
          overflowWrap: 'anywhere',
        }}
      >
        {item.description}
      </Typography>

      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          flex: 1,
          mt: 2,
        }}
      >
        <Button
          component={Link}
          href={item.href}
          variant="outlined"
          endIcon={<ArrowForwardIosIcon sx={{ fontSize: 14 }} />}
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 2,
            px: 2.2,
            py: 0.9,
            borderColor: 'primary.main',
            color: 'secondary.dark',
            height: 'max-content',
            width: 'max-content',
            alignSelf: 'flex-end',
            '&:hover': {
              borderColor: '#F2B705',
              backgroundColor: 'rgba(242, 183, 5, 0.08)',
            },
          }}
        >
          Know More
        </Button>
      </Box>

      {/* Icon badge bottom-left */}
      <Box
        sx={{
          position: 'absolute',
          left: { xs: 18, md: 22 },
          bottom: { xs: -26, md: -28 },
          width: { xs: 74, md: 78 },
          height: { xs: 74, md: 78 },
          bgcolor: 'primary.main',
          borderRadius: 1.6,
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 12px 28px rgba(11, 29, 74, 0.22)',
          // ✅ this was causing weird clipping in some browsers
          overflow: 'hidden',
          zIndex: 2,
          '&::before': {
            content: '""',
            position: 'absolute',
            right: -3,
            top: 5,
            borderRadius: 100,
            height: 'calc(100% - 5px)',
            width: 3,
            bgcolor: 'secondary.dark',
          },
        }}
      >
        <Box sx={{ position: 'relative', width: 40, height: 40 }}>{item.iconSrc}</Box>
      </Box>
    </Box>
  );
}

export default function ServicesCarousel() {
  const theme = useTheme();

  const autoplay = useRef(
    Autoplay({ delay: 40000, stopOnInteraction: false }, (emblaRoot) => emblaRoot.parentElement),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
    },
    [autoplay.current],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // ✅ keep your same responsiveness (xs 1, sm 2, lg 3)
  const slideBasis = useMemo(
    () => ({
      xs: '100%',
      sm: '50%',
      lg: '33.333%',
    }),
    [],
  );

  const gap = 24;

  return (
    <Box
      sx={{
        py: { xs: 6, md: 8 },
        background: 'linear-gradient(180deg, #FBF7EF 0%, #F8F2E6 100%)',
      }}
    >
      <Container>
        {/* Heading */}
        <Stack spacing={1.2} alignItems="center" sx={{ mb: { xs: 4, md: 5 } }}>
          <Typography
            sx={{
              fontWeight: 900,
              letterSpacing: 1,
              color: 'secondary.dark',
              fontSize: { xs: 28, md: 38 },
            }}
          >
            OUR{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              SERVICES
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 860,
              textAlign: 'center',
              lineHeight: 1.9,
              fontSize: { xs: 14, md: 16 },
              px: 2,
            }}
          >
            We help growth-focused businesses scale through performance marketing, SEO, and
            high-converting website development. Our strategies are data-driven and optimized for
            what truly matters — conversions, cost efficiency, and ROI.{' '}
          </Typography>
        </Stack>

        {/* Carousel + arrows wrapper */}
        <Box
          sx={{
            position: 'relative',
            px: { xs: 0, md: 7 },
          }}
        >
          {/* Left arrow */}
          <IconButton
            onClick={scrollPrev}
            aria-label="Previous"
            sx={{
              position: 'absolute',
              left: { xs: -6, md: 6 },
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              bgcolor: '#fff',
              border: '1px solid rgba(11, 29, 74, 0.28)',
              color: '#161616',
              boxShadow: '0 10px 20px rgba(11, 29, 74, 0.10)',
              '&:hover': { bgcolor: '#fff' },
              zIndex: 10,
            }}
          >
            <ChevronLeftIcon />
          </IconButton>

          {/* Right arrow */}
          <IconButton
            onClick={scrollNext}
            aria-label="Next"
            sx={{
              position: 'absolute',
              right: { xs: -6, md: 6 },
              top: '50%',
              transform: 'translateY(-50%)',
              width: 46,
              height: 46,
              bgcolor: '#fff',
              border: '1px solid rgba(11, 29, 74, 0.28)',
              color: '#161616',
              boxShadow: '0 10px 20px rgba(11, 29, 74, 0.10)',
              '&:hover': { bgcolor: '#fff' },
              zIndex: 10,
            }}
          >
            <ChevronRightIcon />
          </IconButton>

          {/* Embla viewport */}
          <Box
            ref={emblaRef}
            sx={{
              overflow: 'hidden', // keep horizontal hidden
              // ✅ IMPORTANT: allow bottom space for the icon badge so cards don't look "cut"
              pb: { xs: 6, sm: 6, lg: 7 },
            }}
          >
            {/* Track */}
            <Box
              sx={{
                display: 'flex',
                mx: `-${gap / 2}px`,
                alignItems: 'stretch',
              }}
            >
              {SERVICES.map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    flex: '0 0 auto',
                    flexBasis: slideBasis,
                    px: `${gap / 2}px`,
                    display: 'flex',
                  }}
                >
                  <ServiceCard item={item} />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
