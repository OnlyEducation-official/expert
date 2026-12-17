'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Grid, Box, Typography } from '@mui/material';
import EastIcon from '@mui/icons-material/East';
import 'swiper/css';
import 'swiper/css/navigation';
// import { SwiperImageItem } from './SwipperSection';

type SwiperImageItem = {
  id: string | number;
  image: string; // public image or external URL
  alt?: string;
};
type GlobalSwiperProps = {
  items: SwiperImageItem[];
  slidesPerView?: number;
  spaceBetween?: number;
  autoplayDelay?: number;
  loop?: boolean;
  imageHeight?: number;
};

export default function GlobalSwiper({
  items,
  slidesPerView = 5,
  spaceBetween = 24,
  autoplayDelay = 3000,
  loop = true,
  imageHeight = 300,
}: GlobalSwiperProps) {
  return (
    <Box mt={20}>
      <Swiper
        spaceBetween={spaceBetween}
        slidesPerView={slidesPerView}
        loop={loop}
        autoplay={{
          delay: autoplayDelay,
          disableOnInteraction: false,
        }}
        navigation
        modules={[Autoplay, Navigation]}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          900: { slidesPerView },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            <Grid container>
              <Grid size={12} sx={{ bgcolor: 'grey.100' }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                    textAlign: 'center',
                    minHeight: 180,
                    padding: 4,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
                    LEAD GENERATION
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: 12 }}>
                    Maximize your business growth with effective lead generation strategies, turning
                    prospects into loyal customers.
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignContent: 'center',
                      gap: 2,

                      ':hover': {
                        cursor: 'pointer',
                        '> .svg': {
                          fill: 'primary.main',
                        },
                      },
                    }}
                  >
                    <EastIcon />
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{ color: 'text.secondary', fontSize: 14 }}
                    >
                      Know More
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
}
