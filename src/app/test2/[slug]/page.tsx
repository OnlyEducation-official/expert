// import HeroSection from '../plans/_components/HeroSection';

import GridSection from '@/app/plans/_components/GridSection';
import HeroSection from '@/app/plans/_components/HeroSection';
import ProblemsBrandPromotionSolvesSection from '@/app/services/brand-promotion/_components/ProblemsBrandPromotionSolvesSection';
import WhatIsBrandPromotionSection from '@/app/services/brand-promotion/_components/WhatIsBrandPromotionSection';
import DigitalMarketingStrategySection from '@/app/services/digital-marketing/_components/DigitalMarketingStrategySection';
import SliderContinous from '@/app/test/_components/SliderContinous';
import ServiceContact from '@/app/test/_components/ServiceContact';
import TestmonialSection from '@/app/test/_components/TestmonialSection';
import WebsiteDevelopmentFAQSection from '@/app/services/web-development/_components/WebsiteDevelopmentFAQSection';
import {
  TrendingUp,
  FlashOn,
  Analytics,
  Campaign,
  ThumbUp,
  SvgIconComponent,
} from '@mui/icons-material';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import AltRouteRoundedIcon from '@mui/icons-material/AltRouteRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { ReactNode } from 'react';
import Footer from '@/app/_components/Footer';
import { notFound } from 'next/navigation';
import { THighlight } from '../_components/HightTextReuasble';
import EmblaMuiCarouselComp from '../_components/EmblaMuiCarouselComp';

export type TtoolLogo = { name: string; src: string; alt?: string };
export type TtoolsWeUseData = { title: ReactNode; description: string; logos: TtoolLogo[] };

export type TbenefitsData = {
  title: string;
  desc: string;
  icon: SvgIconComponent;
};

type TWhatIsBrandPromotionSection = {
  tooltip: string;
  heading: string;
  description: THighlight[];
  listDescription: string[];
  endParagraph: THighlight[];
  imgSrc: string;
};

type TOurProcess = {
  step: string;
  icon: ReactNode;
  title: string;
  desc: string;
}[];
type TOurProcessSection = {
  tooltip: string;
  heading: THighlight[];
  description: string;
  ourProcessLeft: TOurProcess;
  ourProcessRight: TOurProcess;
};

type TProblemsolvedByServices = {
  tooltip: string;
  heading: THighlight[];
  description: THighlight[];
  list: {
    title: string;
    desc: string;
  }[];
  endparagraph: string;
  imgSrc: string;
  alt: string;
};

type TCaraouselData = {
  title: THighlight[];
  carouselList: {
    href: string;
    buttonLabel: string;
    description: THighlight[];
    title: THighlight[];
  }[];
};

type TToolWeUse = {
  title: THighlight[];
  description: THighlight[];
  logos: { name: string; src: string }[];
};

type TDigitalMarketingData = {
  whatIsBrandPromotion: TWhatIsBrandPromotionSection;
  ourProcess: TOurProcessSection;
  problemsolvedByServices: TProblemsolvedByServices;
  faq: {
    q: string;
    a: string;
  }[];
  caraouselData: TCaraouselData;
  toolsWeUse: TToolWeUse;
  benefits: TbenefitsData[];
};

type TData = {
  [key: string]: TDigitalMarketingData;
};

