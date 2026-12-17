'use client';

import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Image from 'next/image';

export default function WhatIsBrandPromotionSection({
  tooltip,
  heading,
  description,
  listDescription,
  endParagraph,
  imgSrc,
}: {
  tooltip: string;
  heading: string;
  description: THighlight[];
  listDescription: string[];
  endParagraph: THighlight[];
  imgSrc: string;
}) {
  return (
    <Box
      component="section"
      id="what-is-brand-promotion"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* Left Content */}
          <Grid
            size={{
              xs: 12,
              md: 6,
            }}
          >
            <Stack spacing={2.2} sx={{ maxWidth: { xs: '100%', md: 560 } }}>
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
                  color: 'primary.main',
                }}
              >
                {heading}
              </Typography>

              <Typography component="p" sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                <HightTextReuasble parts={description} />
              </Typography>

              <Stack spacing={1.2}>
                {listDescription.map((item) => (
                  <Box
                    component="ul"
                    key={item}
                    sx={{
                      display: 'flex',
                      gap: 1.2,
                      listStyle: 'none',
                    }}
                  >
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        mt: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'primary.main',
                        opacity: 0.7,
                        flexShrink: 0,
                      }}
                    />
                    <Typography component="li" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
                <HightTextReuasble parts={endParagraph} />
              </Typography>
            </Stack>
          </Grid>

          {/* RIGHT IMAGE */}
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 6,
              lg: 6,
            }}
            sx={{
              alignItems: 'center',
              justifyContent: 'cenetr',
              display: 'flex',
            }}
          >
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '1.53 / 1',
                width: '100%',
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'rgba(0,0,0,0.08)',
                boxShadow: '0px 16px 40px rgba(0,0,0,0.08)',
              }}
            >
              <Image
                src={imgSrc}
                alt="How SEO services work to improve search rankings and traffic"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: 'fill' }}
                priority={false}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
