'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Link from 'next/link';

const industries = [
  {
    title: 'Local & Service Businesses',
    description: 'Lead-driven campaigns for high-intent local customers.',
    tags: ['Clinics', 'Salons', 'Consultants', 'Agencies'],
  },
  {
    title: 'E-commerce & D2C Brands',
    description: 'Sales campaigns built for conversions, ROAS, and scaling.',
    tags: ['D2C', 'Stores', 'Catalog ads', 'Remarketing'],
  },
  {
    title: 'Education & Training',
    description: 'Admission and enquiry campaigns with intent-based targeting.',
    tags: ['Coaching', 'EdTech', 'Institutes', 'Courses'],
  },
  {
    title: 'Real Estate & High-Ticket',
    description: 'Campaign funnels for long decision cycles and quality leads.',
    tags: ['Developers', 'Brokers', 'Luxury', 'Site visits'],
  },
  {
    title: 'Healthcare & Professional Services',
    description: 'Trust-first campaigns with clear messaging and compliance.',
    tags: ['Doctors', 'Dental', 'Law firms', 'Finance'],
  },
  {
    title: 'Startups & Growing Businesses',
    description: 'Growth campaigns focused on traction and predictable acquisition.',
    tags: ['Launches', 'SaaS', 'New ventures', 'Scaling'],
  },
];

function IndustryCard({
  title,
  description,
  tags,
}: {
  title: string;
  description: string;
  tags: string[];
}) {
  return (
    <Box
      sx={{
        height: '100%',
        borderRadius: 4,
        p: 3,
        border: '2.5px solid',
        borderColor: '#000',
        backgroundColor: 'background.paper',
        transition: 'all 220ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
        },
      }}
    >
      <Typography
        component="h3"
        variant="h3"
        sx={{ fontWeight: 900, fontSize: '1.15rem', mb: 1, color: 'primary.main' }}
      >
        {title}
      </Typography>

      <Typography
        component="p"
        variant="body2"
        sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 1.6, fontWeight: 700 }}
      >
        {description}
      </Typography>

      <Stack direction="row" spacing={1} flexWrap="wrap">
        {tags.map((t) => (
          <Box
            component="strong"
            key={t}
            sx={{
              px: 1.2,
              py: 0.55,
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              border: '2.5px solid',
              borderColor: '#FCEFDD',
              backgroundColor: 'background.default',
              mb: 0.8,
              '&:hover': {
                backgroundColor: '#FCEFDD',
                color: 'primary.main',
                boxShadow: '0 14px 36px rgba(0,0,0,0.12)',
              },
            }}
          >
            {t}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}

export default function CampaignIndustriesSection() {
  return (
    <Box
      component="section"
      id="campaign-industries"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        {/* Heading */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 820 }}>
          <Chip
            label="WHO WE WORK WITH"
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
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            Industries &amp; Businesses We Run Campaigns For
          </Typography>

          <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Campaign strategy changes by industry—buying cycles, intent, competition, and lead
            quality requirements. We adapt execution based on what drives results in your market.
          </Typography>
        </Stack>

        {/* Cards */}
        <Grid container spacing={2.5}>
          {industries.map((item) => (
            <Grid
              key={item.title}
              size={{
                xs: 12,
                sm: 12,
                md: 6,
                lg: 4,
              }}
            >
              <IndustryCard
                title={item.title}
                description={item.description}
                tags={item.tags}
                key={item.title}
              />
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            border: '2.5px solid',
            borderColor: 'primary.main',
            background: 'linear-gradient(180deg, rgba(229,154,39,0.06), rgba(229,154,39,0.02))',
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid>
              <Typography
                component="h3"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '1.25rem', md: '1.45rem' },
                  mb: 0.8,
                }}
              >
                Not sure which campaign type fits your industry?
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                We’ll map the right channel mix, targeting approach, and funnel structure based on
                your goals and market competition.
              </Typography>
            </Grid>

            <Grid>
              <Stack
                direction={{ xs: 'column', sm: 'row', md: 'column' }}
                spacing={1.2}
                alignItems={{ md: 'flex-start' }}
              >
                <Button
                  variant="contained"
                  size="large"
                  LinkComponent={Link}
                  href="/contact-us"
                  sx={{
                    borderRadius: 2,
                    py: 1.2,
                    px: 3,
                    textTransform: 'none',
                    fontWeight: 800,
                  }}
                >
                  Connect with us
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  href="tel:+919090434376"
                  sx={{
                    borderRadius: 2,
                    py: 1.2,
                    px: 3,
                    textTransform: 'none',
                    fontWeight: 800,
                    width: 1,
                  }}
                >
                  Talk to an Expert
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
