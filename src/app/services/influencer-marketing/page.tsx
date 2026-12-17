import { Box } from '@mui/material';
import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import WhatIsInfluencerMarketingSection from './_components/WhatIsInfluencerMarketingSection';
import ProblemsInfluencerMarketingSolvesSection from './_components/ProblemsInfluencerMarketingSolvesSection';
import TypesOfInfluencerCampaignsSection from './_components/TypesOfInfluencerCampaignsSection';
import InfluencerPlatformsSection from './_components/InfluencerPlatformsSection';
import InfluencerMarketingProcessSection from './_components/InfluencerMarketingProcessSection';
import InfluencerSelectionSection from './_components/InfluencerSelectionSection';
import InfluencerIndustriesSection from './_components/InfluencerIndustriesSection';
import InfluencerMarketingFaqSection from './_components/InfluencerMarketingFaqSection';
import InfluencerMarketingCtaSection from './_components/InfluencerMarketingCtaSection';
import DigitalMarketingHero from '../digital-marketing/_components/DigitalMarketingHero';
import InfluencerFinalize from '../digital-marketing/_components/finalize/InfluencerFinalize';

export const dynamic = 'force-dynamic';

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/influencer_marketing_obj_Photoroom_20ae37eb4f.webp">
        <InfluencerFinalize />
      </DigitalMarketingHero>
      {/* <InfluencerMarketingHeroSection /> */}
      <WhatIsInfluencerMarketingSection />
      <ProblemsInfluencerMarketingSolvesSection />
      <ScrollUtilsWrapper name="types-of-influencer-campaigns-we-run">
        <TypesOfInfluencerCampaignsSection />
      </ScrollUtilsWrapper>
      <InfluencerPlatformsSection />
      <ScrollUtilsWrapper name="our-influencer-marketing-process">
        <InfluencerMarketingProcessSection />
      </ScrollUtilsWrapper>
      <InfluencerSelectionSection />
      <ScrollUtilsWrapper name="industries-brands-we-work-with">
        <InfluencerIndustriesSection />
      </ScrollUtilsWrapper>
      <InfluencerMarketingCtaSection />
      <InfluencerMarketingFaqSection />
    </Box>
  );
}
