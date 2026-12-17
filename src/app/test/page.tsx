'use client';

import React, { ReactNode } from 'react';
import {
  TrendingUp,
  FlashOn,
  Analytics,
  Campaign,
  ThumbUp,
  SvgIconComponent,
} from '@mui/icons-material';
import InsightsIcon from '@mui/icons-material/Insights';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import EmblaCarousel from './_components/SwiperComponent';
import ServicesCarousel from './_components/ServicesCarousel';
import SliderContinous from './_components/SliderContinous';
import ServiceContact from './_components/ServiceContact';
import HeroSection from '../plans/_components/HeroSection';
import GridSection from '../plans/_components/GridSection';
import WebsiteDevelopmentFAQSection from '../services/web-development/_components/WebsiteDevelopmentFAQSection';
import Footer from '../_components/Footer';
import DigitalSubService from './_components/DigitalSubService';
import TestmonialSection from './_components/TestmonialSection';
import testimonialList from './_components/TESTIMONIALS';

export type TtoolLogo = { name: string; src: string; alt?: string };
export type TtoolsWeUseData = { title: ReactNode; description: string; logos: TtoolLogo[] };

export type TbenefitsData = {
  title: string;
  desc: string;
  icon: SvgIconComponent;
};

const benefits: TbenefitsData[] = [
  {
    title: 'Advanced Audience Targeting',
    desc: 'Reach high-intent users based on demographics, behavior, interests, and buying signals.',
    icon: InsightsIcon,
  },
  {
    title: 'Performance-Driven Campaigns',
    desc: 'Campaigns optimized for conversions, leads, and revenue — not just impressions.',
    icon: TrendingUp,
  },
  {
    title: 'Cost-Efficient Scaling',
    desc: 'Smart budget allocation and bidding strategies to maximize ROAS and lower CPL.',
    icon: Campaign,
  },
  {
    title: 'Real-Time Optimization',
    desc: 'Continuous monitoring and A/B testing to improve performance at every stage.',
    icon: FlashOn,
  },
  {
    title: 'Stronger Brand Positioning',
    desc: 'Strategic creatives that build trust, authority, and long-term brand recall.',
    icon: ThumbUp,
  },
  {
    title: 'Actionable Insights & Reporting',
    desc: 'Transparent reporting with clear metrics to guide better business decisions.',
    icon: Analytics,
  },
  {
    title: 'High-Converting Ad Creatives',
    desc: 'Data-backed creatives and compelling copy designed to increase CTR and drive qualified conversions.',
    icon: AdsClickIcon,
  },
  {
    title: 'Full-Funnel Strategy',
    desc: 'Structured campaigns covering awareness, retargeting, and conversion to maximize customer lifetime value.',
    icon: AccountTreeIcon,
  },
];

export const websiteFaqData = [
  {
    q: 'How long does it take to build a website?',
    a: 'Most websites take between 2 to 6 weeks, depending on the size, features, and feedback cycles. Complex or custom builds may take longer.',
  },
  {
    q: 'Will my website be mobile-friendly?',
    a: 'Yes. Every website we build is mobile-first and fully responsive across phones, tablets, and desktops.',
  },
  {
    q: 'Will my website be SEO-ready?',
    a: 'Yes. We follow SEO-friendly structure, clean markup, fast loading practices, and proper hierarchy from the start.',
  },
  {
    q: 'Can I update the website content myself?',
    a: 'Yes. If your website uses a CMS like WordPress or Strapi, you’ll be able to update content easily without technical help.',
  },
  {
    q: 'Do you provide hosting and domain services?',
    a: 'We can assist with hosting and domain setup or work with your existing provider, depending on your preference.',
  },
  {
    q: 'Who owns the website after it is built?',
    a: 'You own the website completely — including code, content, and assets — once the project is completed and handed over.',
  },
  {
    q: 'Can the website be expanded in the future?',
    a: 'Yes. Our websites are built with scalability in mind, so new pages, features, or integrations can be added later.',
  },
  {
    q: 'Do you offer maintenance and support?',
    a: 'Yes. We offer optional maintenance and support plans for updates, performance checks, and ongoing improvements.',
  },
];

