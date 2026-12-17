'use client';

import React from 'react';
// import PlansSection from '@/app/plans/_components/PlansSection';
// import EmblaCarousel from '@/app/test/_components/SwiperComponent';
import SliderContinous from '@/app/test/_components/SliderContinous';
import PricingCard from '@/app/test/_components/PricingCard';
// import { Box, Typography } from '@mui/material';
import EmblaMuiCarouselComp from '@/app/test2/_components/EmblaMuiCarouselComp';
import Footer from '@/app/_components/Footer';
// import { toolsWeUseData, websiteFaqData } from '@/app/test/page';
import WebsiteDevelopmentFAQSection from '@/app/services/web-development/_components/WebsiteDevelopmentFAQSection';
import {
  TrendingUp,
  FlashOn,
  Analytics,
  Campaign,
  ThumbUp,
  SvgIconComponent,
} from '@mui/icons-material';
// import GridSection from '@/app/plans/_components/GridSection';
// import { smoPackages } from '@/app/test/_components/PlanPricing';
import CoverSection from './CoverSection';
import OurStrength from './OurStrength';

const plansSectionData = {
  sectionOne: {
    error: 'web Design',
    errorColor: 'secondary.dark' as const,
    primary: 'web Design',
    primaryColor: 'primary.main' as const,
    coverImage: '/web-design.jpg',
  },
  SectionTwo: {
    packageList: {
      perMonth: [
        {
          planName: 'LITE',
          price: '₹25,000',
          priceSuffix: '/Month',
          category: 'Small Business',
          features: [
            'Dedicated Social Media Executive, Shared Graphic Designer, Copy Writer',
            'Account setup on 4 platforms, no integration with website',
            'Monthly Content calendar, 8 posts/month, 2 times/week',
            'One-time Competitor Analysis',
            '1-hour monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 1 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 0 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: false },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google Ads Only' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: false },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 100000 },
                { label: 'CPC Optimization', value: false },
                { label: 'CPA Optimization', value: false },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Basic' },
                { label: 'Strategy', value: 'Basic' },
                { label: 'Real-Time Monitoring', value: false },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Basic' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '1 hour' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'STANDARD',
          price: '₹50,000',
          priceSuffix: '/Month',
          category: 'Moderate Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Graphic Designer',
            'Account setup on 4 platforms, no integration with website',
            'Bi-weekly content calendar, 16 posts/month, 4 times/week',
            'Bi-annual Competitor Analysis, Basic Crisis Management',
            '2 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: true,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ADVANCE',
          price: '₹100,000',
          priceSuffix: '/Month',
          category: 'Ecommerce / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on 5 platforms, Integration with website',
            'Weekly content calendar, up to 25 posts/month, Daily posting',
            'Quarterly Competitor Analysis, Advanced Crisis Management',
            '4 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ENTERPRISE',
          price: '₹150,000',
          priceSuffix: '/Month',
          category: 'Brands / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on All major platforms, custom Integration with website',
            'Daily content calendar, up to 50 posts/month, Custom set',
            'Monthly Competitor Analysis, Comprehensive Crisis management, Multi-channel support',
            '8 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
      ],
      threeMonths: [
        {
          planName: 'LITE',
          originalPrice: '₹25,000',
          discountLabel: '10% Off',
          price: '₹22,500',
          priceSuffix: '/Month',
          category: 'Small Business',
          features: [
            'Dedicated Social Media Executive, Shared Graphic Designer, Copy Writer',
            'Account setup on 4 platforms, no integration with website',
            'Monthly Content calendar, 8 posts/month, 2 times/week',
            'One-time Competitor Analysis',
            '1-hour monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'STANDARD',
          originalPrice: '₹50,000',
          discountLabel: '10% Off',
          price: '₹45,000',
          priceSuffix: '/Month',
          category: 'Moderate Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Graphic Designer',
            'Account setup on 4 platforms, no integration with website',
            'Bi-weekly content calendar, 16 posts/month, 4 times/week',
            'Bi-annual Competitor Analysis, Basic Crisis Management',
            '2 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: true,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ADVANCE',
          originalPrice: '₹100,000',
          discountLabel: '10% Off',
          price: '₹90,000',
          priceSuffix: '/Month',
          category: 'Ecommerce / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on 5 platforms, Integration with website',
            'Weekly content calendar, up to 25 posts/month, Daily posting',
            'Quarterly Competitor Analysis, Advanced Crisis Management',
            '4 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ENTERPRISE',
          originalPrice: '₹150,000',
          discountLabel: '10% Off',
          price: '₹135,000',
          priceSuffix: '/Month',
          category: 'Brands / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on All major platforms, custom Integration with website',
            'Daily content calendar, up to 50 posts/month, Custom set',
            'Monthly Competitor Analysis, Comprehensive Crisis management, Multi-channel support',
            '8 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
      ],
      halfYearly: [
        {
          planName: 'LITE',
          originalPrice: '₹25,000',
          discountLabel: '20% Off',
          price: '₹20,000',
          priceSuffix: '/Month',
          category: 'Small Business',
          features: [
            'Dedicated Social Media Executive, Shared Graphic Designer, Copy Writer',
            'Account setup on 4 platforms, no integration with website',
            'Monthly Content calendar, 8 posts/month, 2 times/week',
            'One-time Competitor Analysis',
            '1-hour monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'STANDARD',
          originalPrice: '₹50,000',
          discountLabel: '20% Off',
          price: '₹40,000',
          priceSuffix: '/Month',
          category: 'Moderate Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Graphic Designer',
            'Account setup on 4 platforms, no integration with website',
            'Bi-weekly content calendar, 16 posts/month, 4 times/week',
            'Bi-annual Competitor Analysis, Basic Crisis Management',
            '2 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: true,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ADVANCE',
          originalPrice: '₹100,000',
          discountLabel: '20% Off',
          price: '₹80,000',
          priceSuffix: '/Month',
          category: 'Ecommerce / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on 5 platforms, Integration with website',
            'Weekly content calendar, up to 25 posts/month, Daily posting',
            'Quarterly Competitor Analysis, Advanced Crisis Management',
            '4 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ENTERPRISE',
          originalPrice: '₹150,000',
          discountLabel: '20% Off',
          price: '₹120,000',
          priceSuffix: '/Month',
          category: 'Brands / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on All major platforms, custom Integration with website',
            'Daily content calendar, up to 50 posts/month, Custom set',
            'Monthly Competitor Analysis, Comprehensive Crisis management, Multi-channel support',
            '8 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
      ],
      yearly: [
        {
          planName: 'LITE',
          originalPrice: '₹25,000',
          discountLabel: '30% Off',
          price: '₹17,500',
          priceSuffix: '/Month',
          category: 'Small Business',
          features: [
            'Dedicated Social Media Executive, Shared Graphic Designer, Copy Writer',
            'Account setup on 4 platforms, no integration with website',
            'Monthly Content calendar, 8 posts/month, 2 times/week',
            'One-time Competitor Analysis',
            '1-hour monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'STANDARD',
          originalPrice: '₹50,000',
          discountLabel: '30% Off',
          price: '₹35,000',
          priceSuffix: '/Month',
          category: 'Moderate Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Graphic Designer',
            'Account setup on 4 platforms, no integration with website',
            'Bi-weekly content calendar, 16 posts/month, 4 times/week',
            'Bi-annual Competitor Analysis, Basic Crisis Management',
            '2 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: true,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ADVANCE',
          originalPrice: '₹100,000',
          discountLabel: '30% Off',
          price: '₹70,000',
          priceSuffix: '/Month',
          category: 'Ecommerce / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on 5 platforms, Integration with website',
            'Weekly content calendar, up to 25 posts/month, Daily posting',
            'Quarterly Competitor Analysis, Advanced Crisis Management',
            '4 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
        {
          planName: 'ENTERPRISE',
          originalPrice: '₹150,000',
          discountLabel: '30% Off',
          price: '₹105,000',
          priceSuffix: '/Month',
          category: 'Brands / High Competition',
          features: [
            'Dedicated Social Media Executive & Assistant, Shared Account Manager',
            'Account setup on All major platforms, custom Integration with website',
            'Daily content calendar, up to 50 posts/month, Custom set',
            'Monthly Competitor Analysis, Comprehensive Crisis management, Multi-channel support',
            '8 hours monthly strategy consultation and PRP',
          ],
          isPopularPlan: false,
          sections: [
            {
              title: 'Resources',
              items: [
                { label: 'Dedicated Resources', value: 2 },
                { label: 'SE Ads Executive', value: 1 },
                { label: 'Asst. Executive', value: 1 },
                { label: 'Shared Resources', value: 2 },
                { label: 'Account Manager', value: false },
                { label: 'Graphic Designer', value: 1 },
                { label: 'Copy Writer', value: 1 },
              ],
            },
            {
              title: 'Initial Setup & Strategy',
              items: [
                { label: 'WhatsApp Group Creation - Team Collaboration', value: true },
                { label: '0 Day Report for MOM Growth Comparison', value: true },
                { label: 'Business Brief Meeting', value: true },
                { label: 'Account Creation/Overhaul', value: true },
                { label: 'Keyword Research', value: true },
                { label: 'Ad Extensions Setup', value: true },
                { label: 'Audience Research', value: true },
                { label: 'Retargeting Setup', value: 'Basic' },
                { label: 'Google Analytics Integration', value: true },
                { label: 'Conversion Tracking Setup', value: true },
              ],
            },
            {
              title: 'Ad Creation & Optimization',
              items: [
                { label: 'Ad Platforms Included', value: 'Google + Bing Ads' },
                { label: 'Search Ads', value: true },
                { label: 'Performance Max', value: false },
                { label: 'Display Network Advertising', value: true },
                { label: 'YouTube Video Advertising', value: false },
                { label: 'Google Shopping Campaigns', value: false },
                { label: 'App Campaigns', value: false },
                { label: 'GMB Ads', value: true },
                { label: 'Dynamic Search Ads', value: true },
              ],
            },
            {
              title: 'Targeting & Retargeting',
              items: [
                { label: 'Geographic Targeting', value: true },
                { label: 'Demographic Targeting', value: true },
                { label: 'Interest-Based Targeting', value: true },
                { label: 'Behavioral Targeting', value: true },
                { label: 'Retargeting Campaign Setup', value: true },
                { label: 'Budget Management', value: true },
                { label: 'Max. Ads Budget Management', value: 150000 },
                { label: 'CPC Optimization', value: true },
                { label: 'CPA Optimization', value: true },
              ],
            },
            {
              title: 'Analytics and Reporting',
              items: [
                { label: 'Planning', value: 'Intermediate' },
                { label: 'Strategy', value: 'Intermediate' },
                { label: 'Real-Time Monitoring', value: true },
                { label: 'Weekly Performance Reports', value: false },
                { label: 'In-depth Monthly Reports', value: true },
                { label: 'Conversion Tracking', value: 'Advanced' },
                { label: 'ROAS Analysis', value: true },
                { label: 'Daily Updates in Group', value: false },
              ],
            },
            {
              title: 'Support & Consultation',
              items: [
                { label: 'Phone Support', value: true },
                { label: 'Chat Support', value: true },
                { label: 'Email Support', value: true },
                { label: 'Monthly Consultation', value: '2 hours' },
                { label: 'PRP (Performance Review & Planning)', value: 'Monthly' },
              ],
            },
          ],
        },
      ],
    },
  },
  sectionThree: {
    titles: [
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
  sectionFour: {
    toolsWeUseList: {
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
  },
  sectionFive: {
    titles: [
      {
        text: 'BENEFITS OF ',
        highlight: true,
        color: 'secondary.dark' as const,
      },
      {
        text: ' SOCIAL MEDIA ADVERTISING SERVICE',
        highlight: true,
        color: 'primary.main' as const,
      },
    ],
    benefitList: [
      {
        title: 'Precise Targeting',
        desc: [
          { text: 'Ads are tailored to reach highly specific ' },
          { text: 'demographics', highlight: true, color: 'secondary.dark' as const },
          { text: ', ' },
          { text: 'interests', highlight: true, color: 'primary.main' as const },
          { text: ', and ' },
          { text: 'user behaviors', highlight: true, color: 'secondary.dark' as const },
          { text: '.' },
        ],
        icon: TrendingUp,
      },
      {
        title: 'Cost Control',
        desc: [
          { text: 'Set precise ' },
          { text: 'budget limits', highlight: true, color: 'secondary.dark' as const },
          { text: ' for maximum ad efficiency and improved ' as const },
          { text: 'ROI', highlight: true, color: 'primary.main' as const },
          { text: '.' },
        ],
        icon: TrendingUp,
      },
      {
        title: 'Faster Results',
        desc: [
          { text: 'Drives ' },
          { text: 'traffic', highlight: true, color: 'primary.main' as const },
          { text: ' and ' },
          { text: 'conversions', highlight: true, color: 'secondary.dark' as const },
          { text: ' immediately after ads launch.' },
        ],
        icon: FlashOn,
      },
      {
        title: 'Measurable Success',
        desc: [
          { text: 'Track ' },
          { text: 'campaign performance', highlight: true, color: 'secondary.dark' as const },
          { text: ' in real-time for better decisions.' },
        ],
        icon: Analytics,
      },
      {
        title: 'Brand Awareness',
        desc: [
          { text: 'Exposes your brand to a much larger ' },
          { text: 'audience', highlight: true, color: 'primary.main' as const },
          { text: ', improving visibility.' },
        ],
        icon: Campaign,
      },
      {
        title: 'Enhanced Engagement',
        desc: [
          { text: 'Promotes interaction through ' },
          { text: 'likes, shares, comments', highlight: true, color: 'secondary.dark' as const },
          { text: ', and more.' },
        ],
        icon: ThumbUp,
      },
      {
        title: 'Cost Control',
        desc: [
          { text: 'Set precise ' },
          { text: 'budget limits', highlight: true, color: 'secondary.dark' as const },
          { text: ' for maximum ad efficiency and improved ' },
          { text: 'ROI', highlight: true, color: 'primary.main' as const },
          { text: '.' },
        ],
        icon: TrendingUp,
      },
      {
        title: 'Faster Results',
        desc: [
          { text: 'Drives ' },
          { text: 'traffic', highlight: true, color: 'primary.main' as const },
          { text: ' and ' },
          { text: 'conversions', highlight: true, color: 'secondary.dark' as const },
          { text: ' immediately after ads launch.' },
        ],
        icon: FlashOn,
      },
    ],
  },
  sectionSix: {
    title: [
      {
        text: 'Frequently ',
        highlight: true,
        color: 'secondary.dark' as const,
      },
      {
        text: 'Asked Questions',
        highlight: true,
        color: 'primary.main' as const,
      },
    ],
    websiteFaqData: [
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
  },
};

export default function Index() {
  return (
    <>
      <CoverSection
        titleOne={plansSectionData.sectionOne.error}
        titleTwo={plansSectionData.sectionOne.primary}
        ImageStr={plansSectionData.sectionOne.coverImage}
        errorColor={plansSectionData.sectionOne.errorColor}
        primaryColor={plansSectionData.sectionOne.primaryColor}
      />
      <PricingCard packageList={plansSectionData.SectionTwo.packageList} />
      {/* <PlansSection /> */}
      <EmblaMuiCarouselComp
        title={plansSectionData.sectionThree.titles}
        cards={plansSectionData.sectionThree.carouselList}
      />
      <SliderContinous
        title={plansSectionData.sectionFour.toolsWeUseList.title}
        description={plansSectionData.sectionFour.toolsWeUseList.description}
        logos={plansSectionData.sectionFour.toolsWeUseList.logos}
      />
      <OurStrength
        benefits={plansSectionData.sectionFive.benefitList}
        titles={plansSectionData.sectionFive.titles}
      />
      <WebsiteDevelopmentFAQSection
        title={plansSectionData.sectionSix.title}
        faqData={plansSectionData.sectionSix.websiteFaqData}
      />
      <Footer />
    </>
  );
}
