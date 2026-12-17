'use client';

import { Box, Grid, Paper, SvgIcon, Typography } from '@mui/material';
import React from 'react';
import webPageSvg from '@/assets/web-page.svg';
import Image from 'next/image';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function ServiceSection() {
  return (
    <Grid container spacing={2} mt={30}>
      <Grid size={12}>
        <Typography variant="h3" sx={{ textAlign: 'center' }}>
          OUR APPROACH TO DIGITAL MARKETING SERVICES
        </Typography>
      </Grid>
      <Grid size={12} sx={{ justifyItems: 'center' }}>
        <Box
          sx={{
            height: 'fit-content',
            width: 'fit-content',
            bgcolor: 'primary.main',
            paddingInline: 1,
            borderRadius: 0.3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* <SvgIcon
            component={webPageSvg}
            inheritViewBox
            sx={{
              fontSize: 40,
              color: 'white',
            }}
          /> */}
          <Box>
            <Image
              src={webPageSvg.src}
              alt="web-page"
              width={60}
              height={60}
              style={{ objectFit: 'cover', objectPosition: 'center' }}
            />
          </Box>
        </Box>
      </Grid>
      <Grid size={12} sx={{ justifyItems: 'center' }}>
        <Paper
          sx={{
            display: 'flex',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            width: 600,
          }}
        >
          <Box
            sx={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6" sx={{ textAlign: 'center', color: 'primary.main' }}>
              Target Audience
            </Typography>
            <Typography variant="body2" sx={{ textAlign: 'center' }}>
              A Digital Marketing Company performs detailed research to understand your target
              audience’s behavior, preferences, and pain points. Knowing your audience ensures that
              marketing messages resonate, and campaigns are customized to meet their specific
              needs, which leads to higher engagement and conversion rates.
            </Typography>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <CheckCircleIcon sx={{ fontSize: 40, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ textAlign: 'center' }}>
                  Segment audiences based on demographics, behaviors, and interests.
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box>
            <Box sx={{ position: 'relative', width: 500, height: 700 }}>
              <Image src={webPageSvg.src} alt="web-page" fill />
            </Box>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
}
