export type PlanDetailsSection = {
  title: string;
  items: {
    label: string;
    value: string | number | boolean;
  }[];
};

export type PlanDetails = {
  planName: string;
  sections: PlanDetailsSection[];
};

export const digiMarkLitePlanDetails: Record<string, PlanDetails> = {
  LITE: {
    planName: 'LITE',
    sections: [
      {
        title: 'Resources',
        items: [
          { label: 'Dedicated Resources', value: 1 },
          { label: 'Digital Marketing Executive', value: 1 },
          { label: 'Asst. Digital Marketing Executive', value: false },
          { label: 'Shared Resources', value: 2 },
          { label: 'Digital Marketing Manager', value: 1 },
          { label: 'Project Manager', value: false },
          { label: 'Graphic Designer', value: 1 },
          { label: 'Content Writer', value: "Client's side (or pay separately)" },
          { label: 'Web Developer', value: "Client's side (or pay separately)" },
        ],
      },

      {
        title: 'Initial Setup & Analysis',
        items: [
          { label: 'WhatsApp Group Creation', value: true },
          { label: '0 Day Report for MOM Growth Comparison', value: true },
          { label: 'Analytics Setup and Review', value: true },
          { label: 'Social Media Setup and Review', value: true },
          { label: 'Google Ads Setup and Review', value: true },
          { label: 'GMB Setup and Review', value: true },
          { label: 'Website Indexing Check', value: true },
          { label: 'Business Brief Meeting', value: true },
        ],
      },

      {
        title: 'SEO Services',
        items: [
          { label: 'Initial SEO Audit', value: 'Basic' },
          { label: 'On-Page SEO', value: '20 Pages' },
          { label: 'Off-Page SEO', value: 'Basic Backlinks' },
          { label: 'Technical SEO', value: 'Basic' },
          { label: 'Keyword Research', value: '100 Keywords' },
          { label: 'SEO Content Optimization', value: '20 Pages' },
        ],
      },

      {
        title: 'Local SEO',
        items: [
          { label: 'Listing', value: 'Basic Listing' },
          { label: 'GMB Setup and Optimization', value: true },
          { label: 'Google Map Integration on website', value: false },
          { label: 'GMB Posts', value: false },
          { label: 'NAP Syndication & Local Citations', value: 5 },
          { label: 'Local Classifieds', value: 3 },
        ],
      },

      {
        title: 'Google Ads Management',
        items: [
          { label: 'Google Ads Setup', value: 'Basic' },
          { label: 'Ad Campaign Management', value: '1 Campaign' },
          { label: 'Monthly Budget Handling', value: 'Up to ₹15,000' },
          { label: 'Ad Performance Optimization', value: 'Monthly Review' },
          { label: 'Keyword Bidding Strategy', value: 'Basic' },
        ],
      },

      {
        title: 'Social Media Marketing (SMM)',
        items: [
          { label: 'Social Media Strategy', value: 'Basic' },
          { label: 'Account Setup', value: '2 Platforms' },
          { label: 'Content Posts', value: '8 Posts/Month' },
          { label: 'Engagement Tactics', value: 'Basic Engagement' },
          { label: 'Paid Social Campaigns', value: false },
          { label: 'Social Media Analytics', value: false },
        ],
      },
    ],
  },
};
