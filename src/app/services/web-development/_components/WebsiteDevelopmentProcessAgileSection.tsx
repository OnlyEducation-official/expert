'use client';

import Image from 'next/image';
import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';

/**
 * Put your logos here:
 * /public/images/agile/discovery.png
 * /public/images/agile/backlog.png
 * /public/images/agile/sprint.png
 * /public/images/agile/dev.png
 * /public/images/agile/qa.png
 * /public/images/agile/release.png
 * /public/images/agile/iterate.png
 */
const agileSteps = [
  {
    step: '01',
    title: 'Requirements Gathering',
    description: 'Goals, scope, pages, user flow, and success metrics.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/requirement_gathering_logo_1b7687d819.png',
  },
  {
    step: '02',
    title: 'Backlog & Roadmap',
    description: 'User stories, priorities (MVP vs Phase 2), sprint planning.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/backlog_and_roadmap_logo_3389ab8f16.png',
  },
  {
    step: '03',
    title: 'Sprint Planning',
    description: 'Define sprint scope, tasks, acceptance criteria, timelines.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/sprint_planing_logo_24bc8df7ba.png',
  },
  {
    step: '04',
    title: 'Design + Development',
    description: 'UI build + implementation with daily progress checkpoints.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/design_development_logo_cdf655ba49.png',
  },
  {
    step: '05',
    title: 'QA & Review',
    description: 'Testing, bug fixes, responsiveness, performance checks.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/QA_and_review_logo_95584e332d.png',
  },
  {
    step: '06',
    title: 'Release',
    description: 'Staging → production deployment with final validation.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/release_logo_d03276b375.png',
  },
  {
    step: '07',
    title: 'Measure & Iterate',
    description: 'Post-launch improvements based on data + feedback.',
    logo: 'https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/measure_and_iterate_logo_c7ae4e7b21.png',
  },
];

function LogoBox({ src, alt }: { src: string; alt: string }) {
  return (
    <Box
      sx={{
        width: 68,
        height: 68,
        borderRadius: 3,
        border: '2.5px solid',
        borderColor: 'primary.main',
        backgroundColor: 'background.paper',
        display: 'grid',
        placeItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Image src={src} alt={alt} fill style={{ objectFit: 'contain' }} />
    </Box>
  );
}

function AgileStepCard({
  step,
  title,
  description,
  logo,
}: {
  step: string;
  title: string;
  description: string;
  logo: string;
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        border: '2.5px solid',
        borderColor: 'primary.main',
        backgroundColor: 'background.default',
        p: 2.2,
        position: 'relative',
        color: 'primary.main',
      }}
    >
      {/* top logo */}
      <Stack spacing={1.2} alignItems="center" textAlign="center">
        <LogoBox src={logo} alt={`${title} logo`} />

        {/* step pill */}
        <Box
          sx={{
            px: 1.1,
            py: 0.45,
            borderRadius: 999,
            border: '2.5px solid',
            borderColor: '#000',
            backgroundColor: 'background.paper',
            width: 'fit-content',
          }}
        >
          <Typography
            // variant="h3"
            sx={{ fontWeight: 900, fontSize: 12, color: 'text.secondary' }}
          >
            STEP {step}
          </Typography>
        </Box>

        <Typography component="h3" sx={{ fontWeight: 900, lineHeight: 1.2, fontSize: '1.4rem' }}>
          {title}
        </Typography>

        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
          {description}
        </Typography>
      </Stack>

      {/* dot on timeline */}
      {/* <BoximelineDot /> */}
    </Box>
  );
}

export default function WebsiteDevelopmentProcessAgileSection() {
  return (
    <Box
      component="section"
      id="website-process"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          <Chip
            label="OUR PROCESS"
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
              lineHeight: 1.15,
              fontSize: { xs: '1.8rem', md: '2.3rem' },
              color: 'primary.main',
            }}
          >
            Our Website Development Process (Agile)
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            We follow an agile workflow: ship in{' '}
            <Typography
              component="strong"
              sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.85 }}
            >
              small iterations
            </Typography>
            ,{' '}
            <Typography
              component="strong"
              sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.85 }}
            >
              testreview continuously
            </Typography>
            , and improve based on feedback—so your website is delivered{' '}
            <Typography
              component="strong"
              sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.85 }}
            >
              faster
            </Typography>
            ,{' '}
            <Typography
              component="strong"
              sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.85 }}
            >
              cleaner
            </Typography>
            , and{' '}
            <Typography
              component="strong"
              sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.85 }}
            >
              more scalable
            </Typography>
            .
          </Typography>
        </Stack>

        {/* Desktop timeline */}
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <Box
            sx={{
              // position: 'relative',
              borderRadius: 5,
              border: '1px solid',
              borderColor: 'divider',
              backgroundColor: 'background.paper',
              p: 3,
              overflow: 'hidden',
            }}
          >
            <Grid container spacing={2}>
              {agileSteps.map((s) => (
                <Grid
                  key={s.step}
                  size={{
                    xs: 12,
                    md: 4,
                  }}
                  component="article"
                >
                  <AgileStepCard
                    step={s.step}
                    title={s.title}
                    description={s.description}
                    logo={s.logo}
                  />
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* Mobile stacked */}
        <Box sx={{ display: { xs: 'block', md: 'none' } }}>
          <Stack spacing={2}>
            {agileSteps.map((s) => (
              <Box
                key={s.step}
                sx={{
                  borderRadius: 4,
                  border: '2.5px solid',
                  borderColor: 'divider',
                  backgroundColor: 'background.paper',
                  p: 2.4,
                }}
              >
                <Stack direction="row" spacing={1.6} alignItems="flex-start">
                  <LogoBox src={s.logo} alt={`${s.title} logo`} />
                  <Box>
                    <Typography sx={{ fontWeight: 900, fontSize: 13, color: 'text.secondary' }}>
                      STEP {s.step}
                    </Typography>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.05rem', mt: 0.3 }}>
                      {s.title}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.75, mt: 0.6 }}>
                      {s.description}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Closing line */}
        <Box sx={{ mt: { xs: 4, md: 6 }, maxWidth: 920 }}>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Result: faster delivery, fewer surprises, and a website that improves continuously—just
            like a real product.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
