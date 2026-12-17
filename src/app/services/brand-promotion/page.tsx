import { Box } from '@mui/material';
import Footer from '@/app/_components/Footer';
import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import { Suspense } from 'react';
import WhatIsBrandPromotionSection from './_components/WhatIsBrandPromotionSection';
import ProblemsBrandPromotionSolvesSection from './_components/ProblemsBrandPromotionSolvesSection';
import TypesOfBrandPromotionSection from './_components/TypesOfBrandPromotionSection';
import BrandPromotionPlatformsSection from './_components/BrandPromotionPlatformsSection';
import BrandPromotionProcessSection from './_components/BrandPromotionProcessSection';
import IndustriesBrandsWePromoteSection from './_components/IndustriesBrandsWePromoteSection';
import BrandPromotionFAQSection from './_components/BrandPromotionFAQSection';
import BrandPromotionCtaSection from './_components/BrandPromotionCtaSection';
import DigitalMarketingHero from '../digital-marketing/_components/DigitalMarketingHero';
import BrandPromoFinalize from '../digital-marketing/_components/finalize/BrandPromoFinalize';

const whatIsBrandPromotion = {
  tooltip: 'BRAND FUNDAMENTALS',
  heading: 'What Is Brand Promotion & Why It Matters',
  description: [
    { text: 'Brand promotion is the process of ' },
    { text: 'increasing visibility', highlight: true, color: 'primary.main' as const },
    { text: ', ' },
    { text: 'recognition', highlight: true, color: 'primary.main' as const },
    {
      text: ', and trust around your brand—so people remember you before they need you, not after.',
    },
  ],
  listDescription: [
    'It builds familiarity through consistent presence across platforms',
    'It shapes how people perceive your business before the first interaction',
    'It increases trust, recall, and preference over time',
  ],
  endParagraph: [
    { text: 'In ' },
    { text: 'competitive markets', highlight: true, color: 'primary.main' as const },
    {
      text: ', people don’t always choose the best option—they choose the most familiar one. Brand promotion ensures you’re that familiar choice.',
    },
  ],
  imgSrc:
    'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_aj5udwaj5udwaj5u_f4623553da.webp',
};

const problemsBrandPromotionSolves = {
  tooltip: 'COMMON CHALLENGES',
  heading: [
    { text: 'Problems ' },
    { text: 'Brand Promotion Solves', highlight: true, color: 'primary.main' as const },
  ],
  description: [
    {
      text: 'Many businesses market actively but still struggle to stand out.',
      highlight: true,
      color: 'primary.main' as const,
    },
    { text: ' Brand promotion fixes the gaps that performance marketing alone cannot.' },
  ],
  list: [
    {
      title: 'Low brand recognition',
      desc: 'People see your content or ads but don’t remember who you are later.',
    },
    {
      title: 'Inconsistent brand presence',
      desc: 'Visuals, tone, and messaging change across platforms, weakening trust.',
    },
    {
      title: 'Being overshadowed by competitors',
      desc: 'Competitors feel more familiar simply because they show up better.',
    },
    {
      title: 'No recall at the buying moment',
      desc: 'When customers are ready to choose, your brand isn’t top-of-mind.',
    },
    {
      title: 'Short-term visibility, no long-term impact',
      desc: 'Promotion stops—and so does awareness—because nothing compounds.',
    },
  ],
  endparagraph:
    'Brand promotion shifts focus from short-term attention to long-term familiarity, preference, and trust.',
  imgSrc:
    'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_1_222d349a63.webp',
  alt: 'Brand visibility and recognition challenges',
};

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Brand_promotion_c022dcfbf4.webp">
        <BrandPromoFinalize />
      </DigitalMarketingHero>
      {/* <BrandPromotionHeroSection /> */}
      <WhatIsBrandPromotionSection {...whatIsBrandPromotion} />
      <ProblemsBrandPromotionSolvesSection {...problemsBrandPromotionSolves} />
      <Suspense fallback={<div>Loading...</div>}>
        <ScrollUtilsWrapper name="types-of-brand-promotion-we-handle" offset={-20}>
          <TypesOfBrandPromotionSection />
        </ScrollUtilsWrapper>
      </Suspense>
      <BrandPromotionPlatformsSection />
      <Suspense fallback={<div>Loading...</div>}>
        <ScrollUtilsWrapper name="our-brand-promotion-process" offset={-20}>
          <BrandPromotionProcessSection />
        </ScrollUtilsWrapper>
      </Suspense>
      <Suspense fallback={<div>Loading...</div>}>
        <ScrollUtilsWrapper name="industries-brands-we-promote" offset={-20}>
          <IndustriesBrandsWePromoteSection />
        </ScrollUtilsWrapper>
      </Suspense>
      <BrandPromotionCtaSection />
      <BrandPromotionFAQSection />
      <Footer />
    </Box>
  );
}
