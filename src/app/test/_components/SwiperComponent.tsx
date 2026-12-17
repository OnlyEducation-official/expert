'use client';

import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Box, Container, Grid, IconButton, Stack, Typography } from '@mui/material';
import { useCallback, useRef } from 'react';
import Image from 'next/image';
import EastIcon from '@mui/icons-material/East';
import WestIcon from '@mui/icons-material/West';
import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';

type TAboutData = {
  imgSrc: string;
  title: string;
  description: THighlight[];
};

const aboutData: TAboutData[] = [
  {
    imgSrc: '/image/image1.webp',
    title: 'Who We Are',
    description: [
      { text: 'We are a results-driven ' },
      { text: 'Media & Web Development agency', highlight: true, color: 'primary.main' as const },
      { text: ' committed to helping businesses establish a powerful ' },
      { text: 'digital presence', highlight: true, color: 'secondary.dark' as const },
      {
        text: '. In today’s fast-moving digital landscape, having just a website or social media page is not enough. Brands need ',
      },
      { text: 'strategic positioning', highlight: true, color: 'primary.main' as const },
      {
        text: ', compelling storytelling, and high-performance technology working together. Our team blends creative media production with advanced web development to build digital ecosystems that attract attention and convert visitors into loyal customers. We focus on delivering meaningful experiences that strengthen brand identity, enhance credibility, and create long-term growth opportunities for businesses of all sizes.',
      },
    ],
  },
  {
    imgSrc: '/image/image1.webp',
    title: 'What We Do',
    description: [
      { text: 'We provide complete digital solutions, combining modern ' },
      { text: 'web development', highlight: true, color: 'primary.main' as const },
      {
        text: ' with strategic media and marketing services. From designing and developing fast, scalable websites using technologies like ',
      },
      { text: 'React and Next.js', highlight: true, color: 'secondary.dark' as const },
      {
        text: ' to producing high-quality visual content, branding assets, and digital campaigns, we cover every stage of your digital journey. Our approach is performance-focused, ensuring that every design element and marketing strategy is aligned with your business objectives. We don’t just create visually appealing platforms — we build systems optimized for user engagement, lead generation, and measurable business results.',
      },
    ],
  },
  {
    imgSrc: '/image/image1.webp',
    title: 'Our Vision',
    description: [
      { text: 'Our vision is to become a trusted ' },
      { text: 'digital growth partner', highlight: true, color: 'primary.main' as const },
      {
        text: ' for ambitious brands seeking innovation and long-term success. We believe that every business deserves access to strategic, technology-driven solutions that empower them to compete confidently in the digital marketplace. By combining creativity, data insights, and modern development practices, we aim to transform ideas into ',
      },
      { text: 'scalable digital platforms', highlight: true, color: 'secondary.dark' as const },
      {
        text: '. Our goal is not simply to deliver projects but to build sustainable digital infrastructures that evolve alongside your business, helping you adapt to market changes and continuously expand your reach.',
      },
    ],
  },
  {
    imgSrc: '/image/image1.webp',
    title: 'Why Choose Us',
    description: [
      { text: 'What sets us apart is our unique blend of ' },
      { text: 'technical expertise', highlight: true, color: 'primary.main' as const },
      {
        text: ' and creative strategy. We approach every project with a deep understanding of both user behavior and business performance. Instead of offering generic solutions, we craft ',
      },
      { text: 'customized strategies', highlight: true, color: 'secondary.dark' as const },
      {
        text: ' tailored to each client’s goals and industry. Our transparent workflow, attention to detail, and commitment to measurable outcomes ensure that every website, campaign, and media asset contributes directly to growth. We prioritize quality, innovation, and long-term partnerships, making us more than just a service provider — we become an extension of your team.',
      },
    ],
  },
  {
    imgSrc: '/image/image1.webp',
    title: 'Our Commitment',
    description: [
      { text: 'We are committed to delivering ' },
      { text: 'excellence', highlight: true, color: 'primary.main' as const },
      {
        text: ' at every stage of your digital journey. From the initial consultation to post-launch optimization, our team remains focused on achieving impactful results. We emphasize collaboration, clear communication, and continuous improvement to ensure that every solution aligns with your evolving business needs. Our dedication to innovation drives us to stay ahead of industry trends, adopt modern technologies, and refine our strategies. When you partner with us, you gain a team that is invested in your success and determined to help your brand grow sustainably and confidently.',
      },
    ],
  },
];

