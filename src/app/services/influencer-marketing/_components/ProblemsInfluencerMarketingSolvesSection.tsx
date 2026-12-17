'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Image from 'next/image';

const PROBLEMS = [
  {
    title: 'Low Trust in Traditional Advertising',
    description:
      'Audiences are increasingly skeptical of ads. Influencer marketing helps brands borrow trust from creators people already follow and believe.',
  },
  {
    title: 'Difficulty Reaching Niche Audiences',
    description:
      'Influencers allow brands to reach specific communities and interest groups that are hard to target with generic ads.',
  },
  {
    title: 'Poor Engagement on Brand-Owned Content',
    description:
      'Brand pages often struggle with engagement. Influencer-led content naturally attracts higher interaction and attention.',
  },
  {
    title: 'Lack of Authentic Brand Voice',
    description:
      'Influencers help present your brand in a relatable, human way—making messaging feel organic instead of scripted.',
  },
  {
    title: 'High Cost of Content Creation',
    description:
      'Influencer collaborations double as content creation, giving brands high-quality assets alongside promotion.',
  },
  {
    title: 'Slow Brand Awareness Growth',
    description:
      'Partnering with the right creators accelerates visibility by placing your brand directly in active conversations.',
  },
];

export default function ProblemsInfluencerMarketingSolvesSection() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.paper',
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
            <Stack spacing={2}>
              <Chip
                label="WHY BRANDS USE IT"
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
                Problems Influencer Marketing Solves
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                Influencer marketing works best when it’s used to solve specific challenges — not
                just to generate likes or views.
              </Typography>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                When aligned with the right creators and strategy, it fills gaps that traditional
                marketing often struggles with.
              </Typography>
            </Stack>
            <Grid
              //   size={{
              //     xs: 12,
              //     sm: 12,
              //     md: 10,
              //     // lg: 12,
              //   }}
              size={{ xs: 'auto' }}
              sx={{
                alignItems: 'center',
                justifyContent: 'center',
                display: 'flex',
                width: 1,
                mt: 2,
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: { xs: '1.5/1', md: '1.32 / 1', lg: '1.72 / 1' },
                  width: '100%',
                  borderRadius: 2,
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'rgba(0,0,0,0.08)',
                  boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
                }}
              >
                <Image
                  src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/Gemini_Generated_Image_u5oht8u5oht8u5oh_fba4779783.webp"
                  alt="Problems with poor website"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: 'fill' }}
                  priority={false}
                />
              </Box>
            </Grid>
          </Grid>

          {/* RIGHT PROBLEMS */}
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
                      variant="h3"
                      sx={{ fontWeight: 900, fontSize: '1.25rem', color: 'primary.main' }}
                    >
                      {problem.title}
                    </Typography>

                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {problem.description}
                    </Typography>
                  </Stack>

                  {index !== PROBLEMS.length - 1 && (
                    <Divider
                      sx={{ mt: 2.2, borderBottom: '2.5px solid', borderColor: 'primary.main' }}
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
