'use client';

import { Box, Container, Divider, Typography } from '@mui/material';
import React from 'react';
import { SvgIconComponent } from '@mui/icons-material';

interface CardProps {
  Icon: SvgIconComponent;
  title: string;
  desc: string;
}

type TbenefitsData = {
  title: string;
  desc: string;
  icon: SvgIconComponent;
};
function Card({ desc, Icon, title }: CardProps) {
  return (
    <Box
      sx={{
        height: 'auto',
        width: 'auto',
        bgcolor: '#fff',
        boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
        borderRadius: 2,
        p: 2,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
        {/* Icon */}
        <Box
          sx={{
            color: 'primary.main',
            fontSize: 38,
            height: 38,
            width: 38,
            flexShrink: 1,
          }}
        >
          <Icon fontSize="inherit" />{' '}
        </Box>

        {/* Title */}
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
      </Box>

      {/* Divider */}
      <Divider
        sx={{
          width: 100,
          borderBottomWidth: 2,
          borderBottomStyle: 'dashed', // ✅ REQUIRED
          borderColor: 'warning.main',
        }}
      />
      {/* Description */}
      <Typography
        variant="body1"
        color="grey.700"
        sx={{
          flexGrow: 1,
          fontWeight: 400,
          lineHeight: 1.2,
          letterSpacing: 1,
          wordSpacing: 0.7,
          fontSize: 15,
        }}
      >
        {desc}
      </Typography>
      {/* <Box sx={{ flexGrow: 1 }} /> */}
    </Box>
  );
}

type GridSectionProps = {
  title: {
    error: string;
    primary: string;
  };
  benefits: TbenefitsData[];
};

export default function GridSection({ title, benefits }: GridSectionProps) {
  return (
    <Box sx={{ bgcolor: 'grey.50' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        {/* Heading */}
        <Typography
          variant="h4"
          align="center"
          fontWeight={700}
          mb={6}
          sx={{ color: 'secondary.dark' }}
        >
          {title.error}{' '}
          <Typography
            component="span"
            color="warning.main"
            fontWeight={700}
            sx={{ color: 'primary.main' }}
          >
            {title.primary}
          </Typography>
        </Typography>

        {/* Grid */}
        {/* <Grid container spacing={1}>
        {benefits.map((item, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
            <Card desc={item.desc} Icon={item.icon} title={item.title} />
          </Grid>
        ))}
        </Grid> */}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1.5fr)',
              md: 'repeat(3, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 1,
            alignItems: 'stretch',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -10,
              left: -10,
              width: 100,
              height: 100,
              zIndex: 1,
              // borderTop: '8px solid',
              // borderLeft: '8px solid',
              paddingTop: '8px',
              paddingLeft: '8px',
              bgcolor: 'transparent',
              background: 'linear-gradient(135deg, #C77A0E 0%, #161616 60%)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -10,
              right: -10,
              width: 100,
              height: 100,
              zIndex: 1,
              // borderTop: '8px solid',
              // borderLeft: '8px solid',
              paddingBottom: '8px',
              paddingRight: '8px',
              bgcolor: 'transparent',
              background: 'linear-gradient(315deg, #C77A0E 0%, #161616 60%)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            },
          }}
        >
          {benefits.map((item) => (
            <Card key={item.title} desc={item.desc} Icon={item.icon} title={item.title} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
