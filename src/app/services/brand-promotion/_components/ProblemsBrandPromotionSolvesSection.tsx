'use client';

import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

export default function ProblemsBrandPromotionSolvesSection({
  tooltip,
  heading,
  description,
  list,
  endparagraph,
  imgSrc,
  alt,
}: {
  tooltip: string;
  heading: THighlight[];
  description: THighlight[];
  list: {
    title: string;
    desc: string;
  }[];
  endparagraph: string;
  imgSrc: string;
  alt: string;
}) {
  return (
    <Box
      component="section"
      id="problems-brand-promotion-solves"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'common.white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* Left: Content */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Stack spacing={2.4} sx={{ maxWidth: { xs: '100%', md: 580 } }}>
              <Chip
                label={tooltip}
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
                  color: 'secondary.dark',
                }}
              >
                <HightTextReuasble parts={heading} />
              </Typography>

              <Typography
                component="p"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.85,
                }}
              >
                <HightTextReuasble parts={description} />
              </Typography>

              <Stack spacing={1.6}>
                {list.map((item) => (
                  <Box
                    component="ul"
                    key={item.title}
                    sx={{ display: 'flex', gap: 1.4, listStyle: 'none' }}
                  >
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        mt: '9px',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        // opacity: 0.75,
                        flexShrink: 0,
                      }}
                    />
                    <Box component="li">
                      <Typography
                        variant="h3"
                        sx={{ fontWeight: 900, fontSize: '1.05rem', color: 'primary.main' }}
                      >
                        {item.title}
                      </Typography>
                      <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                {endparagraph}
              </Typography>
            </Stack>
          </Grid>

          {/* Right: Image */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1.53 / 1',
                // height: { xs: 260, sm: 340, md: 420 },
                // height: { xs: 260, sm: 340, md: 420 },
                borderRadius: 4,
                overflow: 'hidden',
                boxShadow: '0 20px 50px rgba(0,0,0,0.18)',
              }}
            >
              <Image
                src={imgSrc}
                alt={alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
                priority={false}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
