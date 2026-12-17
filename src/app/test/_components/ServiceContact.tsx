'use client';

// app/components/CallbackSection.tsx
// or: components/CallbackSection.tsx

import * as React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Paper,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Divider,
  InputAdornment,
} from '@mui/material';

export default function ServiceContact() {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 6, md: 8 },
        bgcolor: '#1F1F1F', // deep navy
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <Container maxWidth="xl">
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          alignItems="center"
          sx={{ minHeight: { md: 420 } }}
        >
          {/* LEFT CONTENT */}
          <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Box>
              <Typography
                variant="h3"
                sx={{
                  letterSpacing: 1,
                  color: '#fff',
                  lineHeight: 1.05,
                  textTransform: 'uppercase',
                  typography: { xs: 'h4', lg: 'h3' },
                  fontWeight: '800 !important',
                }}
              >
                SCALE YOUR{' '}
                <Box component="span" sx={{ color: 'inherit' }}>
                  BUSINESS
                </Box>
                <br />
                WITH{' '}
                <Box component="span" sx={{ color: 'inherit' }}>
                  PREDICTABLE GROWTH
                </Box>
              </Typography>
            </Box>

            <Stack spacing={1.8} sx={{ color: 'rgba(255,255,255,0.92)' }}>
              {[
                'At Ad Expert, we design performance-driven strategies focused on revenue, not vanity metrics.',
                'Every campaign is built on real data, audience insights, and conversion optimization.',
                'We track what truly matters — cost per lead, conversion rate, and return on ad spend.',
                'From strategy to scaling, we create systems that generate consistent, measurable growth.',
              ].map((text, idx) => (
                <Stack key={idx} direction="row" spacing={1.5} alignItems="flex-start">
                  <Box
                    sx={{
                      mt: '2px',
                      width: 18,
                      height: 18,
                      display: 'grid',
                      placeItems: 'center',
                      color: '#fff',
                      fontWeight: 900,
                    }}
                    aria-hidden
                  >
                    →
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{ fontSize: { xs: 14.5, md: 15.5 }, lineHeight: 1.65 }}
                  >
                    {text}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>

          {/* RIGHT FORM */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              elevation={0}
              sx={{
                bgcolor: '#fff',
                borderRadius: 0.5,
                overflow: 'hidden',
                border: '1px solid rgba(0,0,0,0.08)',
              }}
            >
              <Box sx={{ px: { xs: 2, sm: 3 }, pt: 2.5, pb: 2 }}>
                <Typography
                  align="center"
                  sx={{
                    fontWeight: 900,
                    textTransform: 'uppercase',
                    letterSpacing: 0.8,
                    color: '#1F1F1F',
                    fontSize: { xs: 18, md: 20 },
                  }}
                >
                  GET A CALL BACK IN ONE CLICK
                </Typography>

                <Divider
                  sx={{
                    mt: 0.85,
                    borderStyle: 'dashed',
                    borderColor: 'secondary.dark',
                  }}
                />

                <Box component="form" onSubmit={(e) => e.preventDefault()} sx={{ mt: 2.5 }}>
                  <Grid container spacing={2.2}>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <TextField
                        fullWidth
                        label={
                          <Box component="span">
                            Full Name{' '}
                            <Box component="span" sx={{ color: 'secondary.dark' }}>
                              *
                            </Box>
                          </Box>
                        }
                        placeholder="Enter your full name"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <TextField
                        fullWidth
                        label="Phone"
                        placeholder="Phone number"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 0.8,
                                  pr: 1,
                                  borderRight: '1px solid rgba(0,0,0,0.12)',
                                }}
                              >
                                <Box component="span" sx={{ fontSize: 16 }} aria-hidden>
                                  🇮🇳
                                </Box>
                                <Typography
                                  variant="body2"
                                  sx={{ color: 'text.secondary', fontWeight: 700 }}
                                >
                                  +91
                                </Typography>
                              </Box>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <FormControl fullWidth>
                        <InputLabel id="service-label">Service</InputLabel>
                        <Select labelId="service-label" label="Service" defaultValue="seo">
                          <MenuItem value="seo">Search Engine Optimization Services</MenuItem>
                          <MenuItem value="smm">Social Media Marketing</MenuItem>
                          <MenuItem value="ppc">Performance Marketing (Ads)</MenuItem>
                          <MenuItem value="web">Website Design & Development</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <FormControl fullWidth>
                        <InputLabel id="budget-label">Budget</InputLabel>
                        <Select labelId="budget-label" label="Budget" defaultValue="below20">
                          <MenuItem value="below20">Below ₹20K</MenuItem>
                          <MenuItem value="20to50">₹20K – ₹50K</MenuItem>
                          <MenuItem value="50to100">₹50K – ₹1L</MenuItem>
                          <MenuItem value="above100">Above ₹1L</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <TextField
                        fullWidth
                        label="Website URL"
                        placeholder="Enter your website URL"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      {/* reCAPTCHA placeholder (replace with your real integration) */}
                      <Box
                        sx={{
                          height: 56,
                          border: '1px solid rgba(0,0,0,0.12)',
                          borderRadius: 1,
                          display: 'flex',
                          alignItems: 'center',
                          px: 1.6,
                          gap: 1.2,
                        }}
                      >
                        <Box
                          sx={{
                            width: 18,
                            height: 18,
                            border: '1px solid rgba(0,0,0,0.35)',
                            borderRadius: 0.5,
                            bgcolor: '#fff',
                          }}
                        />
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          I&apos;m not a robot
                        </Typography>
                        <Box sx={{ ml: 'auto', opacity: 0.6, fontSize: 12 }}>reCAPTCHA</Box>
                      </Box>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1 }}>
                        <Button variant="contained" sx={{ paddingInline: 5 }}>
                          Submit
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