const data: TData = {
  'digital-marketing': {
    whatIsBrandPromotion: {
      tooltip: 'BRAND FUNDAMENTALS',
      heading: 'What Is Brand Promotion & Why It Matters',
      description: [
        {
          text: 'Brand promotion is the process of',
        },
        {
          text: ' increasing visibility, recognition',
          highlight: true,
          color: 'primary.main',
        },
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
        {
          text: 'In',
        },
        {
          text: ' competitive markets',
          highlight: true,
          color: 'primary.main',
        },
        {
          text: ', people don’t always choose the best option—they choose the most familiar one. Brand promotion ensures you’re that familiar choice.',
        },
      ],
      imgSrc:
        'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_aj5udwaj5udwaj5u_f4623553da.webp',
    },
    ourProcess: {
      tooltip: 'Our Process',
      heading: [
        {
          text: 'How We',
        },
        {
          text: ' Engineer',
          highlight: true,
          color: 'secondary.dark',
        },
        {
          text: ' Your Growth',
        },
      ],
      description: `We don’t believe in guesswork. Our 5-step framework ensures every dollar spent contributes to a measurable business objective.`,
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
        // {
        //   step: '03',
        //   icon: <TrendingUpRoundedIcon />,
        //   title: 'Optimization & Scaling',
        //   desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
        // },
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
    },
    problemsolvedByServices: {
      tooltip: 'Common Challenges',
      heading: [
        {
          text: 'Problems',
        },
        {
          text: ' Brand Promotion Solves',
          highlight: true,
          color: 'primary.main',
        },
      ],
      description: [
        {
          text: 'Many businesses market actively but still struggle to stand out.',
          highlight: true,
          color: 'primary.main',
        },
        {
          text: ' Brand promotion fixes the gaps that performance marketing alone cannot.',
        },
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
      endparagraph: `Brand promotion shifts focus from short-term attention to long-term familiarity, preference, and trust.`,
      imgSrc: `https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Untitled_design_1_222d349a63.webp`,
      alt: `Brand visibility and recognition challenges`,
    },
    faq: [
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
    ],
    caraouselData: {
      title: [
        {
          text: 'BENEFITS OF ',
          highlight: true,
          color: 'secondary.dark' as const,
        },
        {
          text: 'SOCIAL MEDIA ADVERTISING SERVICE',
          highlight: true,
          color: 'primary.main' as const,
        },
      ],
      carouselList: [
        {
          title: [
            {
              text: 'Grow your brand visibility',
              highlight: true,
              color: 'secondary.dark' as const,
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          description: [
            {
              text: 'Grow your brand visibility',
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          buttonLabel: 'Learn More',
          href: '/services/digital-marketing',
        },
        {
          title: [
            {
              text: 'Grow your brand visibility',
              highlight: true,
              color: 'secondary.dark' as const,
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          description: [
            {
              text: 'Grow your brand visibility',
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          buttonLabel: 'Learn More',
          href: '/',
        },
        {
          title: [
            {
              text: 'Grow your brand visibility',
              highlight: true,
              color: 'secondary.dark' as const,
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          description: [
            {
              text: 'Grow your brand visibility',
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          buttonLabel: 'Lean More',
          href: '/',
        },
        {
          title: [
            {
              text: 'Grow your brand visibility',
              highlight: true,
              color: 'secondary.dark' as const,
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          description: [
            {
              text: 'Grow your brand visibility',
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          buttonLabel: 'Learn More',
          href: '/',
        },
        {
          title: [
            {
              text: 'Grow your brand visibility',
              highlight: true,
              color: 'secondary.dark' as const,
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          description: [
            {
              text: 'Grow your brand visibility',
            },
            {
              text: 'Grow your brand visibility',
            },
          ],
          buttonLabel: 'Learn More',
          href: '/',
        },
      ],
    },
    toolsWeUse: {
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
          text: 'To deliver top-notch ',
        },
        {
          text: 'digital marketing',
          highlight: true,
          color: 'secondary.dark' as const,
        },
        {
          text: ' and ',
        },
        {
          text: 'web development services',
          highlight: true,
          color: 'primary.main' as const,
        },
        {
          text: ', we rely on industry-leading tools that ensure the best results for your business. For ',
        },
        {
          text: 'search engine optimization (SEO)',
          highlight: true,
          color: 'secondary.dark' as const,
        },
        {
          text: ', we use tools like ',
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
          text: ' to track performance and optimize your site. For ',
        },
        {
          text: 'pay-per-click (PPC)',
          highlight: true,
          color: 'secondary.dark' as const,
        },
        {
          text: ' advertising, we utilize platforms such as ',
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
          text: ' to target the right audience efficiently. Our ',
        },
        {
          text: 'social media management',
          highlight: true,
          color: 'secondary.dark' as const,
        },
        {
          text: ' strategies are powered by tools like ',
        },
        {
          text: 'Hootsuite',
          highlight: true,
          color: 'primary.main' as const,
        },
        {
          text: ' and ',
        },
        {
          text: 'Buffer',
          highlight: true,
          color: 'primary.main' as const,
        },
        {
          text: ', helping us schedule and analyze posts across different platforms. These tools allow us to deliver effective, data-driven solutions customized to your business needs.',
        },
      ],
    },
    benefits: [
      {
        title: 'Precise Targeting',
        desc: 'Ads are tailored to reach highly specific demographics, interests, and user behaviors.',
        icon: TrendingUp,
      },
      {
        title: 'Cost Control',
        desc: 'Set precise budget limits for maximum ad efficiency and improved ROI.',
        icon: TrendingUp,
      },
      {
        title: 'Faster Results',
        desc: 'Drives traffic and conversions immediately after ads launch.',
        icon: FlashOn,
      },
      {
        title: 'Measurable Success',
        desc: 'Track campaign performance in real-time for better decisions.',
        icon: Analytics,
      },
      {
        title: 'Brand Awareness',
        desc: 'Exposes your brand to a much larger audience, improving visibility.',
        icon: Campaign,
      },
      {
        title: 'Enhanced Engagement',
        desc: 'Promotes interaction through likes, shares, comments, and more.',
        icon: ThumbUp,
      },
      {
        title: 'Coasdst Control',
        desc: 'Set precise budget limits for maximum ad efficiency and improved ROI.',
        icon: TrendingUp,
      },
      {
        title: 'Fasaswdter Results',
        desc: 'Drives traffic and conversions immediately after ads launch.',
        icon: FlashOn,
      },
    ],
  },
};

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug && slug !== 'digital-marketing') notFound();
  return (
    <>
      <HeroSection />
      {/* <EmblaCarousel />
                <ServicesCarousel />
    
                <SliderContinous />                                                                        
                <DigitalSubService />
                */}
      <WhatIsBrandPromotionSection
        tooltip={data[slug].whatIsBrandPromotion.tooltip}
        heading={data[slug].whatIsBrandPromotion.heading}
        description={data[slug].whatIsBrandPromotion.description}
        listDescription={data[slug].whatIsBrandPromotion.listDescription}
        endParagraph={data[slug].whatIsBrandPromotion.endParagraph}
        imgSrc={data[slug].whatIsBrandPromotion.imgSrc}
      />
      <DigitalMarketingStrategySection
        tooltip={data[slug].ourProcess.tooltip}
        description={data[slug].ourProcess.description}
        heading={data[slug].ourProcess.heading}
        ourProcessLeft={data[slug].ourProcess.ourProcessLeft}
        ourProcessRight={data[slug].ourProcess.ourProcessRight}
      />
      <ProblemsBrandPromotionSolvesSection
        tooltip={data[slug].problemsolvedByServices.tooltip}
        heading={data[slug].problemsolvedByServices.heading}
        description={data[slug].problemsolvedByServices.description}
        list={data[slug].problemsolvedByServices.list}
        endparagraph={data[slug].problemsolvedByServices.endparagraph}
        imgSrc={data[slug].problemsolvedByServices.imgSrc}
        alt={data[slug].problemsolvedByServices.alt}
      />
      <GridSection
        title={{
          error: 'BENEFITS OF',
          primary: 'SOCIAL MEDIA ADVERTISING SERVICES',
        }}
        benefits={data[slug].benefits}
      />
      <EmblaMuiCarouselComp
        title={data[slug].caraouselData.title}
        cards={data[slug].caraouselData.carouselList}
      />
      <SliderContinous
        title={data[slug].toolsWeUse.title}
        description={data[slug].toolsWeUse.description}
        logos={data[slug].toolsWeUse.logos}
      />
      <ServiceContact />
      <TestmonialSection />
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
        faqData={data[slug].faq}
      />

      <Footer />
    </>
  );
}
