import { Box } from '@mui/material';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import AltRouteRoundedIcon from '@mui/icons-material/AltRouteRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';

import Footer from '@/app/_components/Footer';
import digiImg from '@/assets/hero/digiImg.png';
import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import DigitalMarketingHero from './_components/DigitalMarketingHero';
import DigitalMarketingServicesSection from './_components/DigitalMarketingServicesSection';
import DigitalMarketingStrategySection from './_components/DigitalMarketingStrategySection';
import ToolsAndPlatformsSection from './_components/ToolsAndPlatformsSection';
import DigitalMarketingFAQsSection from './_components/DigitalMarketingFAQsSection';
import DigitalMarketingStatsSection from './_components/DigitalMarketingStatsSection';
import WhatDigitalMarketingShouldDoSimple from './_components/WhatDigitalMarketingShouldDo';
import DigitalMarketingFinalCTA from './_components/DigitalMarketingFinalCTA';
import WhoItsIdealForSection from './_components/WhoItsIdealForSection';
import DigiFinalize from './_components/finalize/DigiFinalize';

export const dynamic = 'force-dynamic';

const ourProcess = {
  tooltip: 'Our Process',
  heading: [
    { text: 'How We' },
    { text: ' Engineer', highlight: true, color: 'secondary.dark' as const },
    { text: ' Your Growth' },
  ],
  description:
    'We don’t believe in guesswork. Our 5-step framework ensures every dollar spent contributes to a measurable business objective.',
  ourProcessLeft: [
    {
      step: '01',
      icon: <AnalyticsRoundedIcon />,
      title: 'Market & Business Audit',
      desc: 'We analyze your business model, competitors, and industry dynamics to ensure marketing aligns with how you actually make money.',
    },
    {
      step: '04',
      icon: <TrackChangesRoundedIcon />,
      title: 'Goal & KPI Definition',
      desc: 'We define whether your focus is awareness, leads, or retention. Strategy is built around a specific outcome, not vague assumptions.',
    },
    {
      step: '05',
      icon: <LightbulbRoundedIcon />,
      title: 'Creative & Messaging',
      desc: 'We craft messaging based on user intent and pain points. We ensure your creatives capture the right audience, not just attention.',
    },
  ],
  ourProcessRight: [
    {
      step: '02',
      icon: <AltRouteRoundedIcon />,
      title: 'Funnel & Channel Mapping',
      desc: 'We select the right mix—Ads, SEO, Content—and map them into a cohesive funnel rather than running isolated, disconnected campaigns.',
    },
    {
      step: '03',
      icon: <TrendingUpRoundedIcon />,
      title: 'Optimization & Scaling',
      desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
    },
    {
      step: '06',
      icon: <TrendingUpRoundedIcon />,
      title: 'Optimization & Scaling',
      desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
    },
  ],
};

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img={digiImg.src}>
        <DigiFinalize />
      </DigitalMarketingHero>
      <WhatDigitalMarketingShouldDoSimple />
      <ScrollUtilsWrapper name="growth-driven-marketing-services">
        <DigitalMarketingServicesSection />
      </ScrollUtilsWrapper>
      <ScrollUtilsWrapper name="how-we-engineer-your-growth">
        <DigitalMarketingStrategySection
          tooltip={ourProcess.tooltip}
          heading={ourProcess.heading}
          description={ourProcess.description}
          ourProcessLeft={ourProcess.ourProcessLeft}
          ourProcessRight={ourProcess.ourProcessRight}
        />
      </ScrollUtilsWrapper>
      <DigitalMarketingStatsSection />
      <ToolsAndPlatformsSection />
      <WhoItsIdealForSection />
      <DigitalMarketingFinalCTA />
      <DigitalMarketingFAQsSection />
      <Footer />
    </Box>
  );
}
