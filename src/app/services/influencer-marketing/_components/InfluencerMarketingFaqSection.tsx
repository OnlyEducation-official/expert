'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Chip from '@mui/material/Chip';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const INFLUENCER_FAQS = [
  {
    q: 'Do you work with micro or macro influencers?',
    a: 'Both. We choose creators based on audience fit and campaign goals. Micro influencers often deliver stronger trust and niche engagement, while macro creators help with reach and awareness.',
  },
  {
    q: 'How do you avoid fake followers and low-quality creators?',
    a: 'We vet creators for engagement quality, audience relevance, and authenticity signals. We avoid suspicious patterns like inflated likes, bot-like comments, and inconsistent audience behavior.',
  },
  {
    q: 'How long does an influencer campaign take?',
    a: 'Typical campaigns take 2–4 weeks depending on creator availability, content approvals, and deliverables. Larger campaigns or ambassador programs may run longer.',
  },
  {
    q: 'Do you handle creator outreach and negotiations?',
    a: 'Yes. We handle outreach, negotiations, timelines, coordination, and deliverable tracking so execution stays smooth and controlled.',
  },
  {
    q: 'Do we get to approve content before it goes live?',
    a: 'Yes. We set approval workflows and brand guidelines. Final flow depends on platform best practices and the agreed collaboration format.',
  },
  {
    q: 'Can we reuse influencer content for ads and our website?',
    a: 'Yes, if usage rights are included in the agreement. We always define usage rights clearly so you can reuse content legally and safely.',
  },
  {
    q: 'How do you measure influencer campaign success?',
    a: 'We track results based on campaign goals—reach, engagement quality, website clicks, enquiries, tracked links, coupon usage, and other measurable actions where applicable.',
  },
  {
    q: 'What budget is required to start influencer marketing?',
    a: 'Budgets vary depending on platform, creator tier, and deliverables. We can start with a test campaign to validate creator fit and performance before scaling.',
  },
];

export default function InfluencerMarketingFaqSection() {
  return (
    <Box
      component="section"
      id="influencer-faqs"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, textAlign: 'left' }}>
          <Chip
            label="FAQs"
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
              lineHeight: 1.2,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              color: 'primary.main',
            }}
          >
            Frequently Asked Questions
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Common questions brands ask before starting influencer marketing.
          </Typography>
        </Stack>

        {/* Accordions */}
        <Stack spacing={1.4}>
          {INFLUENCER_FAQS.map((item, index) => (
            <Accordion
              key={item.q}
              defaultExpanded={index === 0}
              sx={{
                borderRadius: 2,
                '&:before': { display: 'none' },
                border: '2.5px solid',
                borderColor: '#00000077',
                '&.Mui-expanded': {
                  borderRadius: 2,
                  border: '2.5px solid',
                  borderColor: 'primary.main',
                  backgroundColor: '#E59A2712',
                  color: 'primary.main',
                },
                /* Expand icon color + rotation when expanded */
                '& .MuiAccordionSummary-expandIconWrapper': {
                  color: 'primary.main',
                  transition: 'transform 200ms ease, color 200ms ease',
                },

                '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
                  color: 'secondary.dark',
                  transform: 'rotate(180deg)',
                },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'red' }} />}>
                <Typography sx={{ fontWeight: 800 }}>{item.q}</Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>{item.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
