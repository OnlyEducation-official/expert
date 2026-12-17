'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

function FactorCard({ title, points }: { title: string; points: string[] }) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.6px solid',
        borderColor: 'white',
        bgcolor: '#161616',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 24px 36px rgba(255, 255, 255, 0.12)',
        },
      }}
    >
      <Typography sx={{ fontWeight: 900, fontSize: '1.12rem', mb: 1.2, color: 'white' }}>
        {title}
      </Typography>

      <Stack spacing={1}>
        {points.map((p) => (
          <Box
            key={p}
            component="ul"
            sx={{
              // display: 'flex',
              // gap: 1.2,
              // alignItems: 'flex-start',
              pl: 2,
              m: 0,
              listStyleType: 'disc',
            }}
          >
            {/* <Box
              sx={{
                width: 9,
                height: 9,
                mt: '7px',
                borderRadius: '50%',
                backgroundColor: 'text.primary',
                opacity: 0.7,
                flexShrink: 0,
              }}
            /> */}
            <Typography
              component="li"
              sx={{
                color: 'white',
                lineHeight: 1.7,
                fontSize: 14,
                '&::marker': {
                  color: 'white',
                  fontSize: '1.5rem',
                },
              }}
            >
              {p}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

const rankingFactors = [
  {
    title: 'Search Intent & Relevance',
    points: [
      'Matches what the user actually wants (informational, local, transactional)',
      'Clear topic focus with supportive subtopics',
      'Accurate, helpful content aligned to the query',
    ],
  },
  {
    title: 'Content Quality & Depth',
    points: [
      'Original, useful content (not thin or copied)',
      'Clear structure: headings, sections, summaries',
      'Answers questions with examples and clarity',
    ],
  },
  {
    title: 'On-Page SEO Signals',
    points: [
      'Title tag, meta description, headings (H1–H3)',
      'Internal linking that connects related pages',
      'Clean URLs and meaningful page hierarchy',
    ],
  },
  {
    title: 'Technical SEO Health',
    points: [
      'Crawlability & indexability (robots, sitemap, canonicals)',
      'Fast pages and stable performance',
      'No broken links, duplicates, or major errors',
    ],
  },
  {
    title: 'Page Experience & UX',
    points: [
      'Mobile-friendly layouts and readable typography',
      'Core Web Vitals: speed, stability, responsiveness',
      'Easy navigation and low friction to take action',
    ],
  },
  {
    title: 'Authority & Trust',
    points: [
      'Quality backlinks and credible mentions',
      'Strong brand signals and topical consistency',
      'Clear business identity (About, Contact, policies)',
    ],
  },
  {
    title: 'Local Signals (If Applicable)',
    points: [
      'Google Business Profile optimization',
      'Consistent NAP (name, address, phone) across listings',
      'Location pages, reviews, and map relevance',
    ],
  },
  {
    title: 'Freshness & Ongoing Updates',
    points: [
      'Regular updates for changing topics and services',
      'Fixing outdated information and broken sections',
      'Publishing new pages based on demand and gaps',
    ],
  },
];

export default function SeoRankingFactorsSection() {
  return (
    <Box
      component="section"
      id="seo-ranking-factors"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'primary.main',
        color: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.5} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
            SEO FUNDAMENTALS
          </Typography> */}
          <Chip
            label="SEO FUNDAMENTALS"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: '#161616',
              border: '2.5px solid',
              color: 'background.paper',
              '&:hover': {
                transform: 'translateY(-2x)',
                boxShadow: '0 24px 36px rgba(255, 255, 255, 0.12)',
              },
            }}
          />

          <Typography
            component="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'background.paper',
            }}
          >
            What Are the SEO Ranking Factors?
          </Typography>

          <Typography sx={{ color: 'background.paper', lineHeight: 1.85, opacity: 0.8 }}>
            Google uses multiple signals to decide which pages deserve top positions. While no one
            can “hack” rankings, strong SEO is built by consistently improving the fundamentals
            below.
          </Typography>
        </Stack>

        {/* Cards */}
        <Grid container spacing={3}>
          {rankingFactors.map((factor) => (
            <Grid
              key={factor.title}
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <FactorCard title={factor.title} points={factor.points} />
            </Grid>
          ))}
        </Grid>

        {/* Bottom note */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 860 }}>
          <Typography sx={{ color: 'background.paper', lineHeight: 1.85 }}>
            In practice, rankings improve when these signals work together: a technically healthy
            site + helpful content + strong relevance + trust. That’s why SEO is a system, not a
            one-time checklist.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