const toolsWeUse = {
  title: [
    {
      text: 'Tools',
      highlight: true,
      color: 'secondary.dark' as const,
    },
    {
      text: ' We Use',
      highlight: true,
      color: 'primary.main' as const,
    },
  ],
  logos: [
    { name: 'Grammarly', src: '/logo/grammerly.png' },
    { name: 'Later', src: '/logo/later.png' },
    { name: 'SocialBee', src: '/logo/social-bee.png' },
    { name: 'Sprout Social', src: '/logo/sprout-social.png' },
    { name: 'WordStream', src: '/logo/word-stream.png' },
    { name: 'Ahrefs', src: '/logo/ahrefs.png' },
    { name: 'SEMrush', src: '/logo/semrush.png' },
    { name: 'Google Analytics', src: '/logo/google-analytics.png' },
    { name: 'Google Search Console', src: '/logo/google-sc.png' },
  ],
  description: [
    {
      text: 'At Ad Expert, we don’t rely on guesswork — we rely on ',
    },
    {
      text: 'data-driven tools',
      highlight: true,
      color: 'secondary.dark' as const,
    },
    {
      text: ' that power measurable growth. From advanced ',
    },
    {
      text: 'SEO analytics',
      highlight: true,
      color: 'primary.main' as const,
    },
    {
      text: ' to precision-focused ',
    },
    {
      text: 'performance advertising',
      highlight: true,
      color: 'secondary.dark' as const,
    },
    {
      text: ', every platform we use is selected to maximize visibility, conversions, and ROI. Tools like ',
    },
    {
      text: 'Google Analytics',
      highlight: true,
      color: 'primary.main' as const,
    },
    {
      text: ', ',
    },
    {
      text: 'Google Search Console',
      highlight: true,
      color: 'primary.main' as const,
    },
    {
      text: ', ',
    },
    {
      text: 'SEMrush',
      highlight: true,
      color: 'secondary.dark' as const,
    },
    {
      text: ', and ',
    },
    {
      text: 'Ahrefs',
      highlight: true,
      color: 'secondary.dark' as const,
    },
    {
      text: ' help us uncover opportunities your competitors miss. For scaling campaigns, we leverage ',
    },
    {
      text: 'Google Ads',
      highlight: true,
      color: 'primary.main' as const,
    },
    {
      text: ' and ',
    },
    {
      text: 'Facebook Ads Manager',
      highlight: true,
      color: 'primary.main' as const,
    },
    {
      text: ' to deliver targeted traffic that converts — not just clicks. Every tool in our stack exists for one reason: to turn strategy into sustainable revenue growth.',
    },
  ],
};

const heroSectionData = {
  titleOne: 'Build a Brand That Performs',
  titleTwo: ' Media & Marketing, Web That Drives Measurable Growth.',
};

export default function page() {
  return (
    <>
      {/* <IncreaseSales /> */}
      {/* <PricingCard /> */}
      <HeroSection titleOne={heroSectionData.titleOne} titleTwo={heroSectionData.titleTwo} />
      <EmblaCarousel />
      <ServicesCarousel />
      <GridSection
        title={{
          error: 'BENEFITS OF',
          primary: 'SOCIAL MEDIA ADVERTISING SERVICES',
        }}
        benefits={benefits}
      />
      <SliderContinous
        title={toolsWeUse.title}
        description={toolsWeUse.description}
        logos={toolsWeUse.logos}
      />
      <DigitalSubService />
      <SliderContinous
        title={toolsWeUse.title}
        description={toolsWeUse.description}
        logos={toolsWeUse.logos}
      />
      <TestmonialSection testimonialList={testimonialList} />
      <ServiceContact />
      <WebsiteDevelopmentFAQSection
        title={[
          {
            text: 'Frequently',
            highlight: true,
            color: 'secondary.dark' as const,
          },
          {
            text: ' Asked Questions',
          },
        ]}
        faqData={websiteFaqData}
      />
      <Footer />
    </>
  );
}
