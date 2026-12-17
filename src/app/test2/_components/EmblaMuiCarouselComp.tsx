'use client';

import React, { ReactNode, useEffect, useMemo, useState, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import {
  Box,
  Container,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import Link from 'next/link';
import HightTextReuasble, { THighlight } from './HightTextReuasble';

export type CarouselItem = {
  title: THighlight[];
  description: THighlight[];
  buttonLabel: string;
  href: string;
};

// const items: CarouselItem[] = [
//   {
//     title: (
//       <Typography variant="subtitle1" fontWeight="700" sx={{ color: 'primary.main' }}>
//         <Box component="span" sx={{ color: 'secondary.dark' }}>
//           Digital
//         </Box>{' '}
//         Marketing
//       </Typography>
//     ),
//     description:
//       'Grow your brand visibility and reach new audiences with data-driven campaigns, Grow your brand visibility and reach new audiences with data-driven campaigns.',
//     buttonLabel: 'Learn More',
//   },
//   {
//     title: (
//       <Typography variant="subtitle1" fontWeight="700" sx={{ color: 'primary.main' }}>
//         <Box component="span" sx={{ color: 'secondary.dark' }}>
//           Digital
//         </Box>{' '}
//         Marketing
//       </Typography>
//     ),
//     description:
//       'Grow your brand visibility and reach new audiences with data-driven campaigns, Grow your brand visibility and reach new audiences with data-driven campaigns.',
//     buttonLabel: 'Learn More',
//   },
//   {
//     title: (
//       <Typography variant="subtitle1" fontWeight="700" sx={{ color: 'primary.main' }}>
//         <Box component="span" sx={{ color: 'secondary.dark' }}>
//           Digital
//         </Box>{' '}
//         Marketing
//       </Typography>
//     ),
//     description:
//       'Grow your brand visibility and reach new audiences with data-driven campaigns, Grow your brand visibility and reach new audiences with data-driven campaigns.',
//     buttonLabel: 'Learn More',
//   },
//   {
//     title: (
//       <Typography variant="subtitle1" fontWeight="700" sx={{ color: 'primary.main' }}>
//         <Box component="span" sx={{ color: 'secondary.dark' }}>
//           Digital
//         </Box>{' '}
//         Marketing
//       </Typography>
//     ),
//     description:
//       'Grow your brand visibility and reach new audiences with data-driven campaigns, Grow your brand visibility and reach new audiences with data-driven campaigns.',
//     buttonLabel: 'Learn More',
//   },
//   {
//     title: (
//       <Typography variant="subtitle1" fontWeight="700" sx={{ color: 'primary.main' }}>
//         <Box component="span" sx={{ color: 'secondary.dark' }}>
//           Digital
//         </Box>{' '}
//         Marketing
//       </Typography>
//     ),
//     description:
//       'Grow your brand visibility and reach new audiences with data-driven campaigns, Grow your brand visibility and reach new audiences with data-driven campaigns.',
//     buttonLabel: 'Learn More',
//   },
// ];

export interface emblaCarouselProps {
  cards: CarouselItem[];
  title: THighlight[];
}
export default function EmblaMuiCarouselComp({ cards, title }: emblaCarouselProps) {
  const theme = useTheme();

  // SSR-safe media queries
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'), { noSsr: false });
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'), { noSsr: false });

  // Mounted guard to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Calculate slides per view
  const slidesPerView = useMemo(() => {
    if (!mounted) return 1;
    if (isMdUp) return 3;
    if (isSmUp) return 2;
    return 1;
  }, [isSmUp, isMdUp, mounted]);

  const slideBasis = `${100 / slidesPerView}%`;

  // Embla Autoplay plugin
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
      }),
    [],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [autoplay]);

  // Pagination state
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onInit = useCallback((api: typeof emblaApi) => {
    if (!api) return;
    setScrollSnaps(api.scrollSnapList());
  }, []);

  const onSelect = useCallback((api: typeof emblaApi) => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('reInit', onInit);
      emblaApi.off('reInit', onSelect);
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onInit, onSelect]);

  const scrollTo = useCallback(
    (index: number) => {
      if (!emblaApi) return;
      emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  // Pause autoplay on hover
  const handleMouseEnter = () => autoplay.stop();
  const handleMouseLeave = () => autoplay.play();

  return (
    <Box py={6} sx={{ bgcolor: 'grey.200' }}>
      <Container maxWidth="lg">
        {/* Embla Viewport */}
        <Typography
          variant="h4"
          align="center"
          fontWeight={700}
          mb={6}
          sx={{ color: 'secondary.dark' }}
        >
          {/* {titles.error}{' '}
          <Typography
            component="span"
            color="warning.main"
            fontWeight={700}
            sx={{ color: 'primary.main' }}
          >
            {titles.primary}
          </Typography> */}
          <HightTextReuasble parts={title} />
        </Typography>
        <Box
          ref={emblaRef}
          sx={{ overflow: 'hidden' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Slides wrapper */}
          <Box display="flex">
            {cards.map((item, index) => (
              <Box
                key={index}
                sx={{
                  flex: `0 0 ${slideBasis}`,
                  minWidth: 0,
                  p: 1.5,
                }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderRadius: 1,
                    rowGap: 2,
                    paddingInline: 3,
                    paddingBlock: 2,
                  }}
                  elevation={3}
                >
                  <CardContent sx={{ padding: 0 }}>
                    {/* <Typography variant="subtitle1" fontWeight="700"> */}
                    {/* {item.title} */}
                    {/* </Typography> */}
                    <Typography variant="body2" color="primary.main" fontWeight={600}>
                      <HightTextReuasble parts={item.title} />
                    </Typography>
                    <Typography
                      variant="body2"
                      color="grey.700"
                      fontWeight={600}
                      marginBlockStart={2}
                    >
                      <HightTextReuasble parts={item.description} />
                    </Typography>
                  </CardContent>

                  <CardActions
                    sx={{
                      p: 0,
                    }}
                  >
                    <Button
                      variant="text"
                      component={Link}
                      href={item.href}
                      sx={{
                        width: 'fit-content',
                        display: 'inline-flex',
                        alignItems: 'center',
                        // gap: '6px',

                        '& .caraouselRighticon': {
                          transition: 'transform 220ms ease',
                          display: 'inline-flex',
                        },

                        '&:hover': {
                          bgcolor: 'transparent',
                        },

                        '&:hover .caraouselRighticon': {
                          transform: 'rotate(-35deg)',
                        },
                      }}
                    >
                      {item.buttonLabel}
                      <ArrowRightAltIcon className="caraouselRighticon" />
                    </Button>
                  </CardActions>
                </Card>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Pagination Dots */}
        <Box display="flex" justifyContent="center" alignItems="center" gap={1} mt={3}>
          {scrollSnaps.map((_, index) => (
            <Box
              key={index}
              onClick={() => scrollTo(index)}
              sx={{
                width: selectedIndex === index ? 24 : 8,
                height: 8,
                borderRadius: 4,
                bgcolor: selectedIndex === index ? 'secondary.dark' : 'primary.main',
                cursor: 'pointer',
                transition: 'all 300ms ease',
                '&:hover': {
                  bgcolor: selectedIndex === index ? 'primary.main' : 'grey.400',
                },
              }}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