export function CaraouselStructure({ imgSrc, title, description }: TAboutData) {
  return (
    <Grid container spacing={4} sx={{ height: 1 }}>
      <Grid
        size={{ xs: 12, md: 6, lg: 5 }}
        sx={{
          position: 'relative',
          alignSelf: 'stretch',
          aspectRatio: { xs: '16 / 12', lg: '1 / 1' },
          '& .caraouselImg': {
            borderBottomRightRadius: { xs: 10, md: 50, lg: 50 },
            borderTopLeftRadius: { xs: 10, md: 50, lg: 50 },
            borderBottomLeftRadius: { xs: 10, md: 0 },
            borderTopRightRadius: { xs: 10, md: 0 },
          },
        }}
      >
        <Image
          className="caraouselImg"
          src={imgSrc || '/image/image1.webp'}
          alt="img"
          fill
          style={{ objectFit: 'fill' }}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6, lg: 7 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 0.5, color: 'primary.main' }}>
          {title}
        </Typography>

        <Typography
          variant="subtitle2"
          sx={{ typography: { xs: 'body2', md: 'body1', lg: 'subtitle2' } }}
        >
          {/* {description} */}
          <HightTextReuasble parts={description} />
        </Typography>
      </Grid>
    </Grid>
  );
}

export default function SimpleCarousel() {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false }, (emblaRoot) => emblaRoot.parentElement),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
    },
    [autoplay.current],
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const gap = 16; // px gap between slides

  return (
    <Container>
      <Box sx={{ width: '100%', py: { xs: 6, md: 8 } }}>
        <Typography
          variant="h3"
          sx={{
            typography: { xs: 'h5', sm: 'h3' },
            color: 'secondary.dark',
            p: 1,
            textTransform: 'uppercase',
            fontWeight: '700 !important',
            textAlign: 'center',
            mb: 4,
          }}
        >
          Know{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            about us
          </Box>
        </Typography>

        {/* Carousel viewport */}
        <Box ref={emblaRef} sx={{ overflow: 'hidden' }}>
          {/* Track */}
          <Box sx={{ display: 'flex', mx: `-${gap / 2}px` }}>
            {aboutData.map((obj) => (
              <Box
                key={obj.title}
                sx={{
                  flex: '0 0 auto',
                  // ✅ Your requirement:
                  // xs: 1 slide
                  // sm: 2 slides
                  // md+: 1 slide
                  flexBasis: {
                    xs: '100%',
                    sm: '50%',
                    md: '100%',
                  },
                  px: `${gap / 2}px`,
                }}
              >
                <Box
                  sx={{
                    height: { md: 400 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <CaraouselStructure
                    imgSrc={obj.imgSrc}
                    description={obj.description}
                    title={obj.title}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Navigation Buttons */}
        <Stack sx={{ flexDirection: 'row', gap: 2, justifyContent: 'end', mt: 1 }}>
          <IconButton
            onClick={scrollPrev}
            sx={{
              bgcolor: 'primary.main',
              color: 'common.white',
              '&:hover': { bgcolor: 'secondary.dark' },
            }}
          >
            <WestIcon />
          </IconButton>

          <IconButton
            onClick={scrollNext}
            sx={{
              bgcolor: 'primary.main',
              color: 'common.white',
              '&:hover': { bgcolor: 'secondary.dark' },
            }}
          >
            <EastIcon />
          </IconButton>
        </Stack>
      </Box>
    </Container>
  );
}
