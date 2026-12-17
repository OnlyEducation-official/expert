'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

const campaignTypes = [
  {
    title: 'Lead Generation Campaigns',
    description:
      'Designed to capture qualified leads using targeted messaging, optimized landing pages, and conversion-focused funnels.',
    outcome: 'Enquiries • Calls • Form Submissions',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/lead_generation_campaign_06c3acc7c8.png',
  },
  {
    title: 'Sales & Conversion Campaigns',
    description:
      'Focused on driving purchases and transactions by targeting high-intent audiences with strong offers and remarketing.',
    outcome: 'Sales • Revenue • ROAS',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/sales_and_conversion_campaign_e26c59cbbc.png',
  },
  {
    title: 'Brand Awareness Campaigns',
    description:
      'Built to increase visibility, reach, and recall for your brand across relevant audiences and platforms.',
    outcome: 'Reach • Impressions • Recall',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/brand_awareness_campaign_0266d94953.png',
  },
  {
    title: 'Product or Service Launch Campaigns',
    description:
      'Structured campaigns to create demand, build anticipation, and drive early traction for new offerings.',
    outcome: 'Launch Visibility • Early Adoption',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/remarketing_and_retargeting_campaign_1e8bdbdbce.png',
  },
  {
    title: 'Remarketing & Retargeting Campaigns',
    description:
      'Re-engaging users who’ve already interacted with your brand to improve conversions and lower acquisition costs.',
    outcome: 'Repeat Visits • Conversions',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/remarketing_and_retargeting_campaign_1e8bdbdbce.png',
  },
  {
    title: 'Seasonal & Festive Campaigns',
    description:
      'Time-bound campaigns aligned with festivals, sales periods, or business cycles to maximize short-term impact.',
    outcome: 'Peak Sales • Timely Leads',
    image:
      'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/seasonal_and_festive_campaign_2d7e415a18.png',
  },
];

function CampaignTypeCard({
  title,
  description,
  outcome,
  image,
}: {
  title: string;
  description: string;
  outcome: string;
  image: string;
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.5px solid',
        borderColor: '#000',
        backgroundColor: 'background.paper',
        transition: 'all 220ms ease',
        display: 'flex',
        bgcolor: '#161616',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        '&:hover': {
          bgcolor: 'white', // keep same bg
          border: '2.5px solid #000',
          boxShadow: '0px 4px 10px white',
          transform: 'translateY(-1px)', // optional polish
          '& .MuiTypography-root': {
            color: '#000',
          },
        },
      }}
    >
      {/* Top Image */}
      <Box
        sx={{
          width: 100,
          height: 100,
          display: 'grid',
          placeItems: 'center',
          overflow: 'hidden',
        }}
      >
        <Image
          src={image}
          alt={`${title} logo`}
          width={100}
          height={100}
          style={{ objectFit: 'contain' }}
        />
      </Box>

      {/* Content */}
      <Stack spacing={1.2} sx={{ flexGrow: 1 }}>
        <Typography
          component="h3"
          variant="h4"
          sx={{
            fontWeight: 900,
            fontSize: '1.15rem',
            color: '#e3e3e3',
          }}
        >
          {title}
        </Typography>

        <Typography
          component="p"
          variant="body2"
          sx={{ lineHeight: 1.75, color: '#e3e3e3', fontWeight: 600 }}
        >
          {description}
        </Typography>

        {/* Outcome tag */}
        <Box
          component="div"
          sx={{
            mt: 'auto',
            pt: 1,
            display: 'inline-flex',
            alignItems: 'center',
            borderRadius: 999,
            px: 1.3,
            py: 0.6,
            border: '2.5px solid',
            borderColor: '#1F1F1F',
            backgroundColor: 'background.default',
            width: 'fit-content',
          }}
        >
          <Typography component="strong" sx={{ fontSize: 13, fontWeight: 700, color: '#161616' }}>
            {outcome}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}

export default function CampaignTypesSection() {
  return (
    <Box
      component="section"
      id="campaign-types"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'primary.main',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="OUR CAMPAIGNS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '2px solid white',
              color: 'white',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              '&:hover': {
                bgcolor: 'rgba(229,154,39, 0.34)', // keep same bg
                border: '2px solid white',
                // boxShadow: '0px 10px 5px white',
                transform: 'translateY(-3px)', // optional polish
                transition: 'all 220ms ease',
              },
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'white',
            }}
          >
            Types of Campaign Marketing We Handle
          </Typography>

          <Typography component="p" sx={{ lineHeight: 1.85, color: 'white' }}>
            Every campaign is built around a specific business goal. We design and manage different
            types of campaigns depending on what you want to achieve.
          </Typography>
        </Stack>

        {/* Cards */}
        <Grid container spacing={2.5}>
          {campaignTypes.map((item) => (
            <Grid
              key={item.title}
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <CampaignTypeCard
                title={item.title}
                description={item.description}
                outcome={item.outcome}
                image={item.image}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
