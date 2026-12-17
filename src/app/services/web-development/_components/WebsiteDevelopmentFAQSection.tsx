'use client';

import {
  Box,
  Container,
  Stack,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';

export default function WebsiteDevelopmentFAQSection({
  title,
  faqData,
}: {
  title: THighlight[];
  faqData: {
    q: string;
    a: string;
  }[];
}) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, textAlign: 'start' }}>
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
            {/* <Box component="span" sx={{ color: 'secondary.dark' }}>
              {title.error}
            </Box>{' '}
            {title.primary} */}
            <HightTextReuasble parts={title} />
          </Typography>

          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Common questions businesses ask before starting website development.
          </Typography>
        </Stack>

        {/* FAQ Accordions */}
        <Stack spacing={1.4}>
          {faqData.map((item) => (
            <Accordion
              key={item.q}
              // defaultExpanded={index === 0}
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
