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

const FAQS = [
  {
    q: 'How much budget do I need to start a campaign?',
    a: 'There’s no one-size-fits-all number. The right budget depends on your industry, competition, target location, and campaign goal. We usually recommend starting with a test budget to validate performance before scaling.',
  },
  {
    q: 'How long does it take to see results from campaign marketing?',
    a: 'Initial data starts coming in within the first few days. Meaningful insights usually take 2–4 weeks, while stable performance and optimization happen over 1–3 months depending on the campaign type.',
  },
  {
    q: 'Do you guarantee leads or sales?',
    a: 'We don’t offer unrealistic guarantees. What we do guarantee is a structured strategy, clean tracking, continuous optimization, and transparent reporting—so decisions are based on real performance data.',
  },
  {
    q: 'Which platforms do you recommend: Google Ads or Meta Ads?',
    a: 'It depends on your audience intent and buying behavior. Search-driven businesses perform better on Google, while discovery and demand-generation campaigns often work better on Meta. We recommend platforms based on data, not preference.',
  },
  {
    q: 'Will you also create landing pages and creatives?',
    a: 'Yes. Campaign performance depends heavily on messaging and landing experience. We either optimize your existing assets or create campaign-specific creatives and landing flows when required.',
  },
  {
    q: 'How do you track campaign performance?',
    a: 'We use proper tracking via Google Tag Manager, conversion events, and analytics tools. You’ll know exactly where leads or sales are coming from and how your budget is being spent.',
  },
  {
    q: 'Can I pause or change campaigns midway?',
    a: 'Yes. Campaigns are flexible. We regularly review performance and can pause, adjust targeting, change creatives, or reallocate budget based on what the data shows.',
  },
  {
    q: 'Is campaign marketing suitable for small businesses?',
    a: 'Absolutely—if done strategically. We design campaigns that fit your budget and growth stage instead of pushing aggressive spend from day one.',
  },
];

export default function CampaignFAQSection() {
  return (
    <Box
      component="section"
      id="campaign-faqs"
      aria-labelledby="campaign-faq-heading"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 } }}>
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
            id="Frequently Asked Questions"
            sx={{
              position: 'relative',
              fontWeight: 900,
              fontSize: { xs: '1.8rem', md: '2.2rem' },
              lineHeight: 1.2,
              color: 'primary.main',
            }}
          >
            Frequently Asked Questions
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
            Common questions clients ask before starting campaign marketing.
          </Typography>
        </Stack>

        {/* FAQ Accordions */}
        <Box component="dl">
          <Stack spacing={1.4}>
            {FAQS.map((item, index) => (
              <Accordion
                key={item.q}
                component="article"
                defaultExpanded={index === 0}
                sx={{
                  borderRadius: 2,
                  '&:before': { display: 'none' },
                  border: '1px solid',
                  borderColor: 'divider',
                  '&.Mui-expanded': {
                    borderRadius: 2,
                    border: '2.5px solid',
                    borderColor: 'primary.main',
                    backgroundColor: 'rgba(229,154,39,0.04)',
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
                <AccordionSummary component="dt" expandIcon={<ExpandMoreIcon />}>
                  <Typography component="h3" sx={{ fontWeight: 800 }}>
                    {item.q}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails>
                  <Box component="dd" sx={{ m: 0 }}>
                    <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                      {item.a}
                    </Typography>
                  </Box>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
