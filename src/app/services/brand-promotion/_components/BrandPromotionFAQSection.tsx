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

const BRAND_PROMOTION_FAQS = [
  {
    q: 'What is the difference between brand promotion and advertising?',
    a: 'Advertising focuses on immediate actions like clicks or leads. Brand promotion focuses on long-term visibility, recognition, and trust—so people remember and prefer your brand over time.',
  },
  {
    q: 'How long does brand promotion take to show results?',
    a: 'Brand promotion is cumulative. Initial visibility improves within weeks, but meaningful brand recall and trust usually build over a few months through consistent presence.',
  },
  {
    q: 'Is brand promotion measurable?',
    a: 'Yes. While it’s not measured like direct sales ads, we track visibility, engagement quality, reach consistency, branded searches, and audience response over time.',
  },
  {
    q: 'Can small businesses invest in brand promotion?',
    a: 'Absolutely. Brand promotion is especially important for small businesses to stand out against larger competitors. The approach is adjusted based on budget and growth stage.',
  },
  {
    q: 'Do you create content for brand promotion?',
    a: 'Yes. Content plays a key role in brand promotion. We plan and create brand-aligned content that reinforces recognition and consistency across platforms.',
  },
  {
    q: 'Do I need to be active on every platform?',
    a: 'No. Brand promotion works best when focused. We choose platforms based on where your audience actually spends time and build consistency there first.',
  },
  {
    q: 'Can brand promotion work alongside performance campaigns?',
    a: 'Yes. In fact, brand promotion improves the effectiveness of performance campaigns by increasing trust, familiarity, and conversion confidence.',
  },
  {
    q: 'Is brand promotion a one-time activity?',
    a: 'No. Brand promotion works through repetition and consistency. Stopping completely often leads to fading visibility, which is why we recommend a sustained approach.',
  },
];

export default function BrandPromotionFAQSection() {
  return (
    <Box
      component="section"
      id="brand-promotion-faqs"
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
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

              '&:hover': {
                bgcolor: 'rgba(229,154,39,0.08)', // keep same bg
                border: '2px solid #E59A27',
                boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.12)',
                transform: 'translateY(-1px)', // optional polish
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
            Common questions businesses ask before starting brand promotion.
          </Typography>
        </Stack>

        {/* FAQ Accordions */}
        <Stack spacing={1.4}>
          {BRAND_PROMOTION_FAQS.map((item, index) => (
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
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography
                  sx={{
                    fontWeight: 800,
                    color: 'primary.main',
                  }}
                >
                  {item.q}
                </Typography>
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
