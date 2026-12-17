'use client';

import { Box, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import ChecklistRoundedIcon from '@mui/icons-material/ChecklistRounded';
import Image from 'next/image';

// const steps = [
//   {
//     title: 'Discovery & Audit',
//     desc: 'Understand your brand, goals, audience, and current performance.',
//   },
//   {
//     title: 'Strategy & Roadmap',
//     desc: 'Create a plan across channels: SEO, ads, website, creators.',
//   },
//   {
//     title: 'Execution',
//     desc: 'Launch campaigns, build assets, publish content, ship improvements.',
//   },
//   { title: 'Optimization', desc: 'Weekly tuning based on data—CPL, ROAS, traffic, conversions.' },
//   { title: 'Reporting', desc: 'Clear reports that connect marketing to real business outcomes.' },
// ];

// type StepItem = { title: string; desc: string };

export default function ProcessSection() {
  return (
    <Box
      id="process"
      component="section"
      sx={{
        position: 'relative',
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        overflow: 'hidden',
        backgroundColor: 'white',
        // background: `radial-gradient(900px 420px at 12% 18%, rgba(229,154,39,0.08), transparent 55%),
        //      radial-gradient(700px 420px at 92% 35%, rgba(156,39,176,0.06), transparent 55%),
        //      linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.00))`,
      }}
    >
      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        {/* Header */}
        <Grid container spacing={3} alignItems="flex-end" sx={{ mb: { xs: 3, sm: 4 } }}>
          <Grid>
            <Stack spacing={1.5} sx={{ maxWidth: 900 }}>
              <Chip
                icon={<ChecklistRoundedIcon />}
                label="Our Process"
                sx={{
                  alignSelf: 'flex-start',
                  fontWeight: 900,
                  borderRadius: 2,
                  bgcolor: 'rgba(229,154,39,0.08)',
                  border: '1px solid',
                  borderColor: 'rgba(229,154,39,0.22)',
                }}
              />

              <Typography
                component="h2"
                sx={{
                  fontWeight: 950,
                  letterSpacing: '-0.02em',
                  fontSize: { xs: 26, sm: 34, md: 40 },
                  lineHeight: 1.12,
                  color: '#161616',
                }}
              >
                A Structured Workflow That Turns Strategy Into Growth
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  fontSize: { xs: 15.5, sm: 16.5 },
                  lineHeight: 1.85,
                  maxWidth: 820,
                }}
              >
                We follow a clear, repeatable execution model—so your digital marketing stays
                consistent, measurable, and scalable across campaigns, SEO, and content.
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: { xs: 4, sm: 5, md: 6 },
            position: 'relative',
            width: '100%',
            borderRadius: 4,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.08)',
            backgroundColor: 'rgba(255,255,255,0.6)',
          }}
        >
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: { xs: 220, sm: 350, md: 600 },
            }}
          >
            <Image
              src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/A_Structured_Workflow_That_Turns_Strategy_Into_Growth_5f16a38414.webp"
              alt="Digital marketing workflow showing strategy, execution, optimization and growth"
              fill
              objectFit="cover"
              sizes="(max-width: 900px) 100vw, 1200px"
              style={{
                objectFit: 'cover',
              }}
              priority={false}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
