import { Box } from '@mui/material';
import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import SettingTheRealitySection from './home/SettingTheRealitySection';
import WebsiteDevelopmentHomeSection from './home/WebsiteDevelopmentHomeSection';
import DigitalMarketingServicesCleanSection from './home/DigitalMarketingServicesCleanSection';
// import GradientStatsBar from './home/GradientStatsBar';
import LogoSlider from './home/LogoSlider';
import HeroSection from './home/HeroSection';
import Footer from './Footer';

const ServicesGrid = dynamic(() => import('./home/ServicesGrid'));
const FinalCTA = dynamic(() => import('./home/FinalCTA'));
const AIPoweredAgencySection = dynamic(() => import('./home/AIPoweredAgencySection'));
const FAQSection = dynamic(() => import('./home/FAQSection'));
const DigitalMarketingModelSection = dynamic(() => import('./home/DigitalMarketingModelSection'));
const SEOServiceOfferingsSection = dynamic(() => import('./home/SEOServiceOfferingsSection'));
const HowSeoWorksSection = dynamic(() => import('./home/HowSeoWorksSection'));
// const RealWorldBenefitsCardsSection = dynamic(() => import('./home/RealWorldBenefitsCardsSection'));
const OurToolsForSEOSection = dynamic(() => import('./home/OurToolsForSEOSection'));
const WebTechnologiesSection = dynamic(() => import('./home/WebTechnologiesSection'));
const BrandPromotionServicesSection = dynamic(() => import('./home/BrandPromotionServicesSection'));
const CampaignTypesSection = dynamic(() => import('./home/CampaignTypesSection'));
const StudioHighlightSection = dynamic(() => import('./home/StudioHighlightSection'));

// const ServicesGrid = lazy(() => import('./home/ServicesGrid'));
// // const ProcessSection = lazy(() => import('./home/ProcessSection'));
// const FinalCTA = lazy(() => import('./home/FinalCTA'));
// const AIPoweredAgencySection = lazy(() => import('./home/AIPoweredAgencySection'));
// // const PerformanceMarketingNearYouSection = lazy(
// //   () => import('./home/PerformanceMarketingNearYouSection'),
// // );
// const FAQSection = lazy(() => import('./home/FAQSection'));
// const DigitalMarketingModelSection = lazy(() => import('./home/DigitalMarketingModelSection'));
// const SEOServiceOfferingsSection = lazy(() => import('./home/SEOServiceOfferingsSection'));
// const HowSeoWorksSection = lazy(() => import('./home/HowSeoWorksSection'));
// const RealWorldBenefitsCardsSection = lazy(() => import('./home/RealWorldBenefitsCardsSection'));
// const OurToolsForSEOSection = lazy(() => import('./home/OurToolsForSEOSection'));
// const WebTechnologiesSection = lazy(() => import('./home/WebTechnologiesSection'));
// const BrandPromotionServicesSection = lazy(() => import('./home/BrandPromotionServicesSection'));
// const CampaignTypesSection = lazy(() => import('./home/CampaignTypesSection'));
// const StudioHighlightSection = lazy(() => import('./home/StudioHighlightSection'));

export default function Index() {
  return (
    // <Stack>

    <Box sx={{ height: { xs: '80dvh', md: '100dvh' }, marginBlockStart: { xs: '85px', md: 0 } }}>
      <HeroSection />

      {/* <Suspense fallback="...Loading">
        <GradientStatsBar />
      </Suspense> */}

      <Suspense fallback="...Loading">
        <SettingTheRealitySection />
      </Suspense>

      {/* <Suspense fallback="...Loading">
        <WhatDMShouldDoInteractiveSection />
      </Suspense> */}

      <Suspense fallback="...Loading">
        <ServicesGrid />
      </Suspense>

      <Suspense fallback="...Loading">
        <DigitalMarketingModelSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <LogoSlider />
      </Suspense>

      <Suspense fallback="...Loading">
        <DigitalMarketingServicesCleanSection />
      </Suspense>

      {/* <Suspense fallback="...Loading">
        <ProcessSection />
      </Suspense> */}

      {/* <Suspense fallback="...Loading">
        <PerformanceMarketingNearYouSection />
      </Suspense> */}

      <Suspense fallback="...Loading">
        <AIPoweredAgencySection />
      </Suspense>

      <Suspense fallback="...Loading">
        <FinalCTA />
      </Suspense>

      {/* <Suspense fallback="...Loading">
          <TrustBar />
        </Suspense> */}

      <Suspense fallback="...Loading">
        <HowSeoWorksSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <SEOServiceOfferingsSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <OurToolsForSEOSection />
      </Suspense>

      {/* <Suspense fallback="...Loading">
        <RealWorldBenefitsCardsSection />
      </Suspense> */}

      <Suspense fallback="...Loading">
        <WebsiteDevelopmentHomeSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <WebTechnologiesSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <BrandPromotionServicesSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <CampaignTypesSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <StudioHighlightSection />
      </Suspense>

      <Suspense fallback="...Loading">
        <FAQSection />
      </Suspense>
      <Footer />
    </Box>

    // {/* <Box sx={{ height: { xs: '80dvh', md: '100dvh' }, marginBlockStart: { xs: '85px', md: 0 } }}>
    //   <VideoSection />
    // </Box>
    // <Suspense fallback="...Loading">
    //   <AllInOneSection />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <StudioMain />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <OurServicesCards />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <ThreeD />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <WhyRankkit />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <Funnel />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <AiPowered />
    // </Suspense>
    // <Suspense fallback="...Loading">
    //   <FaqHomeSection />
    // </Suspense> */}

    //   {/* <OurWork /> */}
    //   {/* <Footer /> */}
    // {/* </Stack> */}
  );
}
