'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import useTabProgress from '@/hook/useTabProgress';
import { useState } from 'react';

type DiffItem = {
  id: string;
  title: string;
  oneLiner: string;
  strategy: {
    headline: string;
    points: string[];
  };
  execution: {
    headline: string;
    points: string[];
  };
  signals: string[];
};

const DIFFERENTIATORS: DiffItem[] = [
  {
    id: 'outcomes',
    title: 'Outcome-first, not platform-first',
    oneLiner: 'We design campaigns around business outcomes, not ad formats.',
    strategy: {
      headline: 'We start with the outcome and reverse-engineer the campaign.',
      points: [
        'Define the goal: leads, sales, launch, or awareness',
        'Map intent stages (cold → warm → hot)',
        'Pick channels only after audience + intent is clear',
      ],
    },
    execution: {
      headline: 'Everything is built to move the user one step forward.',
      points: [
        'Offer + message alignment per funnel stage',
        'Landing page + lead path is part of the campaign',
        'Tracking is set before spend starts',
      ],
    },
    signals: ['CPA', 'CVR', 'Lead quality', 'Funnel drop-off'],
  },
  {
    id: 'system',
    title: 'Campaign system, not random ads',
    oneLiner: 'Creatives, targeting, landing pages, and tracking work together.',
    strategy: {
      headline: 'Campaigns are systems: input → journey → conversion.',
      points: [
        'Audience segmentation + intent buckets',
        'Creative angles per segment',
        'Funnel mapping (entry → nurture → convert)',
      ],
    },
    execution: {
      headline: 'We run structured experiments, not guesswork.',
      points: [
        'A/B tests for creatives and hooks',
        'Audience iterations based on performance',
        'Budget shifts to proven winners only',
      ],
    },
    signals: ['CTR', 'CPC', 'Frequency', 'Conversion rate'],
  },
  {
    id: 'conversion',
    title: 'Conversion-focused campaigns',
    oneLiner: 'We optimize for actions, not vanity metrics.',
    strategy: {
      headline: 'We design for conversion psychology and intent.',
      points: [
        'Offer clarity + friction removal',
        'Message match between ad and landing page',
        'CTA designed for low resistance',
      ],
    },
    execution: {
      headline: 'We optimize the entire conversion path.',
      points: [
        'Landing page improvements (copy, layout, speed)',
        'Form + WhatsApp flow optimization',
        'Retargeting for non-converters',
      ],
    },
    signals: ['CVR', 'Cost/Lead', 'ROAS', 'Time to convert'],
  },
  {
    id: 'testing',
    title: 'Test → Learn → Scale loop',
    oneLiner: 'Scaling happens only after performance is validated.',
    strategy: {
      headline: 'We treat early spend as data collection.',
      points: [
        'Define test plan (variables, budgets, thresholds)',
        'Identify quick wins and stable baselines',
        'Set scaling rules before scaling',
      ],
    },
    execution: {
      headline: 'We scale with control, not hype.',
      points: [
        'Increase budget in steps (not sudden jumps)',
        'Protect winners, pause losers fast',
        'Refresh creatives to avoid fatigue',
      ],
    },
    signals: ['Stability', 'Learning rate', 'Fatigue', 'Incremental lift'],
  },
  {
    id: 'transparency',
    title: 'Transparent reporting that makes sense',
    oneLiner: 'You’ll know what changed, why it changed, and what’s next.',
    strategy: {
      headline: 'Reporting is built around decisions, not dashboards.',
      points: [
        'Report what matters: outcomes + constraints',
        'Explain the “why” behind performance',
        'Define next actions and priorities',
      ],
    },
    execution: {
      headline: 'Clear weekly signals + monthly insights.',
      points: [
        'What we tested and what we learned',
        'What we scaled and what we paused',
        'What we will do next and why',
      ],
    },
    signals: ['Leads', 'Sales', 'Quality', 'Spend efficiency'],
  },
];

