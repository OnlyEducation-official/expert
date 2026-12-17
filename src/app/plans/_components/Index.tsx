import React from 'react';
import { TrendingUp, FlashOn, Analytics, Campaign, ThumbUp } from '@mui/icons-material';
import InsightsIcon from '@mui/icons-material/Insights';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import SwipperSection from './SwipperSection';
import GridSection from './GridSection';
import HeroSection from './HeroSection';
import { TbenefitsData } from '@/app/test/page';
// import PlansSection from './PlansSection';

export default function Index() {
  // return <PlansSection />;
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
  return (
    <>
      <HeroSection
        titleOne="Digital Marketing & Web Development Agency"
        titleTwo="Start Catching, Stop Chasing"
      />
      <GridSection
        title={{
          error: 'BENEFITS OF',
          primary: 'SOCIAL MEDIA ADVERTISING SERVICES',
        }}
        benefits={benefits}
      />
      {/* <SwipperSection /> */}
    </>
  );
}
