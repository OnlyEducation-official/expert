'use client';

import { Box, Grid, Typography } from '@mui/material';
import React from 'react';

export interface CoverSectionProps {
  titleOne: string;
  titleTwo: string;
  ImageStr: string;
  errorColor:
    | 'secondary.dark'
    | 'secondary.main'
    | 'primary.main'
    | 'success.main'
    | 'info.main'
    | 'warning.main'
    | 'inherit';
  primaryColor:
    | 'secondary.dark'
    | 'secondary.main'
    | 'primary.main'
    | 'success.main'
    | 'info.main'
    | 'warning.main'
    | 'inherit';
}
export default function CoverSection({
  titleOne,
  titleTwo,
  ImageStr,
  errorColor,
  primaryColor,
}: CoverSectionProps) {
  return (
    <Grid container>
      <Grid
        size={12}
        sx={{
          height: 300,
          marginBlockStart: 10,
          position: 'relative',
          backgroundImage: `url('${ImageStr}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Optional Dark Overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.4)',
          }}
        />

        {/* Text Content */}
        <Box
          sx={{
            position: 'relative',
            textAlign: 'center',
            zIndex: 1,
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: 30, sm: 40, md: 50 },
              color: errorColor || 'secondary.dark',
              opacity: 0.9,
            }}
          >
            {titleOne}
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              fontSize: { xs: 30, sm: 40, md: 50 },
              color: primaryColor || 'primary.main',
            }}
          >
            {titleTwo}
          </Typography>
        </Box>
      </Grid>
    </Grid>
  );
}