export default function CampaignsDifferentInteractiveSection() {
  const [active, setActive] = useState(0);
  const [mode, setMode] = useState<'strategy' | 'execution'>('strategy');
  // const activeTab = currentIndex; // your tab state
  const progress = useTabProgress(active, 1400);
  const item = DIFFERENTIATORS[active];

  return (
    <Box
      component="section"
      id="campaigns-different"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: 'grey.50',
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.4} sx={{ mb: { xs: 4, md: 6 }, maxWidth: 900 }}>
          {/* <Typography variant="overline" sx={{ letterSpacing: 1.2, color: 'text.secondary' }}>
            OUR DIFFERENCE
          </Typography> */}
          <Chip
            label="OUR DIFFERENCE"
            sx={{
              alignSelf: 'flex-start',
              fontWeight: 900,
              borderRadius: 999,
              bgcolor: 'rgba(229,154,39,0.08)',
              border: '1px solid rgba(229,154,39,0.22)',
              //   boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.05)',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',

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
              fontSize: { xs: '1.9rem', md: '2.4rem' },
              lineHeight: 1.15,
              color: 'primary.main',
            }}
          >
            What Makes Our Campaigns Different
          </Typography>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.85 }}>
            Explore our campaign playbook. Click a principle to see exactly how it translates into
            strategy and execution.
          </Typography>
        </Stack>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {/* Left rail selector */}
          <Grid
            size={{
              md: 6,
              lg: 6,
            }}
          >
            <Box
              sx={{
                borderRadius: 4,
                border: '2.5px solid',
                borderColor: '#000',
                backgroundColor: 'background.default',
                overflow: 'hidden',
              }}
            >
              {DIFFERENTIATORS.map((d, idx) => {
                const isActive = idx === active;
                return (
                  <Box
                    component="article"
                    key={d.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActive(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActive(idx);
                    }}
                    sx={{
                      cursor: 'pointer',
                      p: { xs: 2, md: 2.2 },
                      // border: '2.5px solid red',
                      borderBottom: idx === DIFFERENTIATORS.length - 1 ? 'none' : '2.5px solid',
                      borderColor: '#000',
                      backgroundColor: isActive ? '#FCEFDD' : 'transparent',
                      transition: 'background-color 180ms ease',
                      outline: 'none',
                      // '&:hover': { backgroundColor: 'background.paper' },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: 2,
                          display: 'grid',
                          placeItems: 'center',
                          border: '2.5px solid',
                          borderColor: isActive ? 'primary.main' : 'divider',
                          backgroundColor: isActive ? '#FCEFDD' : 'background.paper',
                          color: isActive ? 'primary.main' : 'text.secondary',
                          fontWeight: 900,
                          flexShrink: 0,
                          textOrientation: 'sideways',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </Box>

                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h3"
                          component="h3"
                          sx={{
                            fontWeight: 900,
                            fontSize: '1.05rem',
                            color: isActive ? 'primary.main' : '#000',
                          }}
                        >
                          {d.title}
                        </Typography>
                        <Typography
                          component="p"
                          sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.3 }}
                        >
                          {d.oneLiner}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Active indicator bar */}
                    <Box
                      sx={{
                        mt: 1.6,
                        height: 3,
                        borderRadius: 999,
                        backgroundColor: 'divider',
                        overflow: 'hidden',
                        opacity: isActive ? 1 : 0,
                        transition: 'opacity 180ms ease',
                      }}
                    >
                      <Box
                        sx={{
                          // width: '52%',
                          width: `${progress}%`,
                          height: '100%',
                          backgroundColor: 'primary.main',
                        }}
                      />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Grid>

          {/* Right detail panel */}
          <Grid
            size={{
              md: 6,
              lg: 6,
            }}
          >
            <Box
              sx={{
                borderRadius: 4,
                border: '2.5px solid',
                borderColor: '#000',
                overflow: 'hidden',
                backgroundColor: '#FCEFDD',
                height: '100%',
              }}
            >
              {/* Top: Title + toggle */}
              <Box sx={{ p: { xs: 2.2, md: 3 } }}>
                <Stack spacing={1.4}>
                  <Typography
                    variant="h3"
                    sx={{ fontWeight: 950, fontSize: { xs: '1.25rem', md: '1.4rem' } }}
                  >
                    {item.title}
                  </Typography>

                  <Tabs
                    value={mode}
                    onChange={(_, v) => setMode(v)}
                    sx={{
                      minHeight: 42,
                      '& .MuiTab-root': {
                        textTransform: 'none',
                        fontWeight: 900,
                        minHeight: 42,
                      },
                    }}
                  >
                    <Tab value="strategy" label="Strategy" />
                    <Tab value="execution" label="Execution" />
                  </Tabs>
                </Stack>
              </Box>

              <Divider
                sx={{
                  borderBottomWidth: '2.5px', // thickness in px
                  borderColor: '#000',
                }}
              />

              {/* Body */}
              <Box sx={{ p: { xs: 2.2, md: 3 } }}>
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, fontSize: { xs: '1rem' } }}>
                  {mode === 'strategy' ? item.strategy.headline : item.execution.headline}
                </Typography>

                <Stack spacing={1.1} sx={{ mb: 2.4 }}>
                  {(mode === 'strategy' ? item.strategy.points : item.execution.points).map((p) => (
                    <Box
                      component="ul"
                      key={p}
                      sx={{
                        display: 'flex',
                        gap: 1.2,
                        alignItems: 'flex-start',
                        listStyle: 'none',
                      }}
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          mt: '7px',
                          borderRadius: '50%',
                          backgroundColor: 'primary.main',
                          opacity: 0.65,
                          flexShrink: 0,
                        }}
                      />
                      <Typography component="li" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                        {p}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Typography sx={{ fontWeight: 900, mb: 1 }}>Signals we track</Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {item.signals.map((s) => (
                    <Chip
                      key={s}
                      label={s}
                      variant="outlined"
                      sx={{
                        fontWeight: 700,
                        border: '2.5px solid',
                        borderColor: '#000',
                        paddingInline: 1.5,
                        paddingBlock: 1,
                      }}
                    />
                  ))}
                </Stack>
              </Box>

              {/* Footer bar */}
              <Box
                sx={{
                  px: { xs: 2.2, md: 3 },
                  py: 2,
                  borderTop: '2.5px solid',
                  borderColor: '#000',
                  // backgroundColor: '#FCEFDD',
                }}
              >
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                  This is how we keep campaigns predictable: clear goal → structured tests →
                  data-driven optimization → controlled scaling.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
