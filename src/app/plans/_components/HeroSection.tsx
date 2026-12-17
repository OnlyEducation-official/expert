'use client';

import { Box, Grid, Typography } from '@mui/material';
import React from 'react';
import CallbackForm from './CallbackForm';

export const SERVICES = [
  'Digital Marketing Services',
  'SEO Services',
  'Campaign Marketing',
  'Brand Promotion',
  'Influencer Marketing',
  'Web Development',
] as const;

export const BUDGETS = [
  'Less than 10k',
  '10k to 20k',
  '20k to 50k',
  '50k to 1L',
  '1L to 2L',
  '2L to 5L',
  '5L to 10L',
  'More than 10L',
] as const;

export default function HeroSection({
  titleOne,
  titleTwo,
}: {
  titleOne: string;
  titleTwo: string;
}) {
  return (
    <Grid
      container
      spacing={2}
      sx={{
        height: 'calc(100vh - 0px)',
        alignItems: 'center',
        backgroundImage: `
      linear-gradient(
        rgba(0, 0, 0, 0.55),
        rgba(0, 0, 0, 0.55)
      ),url("/web-design.jpg")`,
        repeeat: 'no-repeat',
        backgroundSize: 'cover',
        py: { xs: 6, md: 8 },
        marginTop: 11,
        // opacity: 0.5,
        flexDirection: { xs: 'column', md: 'row' },
        // gap: 2,
      }}
    >
      <Grid size={{ xs: 12, md: 6 }} sx={{ justifyItems: 'flex-end', padding: 2 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            // gap: { xs: 0, sm: 2 },
            maxWidth: {
              xs: '100%',
              sm: 520,
              md: 600,
              lg: 680,
            },
            justifyContent: 'center',
            textAlign: { xs: 'center', md: 'left' },
            mx: { xs: 'auto', md: 0 },
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              color: 'common.white',
              fontSize: {
                xs: '1.75rem', // ~28px
                sm: '2.25rem', // ~36px
                md: '2.75rem', // ~44px
                lg: '3.25rem', // ~52px
              },
              lineHeight: {
                xs: 1.25,
                md: 1,
              },
            }}
          >
            {titleOne}
          </Typography>

          <Typography
            sx={{
              fontWeight: 700,
              color: '#C77A0E',
              fontSize: {
                xs: '0.95rem',
                sm: '1.1rem',
                md: '1.25rem',
              },
              letterSpacing: '0.02em',
            }}
          >
            {titleTwo}
          </Typography>
        </Box>
      </Grid>
      {/* <Grid size={{ xs: 12, md: 6 }} sx={{ justifyItems: 'flex-start' }}> */}
      <CallbackForm />
      {/* </Grid> */}
    </Grid>
  );
}

// /***
//  *  data = {
//  *  name : string,
//  * phone: string,
//  * service: enum("Digital Marketing Services", "SEO Services", "Campaign Marketing", "Brand Promotion", "Influencer Marketing", "Web Development"),
//  * budget: enum("Less than 10k", "10k to 20k", "20k to 50k", "50k to 1L", "1L to 2L", "2L to 5L", "5L to 10L", "More than 10L"),
//  * website: string
//  * robot: boolean  // true or false
//  * }
//  *
//  * **/
