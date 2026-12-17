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

const SEO_FAQS = [
  {
    q: 'How long does SEO take to show results?',
    a: `SEO is a long-term channel. Small improvements can happen within 4–8 weeks (technical fixes and on-page changes), but meaningful growth typically takes 3–6 months depending on competition, your website’s current health, and how aggressively content is produced.`,
  },
  {
    q: 'Do you guarantee #1 rankings on Google?',
    a: `No ethical agency should guarantee #1 rankings because Google’s algorithm and competitors change constantly. What we do guarantee is a transparent process, measurable improvements, and best-practice execution focused on sustainable growth.`,
  },
  {
    q: 'What’s included in your SEO service?',
    a: `Our SEO typically includes an audit, keyword & competitor research, on-page SEO, technical SEO fixes, content optimization, internal linking improvements, and monthly reporting. The exact scope is finalized after the initial audit based on your goals and industry competition.`,
  },
  {
    q: 'Is SEO better than Google Ads?',
    a: `They serve different purposes. Ads give immediate visibility but stop when you stop spending. SEO builds long-term organic visibility that compounds over time. Many businesses use both: ads for quick wins and SEO for sustainable growth.`,
  },
  {
    q: 'Will SEO work for my business or industry?',
    a: `If people search for your services or products on Google, SEO can work. The approach depends on your market, location, competition, and keyword intent. We confirm this during the initial audit.`,
  },
  {
    q: 'Do you offer Local SEO (Google Maps / GBP)?',
    a: `Yes. We optimize your Google Business Profile, improve local relevance, strengthen location pages, and build signals that help you rank in map results and “near me” searches.`,
  },
  {
    q: 'What do you need from me to start SEO?',
    a: `We typically need website/admin access (or developer support), Google Search Console & Analytics access, your service list, target locations, and business goals. We help set up tracking if needed.`,
  },
  {
    q: 'How do you report SEO progress?',
    a: `We report on keyword movement, organic traffic trends, conversions/leads, and completed work—along with clear next steps so SEO progress stays transparent.`,
  },
];

export default function SeoFaqSection() {
  return (
    <Box
      component="section"
      id="seo-faq"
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
              border: '1px solid rgba(229,154,39,0.22)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
              '&:hover': {
                border: '2px solid #E59A27',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                transform: 'translateY(-1px)',
              },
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
            Clear answers to common SEO questions—so you know what to expect, how SEO works, and how
            success is measured.
          </Typography>
        </Stack>

        {/* FAQ Accordions */}
        <Stack spacing={1.4}>
          {SEO_FAQS.map((item, index) => (
            <Accordion
              key={item.q}
              defaultExpanded={index === 0}
              sx={{
                borderRadius: 2,
                '&:before': { display: 'none' },
                border: '2.5px solid',
                borderColor: '#00000077',
                '&.Mui-expanded': {
                  borderColor: 'primary.main',
                  backgroundColor: 'rgba(229,154,39,0.04)',
                  color: 'primary.main',
                },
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
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 800, color: 'primary.main' }}>{item.q}</Typography>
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
