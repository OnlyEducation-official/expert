'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

// Icons for visual storytelling
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import AltRouteRoundedIcon from '@mui/icons-material/AltRouteRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import {
  useTheme,
  alpha,
  Button,
  StepContent,
  StepLabel,
  Step,
  Stepper,
  Grid,
  useMediaQuery,
} from '@mui/material';
import React, { ReactNode } from 'react';
import HightTextReuasble, { THighlight } from '@/app/test2/_components/HightTextReuasble';

const strategySteps = [
  {
    step: '01',
    icon: <AnalyticsRoundedIcon />,
    title: 'Market & Business Audit',
    desc: 'We analyze your business model, competitors, and industry dynamics to ensure marketing aligns with how you actually make money.',
  },
  {
    step: '04',
    icon: <TrackChangesRoundedIcon />,
    title: 'Goal & KPI Definition',
    desc: 'We define whether your focus is awareness, leads, or retention. Strategy is built around a specific outcome, not vague assumptions.',
  },
  {
    step: '02',
    icon: <AltRouteRoundedIcon />,
    title: 'Funnel & Channel Mapping',
    desc: 'We select the right mix—Ads, SEO, Content—and map them into a cohesive funnel rather than running isolated, disconnected campaigns.',
  },
  {
    step: '05',
    icon: <LightbulbRoundedIcon />,
    title: 'Creative & Messaging',
    desc: 'We craft messaging based on user intent and pain points. We ensure your creatives capture the right audience, not just attention.',
  },
  {
    step: '03',
    icon: <TrendingUpRoundedIcon />,
    title: 'Optimization & Scaling',
    desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
  },
  {
    step: '06',
    icon: <TrendingUpRoundedIcon />,
    title: 'Optimization & Scaling',
    desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
  },
];

// const ourProcessLeft = [
//   {
//     step: '01',
//     icon: <AnalyticsRoundedIcon />,
//     title: 'Market & Business Audit',
//     desc: 'We analyze your business model, competitors, and industry dynamics to ensure marketing aligns with how you actually make money.',
//   },
//   {
//     step: '04',
//     icon: <TrackChangesRoundedIcon />,
//     title: 'Goal & KPI Definition',
//     desc: 'We define whether your focus is awareness, leads, or retention. Strategy is built around a specific outcome, not vague assumptions.',
//   },
//   {
//     step: '05',
//     icon: <LightbulbRoundedIcon />,
//     title: 'Creative & Messaging',
//     desc: 'We craft messaging based on user intent and pain points. We ensure your creatives capture the right audience, not just attention.',
//   },
//   // {
//   //   step: '03',
//   //   icon: <TrendingUpRoundedIcon />,
//   //   title: 'Optimization & Scaling',
//   //   desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
//   // },
// ];

// const ourProcessRight = [
//   {
//     step: '02',
//     icon: <AltRouteRoundedIcon />,
//     title: 'Funnel & Channel Mapping',
//     desc: 'We select the right mix—Ads, SEO, Content—and map them into a cohesive funnel rather than running isolated, disconnected campaigns.',
//   },
//   {
//     step: '03',
//     icon: <TrendingUpRoundedIcon />,
//     title: 'Optimization & Scaling',
//     desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
//   },
//   {
//     step: '06',
//     icon: <TrendingUpRoundedIcon />,
//     title: 'Optimization & Scaling',
//     desc: "We test variations and optimize continuously based on real data. We scale what works and cut what doesn't to maximize ROI.",
//   },
// ];

type TOurProcess = {
  step: string;
  icon: ReactNode;
  title: string;
  desc: string;
}[];

