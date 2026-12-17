'use client';

import React from 'react';
import GlobalSwiper from './GlobalSwiper';

type SwiperImageItem = {
  id: string | number;
  image: string; // public image or external URL
  alt?: string;
};

export default function SwipperSection() {
  const bannerImages: SwiperImageItem[] = [
    {
      id: 1,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 1',
    },
    {
      id: 2,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 3,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 4,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 5,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 6,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 7,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 8,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
    {
      id: 9,
      image: 'https://picsum.photos/id/237/200/250',
      alt: 'Banner 2',
    },
  ];
  return <GlobalSwiper items={bannerImages} />;
}
