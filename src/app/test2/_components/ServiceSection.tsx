'use client';

import { Container, Grid, Stack, Typography, Box, Button, IconButton } from '@mui/material';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { v4 as uuidv4 } from 'uuid';
import Link from 'next/link';

const SERVICES: Service[] = [
  {
    title: 'SEO Optimization',
    description:
      'Improve search rankings and increase organic traffic with advanced SEO strategies and data-driven insights.',
    icon: '/icons/seo.png',
    cta: 'Learn More',
  },
  {
    title: 'PPC Advertising',
    description:
      'Target the right audience using high-converting Google Ads and paid marketing campaigns.',
    icon: '/icons/ppc.png',
    cta: 'Explore',
  },
  {
    title: 'Social Media Marketing',
    description: 'Grow your brand visibility and engagement with powerful social media strategies.',
    icon: '/icons/social.png',
    cta: 'Get Started',
  },
  {
    title: 'Social Media Marketing',
    description: 'Grow your brand visibility and engagement with powerful social media strategies.',
    icon: '/icons/social.png',
    cta: 'Get Started',
  },
  {
    title: 'Social Media Marketing',
    description: 'Grow your brand visibility and engagement with powerful social media strategies.',
    icon: '/icons/social.png',
    cta: 'Get Started',
  },
  {
    title: 'Social Media Marketing',
    description: 'Grow your brand visibility and engagement with powerful social media strategies.',
    icon: '/icons/social.png',
    cta: 'Get Started',
  },
  {
    title: 'Social Media Marketing',
    description: 'Grow your brand visibility and engagement with powerful social media strategies.',
    icon: '/icons/social.png',
    cta: 'Get Started',
  },
];

export type Service = {
  title: string;
  description: string;
  icon: string; // image path
  cta?: string;
};

function ServiceCard({ service, idx }: { service: Service; idx: number }) {
  return (
    <Box
      sx={{
        p: { xs: 3, md: 5 },
        borderRadius: 0.5,
        bgcolor: '#2E2E2E',
        border: '1px solid rgba(12, 28, 74, 0.08)',
        transition: 'all 0.35s ease',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        boxShadow: '0 10px 25px rgba(12, 28, 74, 0.05)',
        gap: 3,
      }}
    >
      <Stack spacing={2}>
        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: { xs: 18, md: 20 },
            color: 'common.white',
          }}
        >
          {service.title}
        </Typography>

        {/* Description */}
        <Typography
          sx={{
            color: 'common.white',
            fontSize: { xs: 14, md: 15 },
            lineHeight: 1.8,
          }}
        >
          {service.description}
        </Typography>
      </Stack>

      {/* CTA */}
      {service.cta && (
        <Button
          component={Link}
          href="#"
          disableRipple
          sx={{
            color: '#AF6300',
            // mt: 3,
            alignSelf: 'center',
            fontWeight: 800,
            textTransform: 'none',
            // bgcolor: '#AF6300',
            bgcolor: 'transparent',
            paddingInline: 2.8,

            paddingBlock: 1,
            borderRadius: 3,
            transition: 'color 0.25s ease',
            '&:hover': {
              color: 'common.white',
            },
          }}
        >
          {service.cta}
        </Button>
      )}
    </Box>
  );
}

export default function ServiceSection() {
  // ✅ Autoplay instance
  const autoplay = useRef(Autoplay({ delay: 2000, stopOnInteraction: false }));

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
    },
    [autoplay.current],
  );

  // ✅ Required state
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // ✅ Navigation
  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  // ✅ Sync embla state
  const onSelect = useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <Stack spacing={3} alignItems="center">
          <Typography
            sx={{
              fontSize: { xs: 28, md: 40 },
              fontWeight: 900,
              textAlign: 'center',
            }}
          >
            Our{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              Services
            </Box>
          </Typography>

          {/* Carousel */}
          <Box sx={{ position: 'relative', width: '100%' }}>
            <Box ref={emblaRef} sx={{ overflow: 'hidden', pt: 6 }}>
              <Box sx={{ display: 'flex', ml: { xs: '-16px', md: '-24px' } }}>
                {SERVICES.map((service: Service, idx) => (
                  <Box
                    key={uuidv4()} // ✅ stable key (NOT uuid)
                    sx={{
                      flex: {
                        xs: '0 0 100%',
                        sm: '0 0 50%',
                        md: '0 0 33.333%',
                      },
                      pl: { xs: '16px', md: '24px' },
                    }}
                  >
                    <ServiceCard service={service} idx={idx} />
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Arrows */}
            <IconButton
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              sx={{
                position: 'absolute',
                top: '50%',
                left: -20,
                transform: 'translateY(-50%)',
                bgcolor: '#fff',
                boxShadow: 3,
              }}
            >
              <ArrowBackIosNewIcon fontSize="small" />
            </IconButton>

            <IconButton
              onClick={scrollNext}
              disabled={!canScrollNext}
              sx={{
                position: 'absolute',
                top: '50%',
                right: -20,
                transform: 'translateY(-50%)',
                bgcolor: '#fff',
                boxShadow: 3,
              }}
            >
              <ArrowForwardIosIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Dots */}
          <Stack direction="row" spacing={1}>
            {emblaApi?.scrollSnapList().map((_, index) => (
              <Box
                key={uuidv4()}
                onClick={() => emblaApi?.scrollTo(index)}
                sx={{
                  width: selectedIndex === index ? 18 : 10,
                  height: 10,
                  borderRadius: 5,
                  bgcolor: selectedIndex === index ? 'primary.main' : 'grey.400',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
