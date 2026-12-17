'use client';

import useEmblaCarousel from 'embla-carousel-react';
import AutoScroll from 'embla-carousel-auto-scroll';
import { Box, Container, Divider, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';
import { ReactNode, useEffect } from 'react';

type TtoolLogo = { name: string; src: string; alt?: string };

function ToolCard({ tool }: { tool: TtoolLogo }) {
  return (
    <Box
      sx={{
        flex: '0 0 auto',
        border: '1px solid rgba(12, 28, 74, 0.10)',
        bgcolor: '#fff',
        borderRadius: 2,
        height: { xs: 54, sm: 64, md: 72 },
        px: { xs: 2, sm: 2.5, md: 3 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 10px 22px rgba(12, 28, 74, 0.06)',
      }}
    >
      <Box sx={{ position: 'relative', width: { xs: 110, sm: 130, md: 150 }, height: 34 }}>
        <Image
          src={tool.src}
          alt={tool.alt ?? tool.name}
          fill
          style={{ objectFit: 'contain' }}
          sizes="(max-width: 600px) 110px, (max-width: 900px) 130px, 150px"
        />
      </Box>
    </Box>
  );
}

export default function SliderContinous({
  title,
  description,
  logos,
}: {
  title: THighlight[];
  description: THighlight[];
  logos: TtoolLogo[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    AutoScroll({
      playOnInit: true, // ✅ start automatically
      stopOnInteraction: false, // ✅ never stop on drag/touch
      stopOnMouseEnter: false, // ✅ never stop on hover
      speed: 1.2, // ✅ calm continuous speed (try 0.8 to 2.0)
    }),
  ]);

  // ✅ Force-start (some setups need this)
  useEffect(() => {
    if (!emblaApi) return;
    const autoScroll = emblaApi.plugins()?.autoScroll;
    autoScroll?.play();
  }, [emblaApi]);

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'common.white' }}>
      <Container>
        {/* <Stack spacing={1.5} alignItems="center" sx={{ overflow: 'hidden' }}> */}
        <Stack spacing={1.5} alignItems="center" sx={{ mb: { xs: 3, md: 4 } }}>
          {/* {title} */}
          <Typography
            variant="h2"
            sx={{
              textAlign: 'center',
              mb: 2.5,
              fontWeight: 700,
              // color: '',
              textTransform: 'uppercase',
            }}
          >
            <HightTextReuasble parts={title} />
          </Typography>
          <Typography
            sx={{
              maxWidth: 1100,
              textAlign: 'center',
              lineHeight: 1.95,
              fontSize: { xs: 14, md: 16 },
              color: 'text.primary',
            }}
          >
            {/* {description} */}
            <HightTextReuasble parts={description} />
          </Typography>
        </Stack>
        <Divider
          flexItem
          sx={{
            mb: { xs: 3, md: 4 },
            paddingInline: 1.5,
            borderBottomWidth: 1.9,
            // borderColor: 'grey.400',
            borderColor: 'primary.main',
            borderStyle: 'dashed',
          }}
        />
        <Box ref={emblaRef} sx={{ overflow: 'hidden' }}>
          <Box
            sx={{
              display: 'flex',
              //   gap: { xs: 2, md: 3 },
              alignItems: 'center',
              py: 0.5,
              //   paddingInlineEnd: { xs: 2, md: 3 },
              ml: { xs: '-16px', md: '-24px' },
            }}
          >
            {logos.map((logo) => (
              <Box
                key={logo.name}
                sx={{
                  flex: '0 0 auto',
                  pl: { xs: '16px', md: '24px' }, // ✅ spacing between slides
                }}
              >
                <ToolCard tool={logo} />
              </Box>
            ))}
          </Box>
        </Box>
        {/* </Stack> */}
      </Container>
    </Box>
  );
}
