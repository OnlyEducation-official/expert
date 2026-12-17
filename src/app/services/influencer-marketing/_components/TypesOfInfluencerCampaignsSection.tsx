'use client';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const CAMPAIGN_TYPES = [
  {
    title: 'Brand Awareness Campaigns',
    description:
      'Designed to introduce your brand to new audiences through trusted creator voices and organic storytelling.',
    outcome: 'Visibility & recall',
  },
  {
    title: 'Product Launch Campaigns',
    description:
      'Influencer-led launches that create early buzz, social proof, and initial traction for new products or services.',
    outcome: 'Buzz & discovery',
  },
  {
    title: 'UGC & Content Collaborations',
    description:
      'Creator-generated content that brands can reuse across ads, websites, and social media.',
    outcome: 'Content assets',
  },
  {
    title: 'Performance-Driven Campaigns',
    description:
      'Campaigns focused on clicks, sign-ups, or sales using tracked links and creator-led conversions.',
    outcome: 'Conversions',
  },
  {
    title: 'Event & Offline Amplification',
    description:
      'Influencers extend the reach of events, launches, or offline activations through real-time content.',
    outcome: 'Extended reach',
  },
  {
    title: 'Long-Term Ambassador Programs',
    description:
      'Ongoing partnerships that build consistent brand presence and deeper trust over time.',
    outcome: 'Brand loyalty',
  },
];

function CampaignTypeCard({
  title,
  description,
  outcome,
}: {
  title: string;
  description: string;
  outcome: string;
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '1px solid',
        borderColor: '#161616',
        borderStyle: 'solid',
        borderWidth: '2.5px',
        backgroundColor: 'background.default',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Stack spacing={1.2}>
        <Typography
          component="h3"
          sx={{ fontWeight: 900, fontSize: '1.45rem', color: 'primary.main' }}
        >
          {title}
        </Typography>

        <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>{description}</Typography>

        {/* Outcome tag */}
        <Box
          sx={{
            mt: 'auto',
            pt: 1,
            display: 'inline-flex',
            alignItems: 'center',
            px: 1.5,
            py: 0.6,
            width: 'fit-content',
          }}
        >
          <Typography
            sx={{
              fontSize: 13,
              fontWeight: 700,
              color: 'text.secondary',
              borderRadius: 999,
              border: '2.5px solid black',
              padding: 0.5,
              px: 1.5,
              py: 0.6,
            }}
          >
            {outcome}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}

export default function TypesOfInfluencerCampaignsSection() {
  return (
    <Box
      component="section"
      id="types-of-influencer-campaign"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="CAMPAIGN TYPES"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid',
              borderColor: 'rgba(229,154,39,0.22)',
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              lineHeight: 1.15,
              fontSize: { xs: '1.8rem', md: '2.3rem' },
              color: 'primary.main',
            }}
          >
            Types of Influencer Campaigns We Run
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Different business goals require different influencer strategies. We design campaigns
            based on what you want to achieve — not one-size-fits-all formats.
          </Typography>
        </Stack>

        {/* Grid */}
        <Grid container spacing={2.5}>
          {CAMPAIGN_TYPES.map((item) => (
            <Grid
              component="article"
              key={item.title}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >
              <CampaignTypeCard
                title={item.title}
                description={item.description}
                outcome={item.outcome}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