export default function DigitalMarketingStrategySection({
  tooltip,
  heading,
  description,
  ourProcessLeft,
  ourProcessRight,
}: {
  tooltip: string;
  heading: THighlight[];
  description: string;
  ourProcessLeft: TOurProcess;
  ourProcessRight: TOurProcess;
}) {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Box
      id="strategy"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 96,
        // background: `linear-gradient(180deg, ${theme.palette.background.default} 0%, ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
        bgcolor: 'grey.50',
      }}
    >
      <Container maxWidth="lg">
        {/* SECTION HEADER */}
        <Stack spacing={1.2} sx={{ mb: { xs: 3, sm: 4 } }}>
          <Chip
            label={tooltip}
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid',
              borderColor: 'rgba(229,154,39,0.22)',
            }}
          />

          <Typography
            sx={{
              fontWeight: 900,
              letterSpacing: 1,
              color: 'primary.main',
              fontSize: { xs: 28, md: 40 },
              textAlign: 'start',
            }}
          >
            <HightTextReuasble parts={heading} />
          </Typography>

          <Typography
            component="p"
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 16, sm: 18 },
              lineHeight: 1.6,
            }}
          >
            {description}
          </Typography>
        </Stack>

        <Stack
          sx={{
            flexDirection: { xs: 'column', md: 'row' },
            flexWrap: 'nowrap',
            columnGap: { xs: 8, md: 5, lg: 8 },
          }}
        >
          <Box sx={{ flex: '1 1 calc(50% - 8px)' }}>
            {ourProcessLeft.map((item, index) => (
              <Box
                key={item.step}
                sx={{
                  display: 'flex',
                  position: 'relative',
                  pb: { xs: 5, md: 3 }, // Spacing between steps
                }}
              >
                {/* 1. THE BOTTOM VERTICAL LINE (The Spine) */}
                {((index !== 2 && isMdUp) || !isMdUp) && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: 24, md: 25 }, // Aligned with center of circle
                      top: '50%',
                      bottom: 0,
                      width: 2,
                      bgcolor: 'secondary.dark',
                      // backgroundImage: `linear-gradient(to bottom, ${theme.palette.divider} 50%, rgba(0,0,0,0) 100%)`,
                      zIndex: 0,
                    }}
                  />
                )}

                {/* 1. THE TOP VERTICAL LINE (The Spine) */}
                {((index !== 0 && isMdUp) || (!isMdUp && index !== 0)) && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: 24, md: 25 }, // Aligned with center of circle
                      top: 0,
                      bottom: 'calc(64%)',
                      width: 2,
                      bgcolor: 'secondary.dark',
                      // backgroundImage: `linear-gradient(to bottom, ${theme.palette.divider} 50%, rgba(0,0,0,0) 100%)`,
                      zIndex: 0,
                    }}
                  />
                )}

                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    mr: { xs: 2.5, md: 2.5 },
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 48, md: 50 },
                      height: { xs: 48, md: 50 },
                      borderRadius: '50%',
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.06)}`,
                      color: 'primary.main',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                    {item.icon}
                  </Box>

                  {/* Step Number Badge */}
                  {/* <Typography
                    sx={{
                      mt: 0.5,
                      fontWeight: 900,
                      fontSize: 12,
                      color: 'primary.main',
                      letterSpacing: 1,
                    }}
                  >
                    {item.step}
                  </Typography> */}
                </Stack>

                {/* 3. THE CONTENT CARD */}
                <Paper
                  elevation={0}
                  sx={{
                    flex: 1,
                    p: { xs: 2.5, md: 2.5, lg: 3 },
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'common.white',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    '&:hover': {
                      borderColor: 'primary.light',
                      boxShadow: `0 12px 24px -4px ${alpha(theme.palette.primary.main, 0.1)}`,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Typography
                    sx={{
                      mt: 0.5,
                      fontWeight: 900,
                      fontSize: 13,
                      color: 'secondary.dark',
                      letterSpacing: 1,
                    }}
                  >
                    Step{' '}
                    <Typography
                      component="span"
                      sx={{
                        mt: 0.5,
                        fontWeight: 900,
                        fontSize: 15,
                        color: 'primary.main',
                        letterSpacing: 1,
                        fontStyle: 'italic',
                      }}
                    >
                      {item.step}
                    </Typography>
                  </Typography>
                  <Typography
                    component="h3"
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      fontSize: { xs: 18, md: 20 },
                      color: 'primary.main',
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'grey.700',
                      lineHeight: 1.4,
                      fontSize: { xs: 14.5, md: 15 },
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Box>
          <Box sx={{ flex: '1 1 calc(50% - 8px)' }}>
            {ourProcessRight.map((item, index) => (
              <Box
                key={item.step}
                sx={{
                  display: 'flex',
                  position: 'relative',
                  pb: { xs: 5, md: 3 },
                }}
              >
                {/* 1. THE BOTTOM VERTICAL LINE (The Spine) */}
                {((index !== 2 && isMdUp) || (!isMdUp && index !== 2)) && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: 24, md: 25 }, // Aligned with center of circle
                      top: '50%',
                      bottom: 0,
                      width: 2,
                      bgcolor: 'secondary.dark',
                      // backgroundImage: `linear-gradient(to bottom, ${theme.palette.divider} 50%, rgba(0,0,0,0) 100%)`,
                      zIndex: 0,
                    }}
                  />
                )}

                {/* 1. THE TOP VERTICAL LINE (The Spine) */}
                {((index !== 0 && isMdUp) || !isMdUp) && (
                  <Box
                    sx={{
                      position: 'absolute',
                      left: { xs: 24, md: 25 }, // Aligned with center of circle
                      top: 0,
                      bottom: 'calc(64%)',
                      width: 2,
                      bgcolor: 'secondary.dark',
                      // backgroundImage: `linear-gradient(to bottom, ${theme.palette.divider} 50%, rgba(0,0,0,0) 100%)`,
                      zIndex: 0,
                    }}
                  />
                )}

                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    mr: { xs: 2.5, md: 2.5 },
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 48, md: 50 },
                      height: { xs: 48, md: 50 },
                      borderRadius: '50%',
                      bgcolor: 'background.paper',
                      border: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 4px 12px ${alpha(theme.palette.common.black, 0.06)}`,
                      color: 'primary.main',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        borderColor: 'primary.main',
                      },
                    }}
                  >
                    {item.icon}
                  </Box>

                  {/* Step Number Badge */}
                  {/* <Typography
                    sx={{
                      mt: 0.5,
                      fontWeight: 900,
                      fontSize: 12,
                      color: 'primary.main',
                      letterSpacing: 1,
                    }}
                  >
                    {item.step}
                  </Typography> */}
                </Stack>

                {/* 3. THE CONTENT CARD */}
                <Paper
                  elevation={0}
                  sx={{
                    flex: 1,
                    p: { xs: 2.5, md: 2.5, lg: 3 },
                    borderRadius: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    '&:hover': {
                      borderColor: 'primary.light',
                      boxShadow: `0 12px 24px -4px ${alpha(theme.palette.primary.main, 0.1)}`,
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Typography
                    sx={{
                      mt: 0.5,
                      fontWeight: 900,
                      fontSize: 13,
                      color: 'secondary.dark',
                      letterSpacing: 1,
                    }}
                  >
                    Step{' '}
                    <Typography
                      component="span"
                      sx={{
                        mt: 0.5,
                        fontWeight: 900,
                        fontSize: 15,
                        color: 'primary.main',
                        letterSpacing: 1,
                        fontStyle: 'italic',
                      }}
                    >
                      {item.step}
                    </Typography>
                  </Typography>
                  <Typography
                    component="h3"
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      mb: 1,
                      fontSize: { xs: 18, md: 20 },
                      color: 'primary.main',
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      color: 'grey.700',
                      lineHeight: 1.4,
                      fontSize: { xs: 14.5, md: 15 },
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Paper>
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
