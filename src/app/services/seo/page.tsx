import { Box } from '@mui/material';
import Footer from '@/app/_components/Footer';
import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import WhatIsSeoWhyItMattersSection from './_components/WhatIsSeoWhyItMattersSection';
import SeoProblemsSolvedSection from './_components/SeoProblemsSolvedSection';
import SeoServicesCardsSection from './_components/SeoServicesCardsSection';
import SeoProcessStepperSection from './_components/SeoProcessClickableSection';
import SeoToolsAndTechnologiesSection from './_components/SeoToolsAndTechnologiesSection';
import SeoIndustriesSection from './_components/SeoIndustriesSection';
import WhyChooseUsSeoSection from './_components/WhyChooseUsSeoSection';
// import SeoStrongCtaSection from './_components/SeoStrongCtaSection';
import SeoRankingFactorsSection from './_components/SeoRankingFactorsSection';
import SeoBenefitsGridSection from './_components/SeoBenefitsGridSection';
import SeoFaqSection from './_components/SeoFaqSection';
import SeoCampaignStrongCtaSection from './_components/SeoCampaignStrongCtaSection';
import DigitalMarketingHero from '../digital-marketing/_components/DigitalMarketingHero';
import SeoFinalize from '../digital-marketing/_components/finalize/SeoFinalize';

export const dynamic = 'force-dynamic';

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/seo_obj_Photoroom_78fdffa9cf.webp">
        <SeoFinalize />
      </DigitalMarketingHero>
      {/* <SeoHeroSection /> */}
      <WhatIsSeoWhyItMattersSection />
      <SeoProblemsSolvedSection />
      <ScrollUtilsWrapper name="our-seo-services" offset={-20}>
        <SeoServicesCardsSection />
      </ScrollUtilsWrapper>
      <SeoProcessStepperSection />
      <SeoBenefitsGridSection />
      <SeoRankingFactorsSection />
      <SeoToolsAndTechnologiesSection />
      <SeoIndustriesSection />
      <WhyChooseUsSeoSection />
      <SeoCampaignStrongCtaSection />
      <SeoFaqSection />
      <Footer />
    </Box>
  );
}
