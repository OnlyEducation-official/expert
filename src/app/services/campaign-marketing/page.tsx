import { Box } from '@mui/material';

import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import Footer from '@/app/_components/Footer';
import WhatIsCampaignMarketingSection from './_components/WhatIsCampaignMarketingSection';
import CampaignMarketingProblemsSection from './_components/CampaignMarketingProblemsSection';
import CampaignTypesSection from './_components/CampaignTypesSection';
import CampaignPlatformsSection from './_components/CampaignPlatformsSection';
import CampaignMarketingProcessSection from './_components/CampaignMarketingProcessSection';
import CampaignsDifferentInteractiveSection from './_components/CampaignsDifferentInteractiveSection';
import CampaignIndustriesSection from './_components/CampaignIndustriesSection';
import CampaignFAQSection from './_components/CampaignFAQSection';
import CampaignStrongCtaSection from './_components/CampaignStrongCtaSection';
import DigitalMarketingHero from '../digital-marketing/_components/DigitalMarketingHero';
import CampaignFinalize from '../digital-marketing/_components/finalize/CampaignFinalize';

export const dynamic = 'force-dynamic';

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/campaign_marketing_obj_Photoroom_d9ef3d00b7.webp">
        <CampaignFinalize />
      </DigitalMarketingHero>
      {/* <CampaignMarketingHeroSection /> */}
      <WhatIsCampaignMarketingSection />
      <CampaignMarketingProblemsSection />
      <ScrollUtilsWrapper name="our-campaign" offset={-20}>
        <CampaignTypesSection />
      </ScrollUtilsWrapper>
      <CampaignPlatformsSection />
      <ScrollUtilsWrapper name="our-campaign-strategy" offset={-20}>
        <CampaignMarketingProcessSection />
      </ScrollUtilsWrapper>
      <CampaignsDifferentInteractiveSection />
      <CampaignIndustriesSection />
      <CampaignFAQSection />
      <CampaignStrongCtaSection />
      <Footer />
    </Box>
  );
}
