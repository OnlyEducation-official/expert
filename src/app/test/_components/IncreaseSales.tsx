import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import React from 'react';
import TtyIcon from '@mui/icons-material/Tty';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';

export default function IncreaseSales() {
  return (
    <Container sx={{ paddingBlockStart: 14, marginBlockEnd: 15 }}>
      <Stack
        direction="row"
        gap={3}
        paddingBlockEnd={8}
        sx={{ flexDirection: { xs: 'column', md: 'row' } }}
      >
        <Button
          sx={{
            paddingBlock: { xs: 2.5, md: 2.5, lg: 3 },
            paddingInline: { xs: 3, md: 3, lg: 3.5 },
            bgcolor: 'primary.main',
            color: 'common.white',
            borderRadius: 5,
            display: 'flex',
            gap: 2,
            alignItems: 'center',
            width: { sm: 'max-content' },
          }}
        >
          <TtyIcon fontSize="large" sx={{ display: { xs: 'none', sm: 'block' } }} />
          <Box component="span">Increase your converstaion and sales</Box>
        </Button>
        <Button
          sx={{
            paddingBlock: { xs: 2.5, md: 2.5, lg: 3 },
            paddingInline: { xs: 3, md: 3, lg: 3.5 },
            bgcolor: 'common.white',
            color: 'primary.main',
            borderRadius: 5,
            display: 'flex',
            gap: 2,
            alignItems: 'center',
            border: '1px solid',
            borderColor: 'primary.main',
            width: { sm: 'max-content' },
          }}
        >
          <RocketLaunchIcon fontSize="large" sx={{ display: { xs: 'none', sm: 'block' } }} />
          <Box component="span">Boost your online presence</Box>
        </Button>
      </Stack>
      <Grid container spacing={{ xs: 4, md: 6, lg: 10 }} sx={{ paddingBlockEnd: 20 }}>
        <Grid size={{ xs: 12, md: 6 }} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography
            variant="h2"
            sx={{
              color: 'primary.main',
              typography: { xs: 'h3', md: 'h4', lg: 'h2' },
              fontWeight: { xs: '600 !important', lg: '700 !important' },
            }}
          >
            Increase Your Conversions and Sales
          </Typography>
          <Typography variant="body1">
            Attracting more visitors is just the first step. Converting those visitors into loyal
            customers is the ultimate goal—and that’s where we excel! Our focus is on enhancing your
            website’s user experience, ensuring every aspect encourages visitors to take meaningful
            actions, whether that’s making a purchase, subscribing, or completing a form. With
            carefully crafted content, we guide your audience toward those key decisions. Through
            continuous monitoring and strategic adjustments, we work to maximize your conversions,
            ultimately driving sales and long-term success. Ready to see a transformation in your
            business? Let’s get started today and grow your business like never before!
          </Typography>
          <Button
            // variant="contained"
            sx={{
              borderRadius: 10,
              marginBlockStart: 1,
              bgcolor: 'primary.main',
              color: 'common.white',
              width: 'max-content',
              paddingBlock: 1.5,
              paddingInline: 2.5,
              fontWeight: 600,
            }}
          >
            Get Started
          </Button>
        </Grid>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            alignItems: 'stretch',
            bgcolor: 'grey.100',
            position: 'relative',
            aspectRatio: '1.32 / 1',
            borderRadius: 6,
            border: { xs: 'none', md: '1px solid' },
            borderColor: 'primary.main',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              bottom: -125,
              left: -125,
              width: 250,
              height: 250,
              bgcolor: 'secondary.dark',
              zIndex: -1,
              // transform: 'translate(50%, 50%)',
              borderRadius: 6,
              display: { xs: 'none', md: 'block' },
            }}
          />
          <Image alt="My image" src="/image/image1.webp" fill style={{ objectFit: 'contain' }} />
        </Grid>
      </Grid>
    </Container>
  );
}
