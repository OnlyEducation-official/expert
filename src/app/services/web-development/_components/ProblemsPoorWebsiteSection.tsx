'use client';

import { Box, Container, Grid, Stack, Typography, Divider, Chip } from '@mui/material';
import Image from 'next/image';

const PROBLEMS = [
  {
    title: 'Low Trust & Credibility',
    description: [
      { text: 'Visitors ' },
      { text: 'judge your business in seconds', highlight: true },
      { text: '. An outdated or poorly structured website makes even good businesses ' },
      { text: 'look unreliable', highlight: true },
      { text: '.' },
    ],
  },
  {
    title: 'High Bounce Rates',
    description: [
      { text: ' ' },
      { text: 'Slow loading pages', highlight: true },
      { text: ', cluttered layouts, or unclear navigation push users to ' },
      { text: 'leave before they understand', highlight: true },
      { text: ' your offering.' },
    ],
  },
  {
    title: 'Lost Leads & Enquiries',
    description: [
      { text: 'If it’s not obvious what to do next, users ' },
      { text: 'won’t take action', highlight: true },
      { text: '—resulting in ' },
      { text: 'missed calls, forms, and opportunities', highlight: true },
      { text: '.' },
    ],
  },
  {
    title: 'Poor Mobile Experience',
    description: [
      { text: ' ' },
      { text: 'Most users browse on mobile', highlight: true },
      { text: '. A website that doesn’t work smoothly on small screens silently ' },
      { text: 'kills conversions', highlight: true },
      { text: '.' },
    ],
  },
  {
    title: 'SEO & Performance Issues',
    description: [
      { text: 'Bad structure, heavy assets, and ' },
      { text: 'technical gaps', highlight: true },
      { text: ' make it ' },
      { text: 'harder for search engines to rank', highlight: true },
      { text: ' your site properly.' },
    ],
  },
  {
    title: 'Difficult to Update or Scale',
    description: [
      { text: 'A poorly built website becomes ' },
      { text: 'hard to maintain', highlight: true },
      { text: ', expensive to modify, and ' },
      { text: 'risky to scale', highlight: true },
      { text: ' as your business grows.' },
    ],
  },
];

export default function ProblemsPoorWebsiteSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* LEFT CONTEXT */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Stack spacing={2} mb={2}>
              <Chip
                label="WEBSITE DEVELOPMENT"
                sx={{
                  alignSelf: 'flex-start',
                  fontWeight: 900,
                  borderRadius: 999,
                  bgcolor: 'rgba(229,154,39,0.08)',
                  border: '1px solid rgba(229,154,39,0.22)',
                  //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
                  transition:
                    'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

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
                  lineHeight: 1.15,
                  fontSize: { xs: '1.8rem', md: '2.3rem' },
                  color: 'primary.main',
                }}
              >
                Problems a Poor Website Creates
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                A website isn’t just a digital brochure. When it’s poorly built, it silently damages
                trust, visibility, and conversions—often without you realizing it.
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                These issues don’t always look obvious, but they directly affect how people perceive
                your brand and whether they choose to engage.
              </Typography>
            </Stack>

            <Stack sx={{ width: '100%', height: '470px' }}>
              {' '}
              {/* Set a height for the container */}
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  position: 'relative', // CRITICAL: Required for Next.js "fill" to work
                  overflow: 'hidden', // Optional: clips the image to the box corners
                  aspectRatio: '1.37 / 1',
                }}
              >
                <Image
                  src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/problms_with_poor_website_0a27930458.webp"
                  alt="Problems with poor website"
                  fill
                  style={{ objectFit: 'contain' }} // Maintains aspect ratio and fills the space
                  priority
                />
              </Box>
            </Stack>
          </Grid>

          {/* RIGHT PROBLEMS LIST */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Stack spacing={2.4}>
              {PROBLEMS.map((problem, index) => (
                <Box component="article" key={problem.title}>
                  <Stack spacing={0.6}>
                    <Typography
                      component="h3"
                      sx={{
                        fontWeight: 900,
                        fontSize: { xs: '1.05rem', md: '1.3rem' },
                        color: 'primary.main',
                        fontVariationSettings: '"wght" 690',
                        letterSpacing: '0.05rem',
                        // transform: 'scaleX(0.95)',
                      }}
                    >
                      {problem.title}
                    </Typography>

                    <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {problem.description.map((part) =>
                        part.highlight ? (
                          <Box
                            component="span"
                            sx={{
                              position: 'relative',
                              display: 'inline-block',
                              fontWeight: 700,
                              color: 'text.primary',
                              cursor: { xs: 'default', md: 'pointer' },

                              /* background highlight layer */
                              backgroundImage: {
                                xs: 'none',
                                md: 'linear-gradient(rgba(229,154,39,0.18), rgba(229,154,39,0.18))',
                              },
                              backgroundRepeat: 'no-repeat',

                              /* Static underline on mobile & tablet */
                              backgroundSize: {
                                xs: '100% 25%',
                                md: '100% 25%',
                              },
                              backgroundPosition: '0 80%',

                              transition: {
                                md: 'background-size 220ms ease, color 180ms ease',
                              },

                              /* Hover ONLY for desktop */
                              '&:hover': {
                                md: {
                                  color: 'primary.main',
                                  backgroundSize: '100% 100%',
                                  fontWeight: 800,
                                },
                              },
                            }}
                            key={part?.text}
                          >
                            {part.text}
                          </Box>
                        ) : (
                          <Box component="span" key={part?.text}>
                            {part.text}
                          </Box>
                        ),
                      )}
                    </Typography>
                  </Stack>

                  {index !== PROBLEMS.length - 1 && (
                    <Divider
                      sx={{
                        mt: 2.2,
                        borderBottom: '2px solid',
                        borderBottomColor: 'primary.main',
                      }}
                    />
                  )}
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
