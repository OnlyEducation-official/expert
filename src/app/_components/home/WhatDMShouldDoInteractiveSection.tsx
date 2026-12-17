'use client';

import { Box, Container, Stack, Typography, Chip, Divider } from '@mui/material';
import { useRef, useState } from 'react';

type Point = { title: string; desc: string };

const leftSide: Point[] = [
  { title: 'Looks Busy', desc: 'Posts go out, ads run, but outcomes remain unclear.' },
  { title: 'Chases Vanity Metrics', desc: 'Likes, views, reach—without conversion intent.' },
  { title: 'Feels Random', desc: 'Disconnected execution with no funnel or system.' },
  { title: 'Wastes Budget', desc: 'Spend increases, but lead quality doesn’t improve.' },
];

const rightSide: Point[] = [
  { title: 'Generate Qualified Leads', desc: 'Attract people who actually need your offer.' },
  {
    title: 'Convert Demand Into Sales',
    desc: 'Turn clicks into inquiries, bookings, and revenue.',
  },
  { title: 'Build Trust at Scale', desc: 'Consistent messaging + proof that reduces doubt.' },
  { title: 'Create Predictable Growth', desc: 'A system you can optimize, scale, and repeat.' },
  { title: 'Give Clear ROI Visibility', desc: 'Tracking that shows what works and what to fix.' },
];

export default function WhatDMShouldActuallyDoInteractiveSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const [pct, setPct] = useState(50); // reveal split: 0..100

  const clamp = (n: number) => Math.max(0, Math.min(100, n));

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const next = clamp((x / rect.width) * 100);
    setPct(next);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <Box
      id="what-digital-marketing-should-do"
      component="section"
      sx={{
        py: { xs: 7, sm: 9, md: 10 },
        scrollMarginTop: 96,
        background: `radial-gradient(900px 420px at 12% 18%, rgba(229,154,39,0.08), transparent 55%),
                     radial-gradient(700px 420px at 92% 35%, rgba(34,197,94,0.06), transparent 55%),
                     linear-gradient(180deg, rgba(0,0,0,0.02), rgba(0,0,0,0.00))`,
      }}
    >
      <Container maxWidth="xl">
        {/* Header */}
        <Stack spacing={1.6} sx={{ maxWidth: 920, mb: { xs: 3, sm: 4 } }}>
          <Chip
            label="Interactive Insight"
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
            component="h2"
            sx={{
              fontWeight: 950,
              fontSize: { xs: 26, sm: 34, md: 40 },
              letterSpacing: '-0.02em',
              lineHeight: 1.12,
            }}
          >
            What Digital Marketing Should Actually Do
          </Typography>

          <Typography
            component="p"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: 15.5, sm: 16.5 },
              lineHeight: 1.85,
              maxWidth: 860,
            }}
          >
            Drag to compare “marketing that looks active” vs “marketing that drives outcomes”. The
            difference is not effort—it’s the system.
          </Typography>
        </Stack>

        {/* Compare Panel */}
        <Box
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          sx={{
            position: 'relative',
            borderRadius: 5,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,0.10)',
            background: 'rgba(255,255,255,0.75)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0px 14px 40px rgba(0,0,0,0.06)',
            touchAction: 'none',
            userSelect: 'none',
          }}
        >
          {/* Top bar labels */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              px: { xs: 2, sm: 3 },
              pt: { xs: 2, sm: 2.5 },
              pb: { xs: 1.25, sm: 1.5 },
            }}
          >
            <Typography
              sx={{
                fontWeight: 950,
                fontSize: 13,
                letterSpacing: '0.08em',
                color: 'rgba(0,0,0,0.55)',
                textTransform: 'uppercase',
              }}
            >
              What most people do
            </Typography>

            <Typography
              sx={{
                fontWeight: 950,
                fontSize: 13,
                letterSpacing: '0.08em',
                color: 'primary.main',
                textTransform: 'uppercase',
              }}
            >
              What it should do
            </Typography>
          </Box>

          <Divider sx={{ borderColor: 'rgba(0,0,0,0.08)' }} />

          {/* Content wrapper (AUTO HEIGHT) */}
          <Box
            sx={{
              position: 'relative',
              px: { xs: 2, sm: 3 },
              py: { xs: 2, sm: 2.5 },
            }}
          >
            {/* LEFT LAYER (drives the height) */}
            <Stack spacing={1.3} sx={{ position: 'relative' }}>
              {leftSide.map((p) => (
                <Box
                  key={p.title}
                  sx={{
                    p: { xs: 1.25, sm: 1.5 },
                    borderRadius: 4,
                    bgcolor: 'rgba(0,0,0,0.03)',
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <Typography sx={{ fontWeight: 950, fontSize: 15.5 }}>{p.title}</Typography>
                  <Typography
                    sx={{
                      color: 'text.secondary',
                      mt: 0.4,
                      lineHeight: 1.8,
                      fontSize: 14.5,
                    }}
                  >
                    {p.desc}
                  </Typography>
                </Box>
              ))}
            </Stack>

            {/* RIGHT LAYER (overlay, same size as left; doesn't affect height) */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                height: '100%',
                px: { xs: 2, sm: 3 },
                py: { xs: 2, sm: 2.5 },
                background: `linear-gradient(135deg, rgba(229,154,39,0.10), rgba(34,197,94,0.08))`,
                clipPath: `inset(0 0 0 ${pct}%)`,
                pointerEvents: 'none',
              }}
            >
              <Stack spacing={1.3}>
                {rightSide.map((p) => (
                  <Box
                    key={p.title}
                    sx={{
                      p: { xs: 1.25, sm: 1.5 },
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.78)',
                      border: '1px solid rgba(229,154,39,0.16)',
                    }}
                  >
                    <Typography sx={{ fontWeight: 950, fontSize: 15.5 }}>{p.title}</Typography>
                    <Typography
                      sx={{
                        color: 'text.secondary',
                        mt: 0.4,
                        lineHeight: 1.8,
                        fontSize: 14.5,
                      }}
                    >
                      {p.desc}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Slider divider + knob (FULL HEIGHT) */}
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: `${pct}%`,
                width: 0,
                pointerEvents: 'none',
              }}
            >
              {/* vertical line */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: -1,
                  width: 2,
                  bgcolor: 'rgba(0,0,0,0.22)',
                }}
              />
              {/* knob */}
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: -22,
                  transform: 'translateY(-50%)',
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  bgcolor: 'background.paper',
                  border: '1px solid rgba(0,0,0,0.14)',
                  boxShadow: '0px 10px 30px rgba(0,0,0,0.12)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Box
                  sx={{
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    bgcolor: 'primary.main',
                    opacity: 0.9,
                  }}
                />
              </Box>
            </Box>
          </Box>

          {/* Hint */}
          <Box sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 2, sm: 2.5 } }}>
            <Typography sx={{ color: 'text.secondary', fontSize: 13.5, lineHeight: 1.6 }}>
              Tip: Drag anywhere on this panel to compare. On mobile, swipe horizontally.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
