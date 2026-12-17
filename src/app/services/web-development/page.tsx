import { Box } from '@mui/material';
import ScrollUtilsWrapper from '@/hook/ScrollUtilsWrappera';
import WhatIsWebsiteDevelopmentSection from './_components/WhatIsWebsiteDevelopmentSection';
import ProblemsPoorWebsiteSection from './_components/ProblemsPoorWebsiteSection';
import TypesOfWebsitesSection from './_components/TypesOfWebsitesSection';
import WebsiteDevelopmentProcessAgileSection from './_components/WebsiteDevelopmentProcessAgileSection';
import TechnologiesToolsSection from './_components/TechnologiesToolsSection';
import WhatMakesOurWebsitesDifferentSection from './_components/WhatMakesOurWebsitesDifferentSection';
import IndustriesBusinessesWebsitesSection from './_components/IndustriesBusinessesWebsitesSection';
import WebsiteDevelopmentFAQSection from './_components/WebsiteDevelopmentFAQSection';
import WebsiteDevelopmentCtaSection from './_components/WebsiteDevelopmentCtaSection';
import DigitalMarketingHero from '../digital-marketing/_components/DigitalMarketingHero';
import WebFinalize from '../digital-marketing/_components/finalize/WebFinalize';

export const dynamic = 'force-dynamic';

const faqTitle = [
  { text: 'Frequently', highlight: true, color: 'secondary.dark' as const },
  { text: ' Asked Questions' },
];

const websiteFaqs = [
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

export default function page() {
  return (
    <Box>
      <DigitalMarketingHero img="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/web_dev_obj_Photoroom_bdee13610d.webp">
        <WebFinalize />
      </DigitalMarketingHero>
      {/* <WebsiteDevelopmentHeroSection /> */}
      <WhatIsWebsiteDevelopmentSection />
      <ProblemsPoorWebsiteSection />
      <ScrollUtilsWrapper name="types-of-websites-we-build" offset={-20}>
        <TypesOfWebsitesSection />
      </ScrollUtilsWrapper>
      <ScrollUtilsWrapper name="website-development-process-agile" offset={-20}>
        <WebsiteDevelopmentProcessAgileSection />
      </ScrollUtilsWrapper>
      <TechnologiesToolsSection />
      <WhatMakesOurWebsitesDifferentSection />
      <ScrollUtilsWrapper name="industries-businesses-we-build-websites-for" offset={-20}>
        <IndustriesBusinessesWebsitesSection />
      </ScrollUtilsWrapper>
      <WebsiteDevelopmentFAQSection title={faqTitle} faqData={websiteFaqs} />
      <WebsiteDevelopmentCtaSection />
    </Box>
  );
}
