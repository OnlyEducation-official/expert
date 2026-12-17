'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Chip from '@mui/material/Chip';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';

const faqs = [
  {
    i: 0,
    q: 'What is digital marketing and how does it help my business?',
    a: 'Digital marketing refers to promoting your business through online channels such as Google search, social media platforms, websites, content, and paid advertising. It helps businesses reach the right audience, generate leads, increase sales, and build long-term brand visibility in a measurable and cost-effective way.',
  },
  {
    i: 1,
    q: 'How long does digital marketing take to show results?',
    a: 'The timeline depends on the channel used. Paid advertising can generate leads or sales within weeks, while SEO and content marketing usually take 3–6 months to show consistent results. A well-structured digital marketing strategy balances short-term performance with long-term growth.',
  },
  {
    i: 2,
    q: 'How much does digital marketing cost?',
    a: 'Digital marketing costs vary based on business goals, competition, platforms used, and ad spend. There is no fixed price because strategies are customized. We recommend aligning budget with expected outcomes such as lead volume, customer acquisition cost, and revenue potential.',
  },
  {
    i: 3,
    q: 'Is digital marketing suitable for small and local businesses?',
    a: 'Yes. Digital marketing is highly effective for small and local businesses when done strategically. Local SEO, location-based ads, and conversion-focused landing pages help attract customers searching for services near them, making digital marketing one of the most scalable options for local growth.',
  },
  {
    i: 4,
    q: 'What is the difference between digital marketing and traditional marketing?',
    a: 'Traditional marketing relies on offline channels like newspapers, hoardings, and TV, where tracking performance is difficult. Digital marketing allows precise targeting, real-time performance tracking, budget control, and measurable ROI, making it more efficient and adaptable.',
  },
  {
    i: 5,
    q: 'Do you guarantee leads or sales?',
    a: 'No ethical digital marketing agency can guarantee exact results because outcomes depend on market conditions, competition, budget, and product-market fit. What we do guarantee is a structured strategy, transparent tracking, continuous optimization, and data-driven decision-making.',
  },
  {
    i: 6,
    q: 'Which digital marketing services do I actually need?',
    a: 'The right mix depends on your business model. Some businesses need paid ads for quick acquisition, others benefit more from SEO and content. During consultation, we assess your goals, audience behavior, and growth stage to recommend only what makes sense.',
  },
  {
    i: 7,
    q: 'How do you measure success in digital marketing?',
    a: 'Success is measured using meaningful metrics such as cost per lead, conversion rate, return on ad spend (ROAS), revenue impact, and lead quality. Vanity metrics like likes or impressions are secondary and only useful when aligned with business goals.',
  },
  {
    i: 8,
    q: 'Can digital marketing work without a strong website?',
    a: 'A weak website often limits digital marketing performance. Ads and SEO drive traffic, but conversions happen on your website or landing pages. That’s why we focus on conversion optimization, speed, messaging clarity, and tracking alongside campaigns.',
  },
  {
    i: 9,
    q: 'Why should I hire a digital marketing agency instead of doing it in-house?',
    a: 'Hiring an agency gives you access to specialized skills, tools, and experience across multiple industries. It reduces trial-and-error costs and ensures strategies are based on proven frameworks rather than assumptions or isolated efforts.',
  },
];

export default function DigitalMarketingFAQsSection() {
  return (
    <Box
      id="digital-marketing-faqs"
      component="section"
      sx={{
        py: { xs: 7, sm: 9 },
        scrollMarginTop: 96,
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.5} sx={{ mb: { xs: 4, sm: 5 } }}>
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
              fontWeight: 950,
              fontSize: { xs: 26, sm: 32, md: 36 },
              lineHeight: 1.2,
              color: '#161616',
            }}
          >
            Frequently Asked Questions About Digital Marketing
          </Typography>

          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.9,
            }}
          >
            These are some of the most common questions businesses ask before investing in digital
            marketing services. Clear answers help you make informed decisions with realistic
            expectations.
          </Typography>
        </Stack>

        {/* FAQ Accordions */}
        <Stack spacing={1.5}>
          {faqs.map((faq) => (
            <Accordion
              key={faq.i}
              disableGutters
              elevation={0}
              sx={{
                borderRadius: 2,
                '&:before': { display: 'none' },
                border: '2.5px solid',
                borderColor: '#00000077',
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
              <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                <Typography
                  sx={{
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {faq.q}
                </Typography>
              </AccordionSummary>

              <AccordionDetails>
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: 15,
                    lineHeight: 1.9,
                  }}
                >
                  {faq.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
