import { Container, Grid, Typography } from '@mui/material';
import React from 'react';
import PlanCard from './PlanCard';

export default function PlansSection() {
  const listMonth = [
    {
      title: 'Basic',
      desc: '1 Month',
    },
    {
      title: 'Quaterly',
      desc: '3 Month',
    },
    {
      title: 'Half yearly',
      desc: '6 Month',
    },
    {
      title: 'Yearly',
      desc: '12 Month',
    },
  ];
  return (
    <Container maxWidth="xl">
      <Grid container spacing={2} mt={30}>
        <Grid
          container
          size={12}
          sx={{ justifyContent: 'center', textAlign: 'center', padding: { xs: 2, md: 4 } }}
          spacing={2}
        >
          {listMonth.map((item) => (
            <Grid
              size={3}
              key={item.title}
              sx={{
                // height: { xs: '50px', md: '100px' },
                // maxWidth: '250px',
                height: 'fit-content',
                // border: '1px solid #ccc',
                padding: { xs: 2, md: 4 },
                position: 'relative',
                borderRadius: 2,
                color: 'white',
                bgcolor: '#E59A27',
                // 👇 pseudo element
                '&::after': {
                  // content: '""',
                  // position: 'absolute',
                  // bottom: -120,
                  // bgcolor: '#E59A27',
                  // left: '30%',
                  // width: 120,
                  // height: 160,

                  // clipPath: 'polygon(25% 25%, 75% 25%, 50% 50%, 50% 50%)',
                  content: '""',
                  position: 'absolute',
                  bgcolor: '#E59A27',

                  // 📍 Responsive positioning
                  bottom: {
                    xs: -75, // mobile
                    sm: -97.5, // tablets
                    md: -120, // laptop
                    lg: -135, // desktop
                  },

                  left: {
                    xs: '50%',
                    sm: '50%',
                    md: '50%',
                    lg: '56%',
                  },

                  transform: 'translateX(-50%)',

                  // 📐 Responsive size
                  width: {
                    xs: 80,
                    sm: 100,
                    md: 120,
                    lg: 140,
                  },

                  height: {
                    xs: 100,
                    sm: 130,
                    md: 160,
                    lg: 180,
                  },

                  clipPath: 'polygon(25% 25%, 75% 25%, 50% 50%, 50% 50%)',
                },
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 900, fontSize: { xs: 12, md: 24 }, lineHeight: 1.25 }}
              >
                {item.title}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: { xs: 10, md: 16 }, lineHeight: 1.25 }}>
                ({item.desc})
              </Typography>
            </Grid>
          ))}
        </Grid>
        <Grid
          container
          size={12}
          spacing={{ xs: 4, md: 2 }}
          sx={{ justifyContent: 'center', textAlign: 'center' }}
        >
          <Grid size={{ xs: 12, md: 6, lg: 3 }} sx={{ display: 'flex', justifyContent: 'center' }}>
            <PlanCard />
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 3 }}>
            <PlanCard />
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 3 }}>
            <PlanCard />
          </Grid>
          <Grid size={{ xs: 12, md: 6, lg: 3 }}>
            <PlanCard />
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
