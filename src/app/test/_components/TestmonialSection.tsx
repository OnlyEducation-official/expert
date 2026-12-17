/* eslint-disable react/no-array-index-key */

'use client';

import {
  useTheme,
  useMediaQuery,
  Box,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import React from 'react';
import { v4 as uuidv4 } from 'uuid';
// import testimonialList from './TESTIMONIALS';
import TestmonialCard, { TestimonialCardProps } from './TestmonialCard';

export default function TestmonialSection({
  testimonialList,
}: {
  testimonialList: TestimonialCardProps[];
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const columnCount = isMobile ? 2 : 3;
  const columns = Array.from({ length: columnCount }, () => []) as (typeof testimonialList)[];

  testimonialList.forEach((item, index) => {
    columns[index % columnCount].push(item);
  });

  const getAnimation = (colIndex: number) => {
    if (isMobile) {
      return colIndex === 1 ? 'scrollDownOnly' : 'scrollUpOnly';
    }
    return colIndex === 1 ? 'scrollDownOnly' : 'scrollUpOnly';
  };

  const styles = {
    '@keyframes scrollUpOnly': {
      '0%': {
        transform: 'translateY(0%)',
      },
      '100%': {
        transform: 'translateY(-50%)',
      },
    },

    '@keyframes scrollDownOnly': {
      '0%': {
        transform: 'translateY(-50%)',
      },
      '100%': {
        transform: 'translateY(0%)',
      },
    },
  };

  return (
    <Box sx={{ bgcolor: '#f7f7f7' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container sx={{ height: '100%' }} spacing={3}>
          <Grid size={12} justifyItems="center" sx={{ height: 'fit-content' }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Chip
                icon={
                  <SentimentSatisfiedAltIcon
                  // sx={{
                  //   '& path': {
                  //     fill: 'primary.main',
                  //   },
                  // }}
                  />
                }
                label="Testmonial"
                sx={{
                  px: 1.5,
                  py: 0.75,
                  borderRadius: '999px', // full pill
                  bgcolor: '#FEF8F0',
                  border: '1px solid #FBE6C8',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  color: 'primary.main',

                  '& .MuiChip-icon': {
                    color: 'primary.main',
                    // fontSize: 18,
                    // ml: 0.5,
                  },
                }}
              />
              <Box sx={{ textAlign: 'center' }}>
                <Typography
                  variant="h3"
                  component="h3"
                  sx={{
                    fontWeight: 900,
                    letterSpacing: 1,
                    color: 'secondary.dark',
                    fontSize: { xs: 28, md: 40 },
                    textAlign: 'center',
                  }}
                >
                  Why{' '}
                  <Typography
                    variant="h3"
                    component="span"
                    sx={{ color: 'primary.main', fontWeight: 900 }}
                  >
                    People Love Us
                  </Typography>
                </Typography>
                {/* <Typography variant="body2" component="p" sx={{ fontWeight: 500 }}>
                  {` Discover how Aston's courses have helped users grow and succeeed.`}
                </Typography> */}
              </Box>
            </Box>
          </Grid>
          <Grid size={12} container spacing={5}>
            {columns.map((col, colIndex) => {
              return (
                <Grid
                  //   key={uuidv4()}
                  key={`column-${colIndex}`}
                  size={{ xs: 6, md: 4 }}
                  sx={{
                    position: 'relative',
                    height: 650,
                    overflow: 'hidden',
                    bgcolor: 'inherit',
                    //   p: 1,
                    /* TOP FADE */
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 120,
                      zIndex: 2,
                      pointerEvents: 'none',
                      background:
                        'linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0))',
                    },

                    /* BOTTOM FADE */
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: { xs: 80, md: 120 },
                      zIndex: 2,
                      pointerEvents: 'none',
                      background:
                        'linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0))',
                    },
                  }}
                >
                  <Stack
                    spacing={3}
                    sx={{
                      backgroundColor: 'common.white',
                      opacity: 1,
                      ...styles,
                      animation: `${getAnimation(colIndex)} 50s linear infinite`,
                      willChange: 'transform',

                      /* ⏸ Pause on hover */
                      '&:hover': {
                        animationPlayState: 'paused',
                      },

                      /* ⏸ Pause when any child is focused (keyboard / accessibility) */
                      '&:focus-within': {
                        animationPlayState: 'paused',
                      },
                    }}
                  >
                    {col.map((item) => {
                      return (
                        <TestmonialCard
                          key={`${uuidv4()}`}
                          user={item.user}
                          social={item.social}
                          text={item.text}
                          likes={item.likes}
                          comments={item.comments}
                          date={item.date}
                          time={item.time}
                        />
                      );
                    })}
                  </Stack>
                </Grid>
              );
            })}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
