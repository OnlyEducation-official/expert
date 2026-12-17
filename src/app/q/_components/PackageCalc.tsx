'use client';

/* eslint-disable react/jsx-props-no-spreading */

import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  FormControl,
  Select,
  MenuItem,
  Stack,
  Checkbox,
  IconButton,
  Button,
  Divider,
  TextField,
  Autocomplete,
  FormHelperText,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { LeadFormValues, leadSchema } from './leadSchema';
import CallbackForm from '@/app/plans/_components/CallbackForm';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MuiTelInput } from 'mui-tel-input';
import useSnackbar from '@/components/SnackbarContext';

// const packageOptions = ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'];
const packages = [
  {
    id: 'lite',
    name: 'Lite',
    description: 'Starter package for small businesses',
    pricing: {
      Monthly: 73500,
      Quarterly: 214000,
      'Half Yearly': 429000,
      Yearly: 812000,
    },
    packageOptions: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'],
    addons: [
      {
        id: 'lite-seo-basic',
        name: 'SEO Basic',
        price: 9500,
      },
      {
        id: 'lite-social-media',
        name: 'Social Media Management',
        price: 21000,
      },
      {
        id: 'lite-google-ads',
        name: 'Google Ads Management',
        price: 27000,
      },
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    description: 'For growing businesses scaling marketing efforts',
    pricing: {
      Monthly: 134000,
      Quarterly: 388000,
      'Half Yearly': 705000,
      Yearly: 1320000,
    },
    packageOptions: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'],
    addons: [
      {
        id: 'standard-seo-advanced',
        name: 'SEO Advanced',
        price: 31000,
      },
      {
        id: 'standard-meta-ads',
        name: 'Meta Ads Management',
        price: 36000,
      },
      {
        id: 'standard-content',
        name: 'Content Marketing',
        price: 24000,
      },
    ],
  },
  {
    id: 'advance',
    name: 'Advance',
    description: 'Performance-driven full-funnel strategy',
    pricing: {
      Monthly: 178000,
      Quarterly: 512000,
      'Half Yearly': 945000,
      Yearly: 1820000,
    },
    packageOptions: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'],
    addons: [
      {
        id: 'advance-seo-premium',
        name: 'SEO Premium',
        price: 47000,
      },
      {
        id: 'advance-performance-ads',
        name: 'Performance Ads',
        price: 58000,
      },
      {
        id: 'advance-cro',
        name: 'Conversion Rate Optimization',
        price: 42000,
      },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom enterprise growth & lead generation solution',
    pricing: {
      Monthly: 282000,
      Quarterly: 798000,
      'Half Yearly': 1520000,
      Yearly: 2980000,
    },
    packageOptions: ['Monthly', 'Quarterly', 'Half Yearly', 'Yearly'],
    addons: [
      {
        id: 'enterprise-seo-global',
        name: 'Global SEO Strategy',
        price: 95000,
      },
      {
        id: 'enterprise-multi-channel',
        name: 'Multi-Channel Paid Ads',
        price: 135000,
      },
      {
        id: 'enterprise-automation',
        name: 'Marketing Automation Setup',
        price: 110000,
      },
    ],
  },
];

type Props = {
  defaultPlan?: string;
  defaultBilling?: string;
  defaultService?: string;
};

export default function LeadPackageSection({
  defaultPlan = 'lite',
  defaultBilling = 'Half Yearly',
  defaultService = 'digital-marketing',
}: Props) {
  const [selectedPackageId, setSelectedPackageId] = useState(defaultPlan); // 'lite'
  const [billing, setBilling] = useState(defaultBilling); // 'Half Yearly'
  // const [addonQuantities, setAddonQuantities] = useState<Record<string, number>>({});
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]); // we have to select an object from the array of object(packages)
  const selectedPackage = packages.find((pkg) => pkg.id === selectedPackageId)!;
  const [showForm, setShowForm] = useState(false);

  const { openSnackbar } = useSnackbar();
  useEffect(() => {
    // setAddonQuantities({});
    setSelectedAddons([]);
  }, [selectedPackageId, billing]);

  const basePrice = selectedPackage?.pricing[billing];
  const formatIndianCurrencyShort = (value: number): string => {
    if (!value || Number.isNaN(value)) return '₹0';

    return `₹${value.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };
  // const addonsTotal = selectedPackage.addons.reduce((acc, addon) => {
  //   if (selectedAddons.includes(addon.id)) {
  //     const qty = addonQuantities[addon.id] || 1;
  //     return acc + addon.price * qty;
  //   }
  //   return acc;
  // }, 0);
  const addonsTotal = selectedPackage.addons.reduce((acc, addon) => {
    if (selectedAddons.includes(addon.id)) {
      return acc + addon.price;
    }
    return acc;
  }, 0);

  const billingMonthsMap: Record<string, number> = {
    Monthly: 1,
    Quarterly: 3,
    'Half Yearly': 6,
    Yearly: 12,
  };

  const monthlyBase = selectedPackage.pricing.Monthly;
  const months = billingMonthsMap[billing] || 1;

  const total = basePrice + addonsTotal;
  // const packagePrice = 480000;
  // const addonPrice = 12000;
  // const total = packagePrice + (seoChecked ? addonPrice * quantity : 0);
  const slugToTitle = (slug?: string | null): string => {
    if (!slug || typeof slug !== 'string') return '';

    return slug
      .trim()
      .split('-')
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const locationOptions = [
    'Mumbai',
    'Delhi',
    'Bangalore',
    'Hyderabad',
    'Pune',
    'Chennai',
    'Kolkata',
  ];

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      website: '',
      location: '',
      description: '',
      email: '',
      phone: '',
    },
  });

  const onSubmit = async (data: LeadFormValues) => {
    try {
      const payload = {
        service: slugToTitle(defaultService),
        plan: selectedPackage.name,
        billingCycle: billing,
        basePrice,
        addons: selectedPackage.addons
          .filter((addon) => selectedAddons.includes(addon.id))
          .map((addon) => ({
            name: addon.name,
            price: addon.price,
          })),
        addonsTotal,
        total,
        customerDetails: data,
      };

      const res = await fetch('/api/send-plan-mail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const resExcel = await fetch('/api/send-quotation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!resExcel.ok) {
        throw new Error('Failed to send email');
      }

      if (!res.ok) {
        throw new Error('Failed to send email');
      }
      openSnackbar({
        snackMessage: 'Your Email has been sent successfully!',
        snackSeverity: 'success',
      });
    } catch (error) {
      console.error(error);

      openSnackbar({
        snackMessage: `Failed to send Email. Please try again. ${error}`,
        snackSeverity: 'error',
      });
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 0 }}>
      <Grid container spacing={4} mt={20}>
        {/* LEFT SECTION */}
        {!showForm && (
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper sx={{ p: { xs: 1.5, md: 4 } }}>
              <Typography variant="h4" fontWeight={800} gutterBottom sx={{ color: 'primary.main' }}>
                {slugToTitle(defaultService)} PACKAGES
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={3}>
                <FormControl fullWidth size="small">
                  <Select
                    value={selectedPackageId}
                    onChange={(e) => setSelectedPackageId(e.target.value)}
                  >
                    {packages.map((pkg) => (
                      <MenuItem key={pkg.id} value={pkg.id}>
                        {pkg.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth size="small">
                  <Select value={billing} onChange={(e) => setBilling(e.target.value)}>
                    {selectedPackage?.packageOptions.map((pkg) => (
                      <MenuItem key={pkg} value={pkg}>
                        {pkg}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>

              <Typography sx={{ mt: 2, fontWeight: 600, color: 'warning.main' }}>
                PACKAGE & BILLING: {formatIndianCurrencyShort(basePrice)} (
                {formatIndianCurrencyShort(monthlyBase)} × {months} MONTH
                {months > 1 && 'S'})
              </Typography>
            </Paper>

            {/* ADDONS */}
            <Paper sx={{ p: { xs: 1.5, md: 4 }, mt: 3 }}>
              <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: 'primary.main' }}>
                ADDONS
              </Typography>
              <Box
                sx={{
                  maxHeight: 400, // adjust as needed
                  overflowY: 'auto',
                  pr: 1,
                }}
              >
                {selectedPackage?.addons?.map((addon) => {
                  // const qty = addonQuantities[addon.id] || 1;
                  const isChecked = selectedAddons.includes(addon.id);
                  const toggleAddon = () => {
                    if (isChecked) {
                      setSelectedAddons(selectedAddons.filter((id) => id !== addon.id));
                    } else {
                      setSelectedAddons([...selectedAddons, addon.id]);
                    }
                  };
                  return (
                    <Box
                      key={addon.id}
                      onClick={toggleAddon}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: isChecked ? '#FFF3B0' : '#FFF7D6',
                        border: isChecked ? '2px solid #FBC02D' : '1px solid #eee',
                        boxShadow: isChecked ? '0 4px 12px rgba(0,0,0,0.08)' : 'none',
                        mt: 2,
                      }}
                    >
                      <Grid container alignItems="center" spacing={2}>
                        {/* Left Section - Checkbox + Name */}
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
                          <Grid container alignItems="center" spacing={2}>
                            <Grid size="auto">
                              <Checkbox
                                checked={selectedAddons.includes(addon.id)}
                                onClick={(e) => e.stopPropagation()}
                                onChange={toggleAddon}
                              />
                            </Grid>

                            <Grid size="grow">
                              <Typography fontWeight={isChecked ? 600 : 400}>
                                {addon?.name}
                              </Typography>
                            </Grid>
                          </Grid>
                        </Grid>

                        {/* Right Section - Price */}
                        <Grid
                          size={{ xs: 6, sm: 3, md: 3, lg: 3 }}
                          textAlign={{ xs: 'right', sm: 'right' }}
                        >
                          <Typography fontWeight={isChecked ? 600 : 400}>
                            {formatIndianCurrencyShort(addon?.price)}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  );
                })}
              </Box>
            </Paper>
          </Grid>
        )}

        {showForm && (
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper
              sx={{
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ color: 'primary.main' }} gutterBottom>
                CONTACT DETAILS
              </Typography>

              <Divider
                sx={{
                  my: 2,
                  borderBottomWidth: 3,
                  borderColor: 'primary.main',
                  borderStyle: 'dashed',
                }}
              />

              <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <Stack spacing={3} alignItems="center">
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        inputRef={field.ref}
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        label="Email"
                        sx={{
                          '& input:-webkit-autofill': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset !important',
                            WebkitTextFillColor: '#000 !important',
                            caretColor: '#000',
                            transition: 'background-color 9999s ease-out 0s',
                          },
                        }}
                        placeholder="example@gmail.com"
                        fullWidth
                        error={!!errors.website}
                        helperText={errors.website?.message}
                      />
                    )}
                  />
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <MuiTelInput
                        value={field.value}
                        onChange={(value) => {
                          // 🔥 REMOVE +91 and spaces
                          const cleaned = value.replace(/\+91\s?/, '').replace(/\s/g, '');
                          field.onChange(cleaned);
                        }}
                        onBlur={field.onBlur}
                        defaultCountry="IN"
                        onlyCountries={['IN']}
                        disableDropdown
                        forceCallingCode
                        fullWidth
                        placeholder="Enter your phone number"
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                        sx={{
                          // ✅ AUTOFILL FIX (IMPORTANT)
                          '& input:-webkit-autofill': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset',
                            WebkitTextFillColor: '#000',
                            caretColor: '#000',
                            transition: 'background-color 9999s ease-out',
                          },
                          '& input:-webkit-autofill:focus': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset',
                            WebkitTextFillColor: '#000',
                          },
                        }}
                      />
                    )}
                  />

                  {/* Website URL */}
                  <Controller
                    name="website"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        inputRef={field.ref}
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        label="Website URL"
                        placeholder="https://example.com"
                        fullWidth
                        sx={{
                          '& input:-webkit-autofill': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset !important',
                            WebkitTextFillColor: '#000 !important',
                            caretColor: '#000',
                            transition: 'background-color 9999s ease-out 0s',
                          },
                        }}
                        error={!!errors.website}
                        helperText={errors.website?.message}
                      />
                    )}
                  />
                  {/* Target Location - Autocomplete */}
                  <Controller
                    name="location"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        inputRef={field.ref}
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        label="Address"
                        sx={{
                          '& .MuiInputBase-input': {
                            '&:-webkit-autofill': {
                              WebkitBoxShadow: '0 0 0 1000px #fff inset',
                              WebkitTextFillColor: '#000',
                              caretColor: '#000',
                              transition: 'background-color 9999s ease-out',
                            },
                            '&:-webkit-autofill:focus': {
                              WebkitBoxShadow: '0 0 0 1000px #fff inset',
                              WebkitTextFillColor: '#000',
                            },
                          },
                        }}
                        placeholder="Enter Address"
                        multiline
                        rows={2}
                        fullWidth
                        error={!!errors.description}
                        helperText={errors.description?.message}
                      />
                    )}
                  />

                  {/* Description */}
                  <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        inputRef={field.ref}
                        value={field.value ?? ''}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        name={field.name}
                        label="Description"
                        placeholder="Enter description"
                        multiline
                        rows={4}
                        sx={{
                          '& .MuiOutlinedInput-root input:-webkit-autofill': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset !important',
                            WebkitTextFillColor: '#000 !important',
                            caretColor: '#000',
                          },
                          '& .MuiOutlinedInput-root input:-webkit-autofill:hover': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset !important',
                          },
                          '& .MuiOutlinedInput-root input:-webkit-autofill:focus': {
                            WebkitBoxShadow: '0 0 0 1000px #fff inset !important',
                          },
                        }}
                        fullWidth
                        error={!!errors.description}
                        helperText={errors.description?.message}
                      />
                    )}
                  />

                  <Button type="submit" variant="contained" size="large">
                    Submit
                  </Button>
                </Stack>
              </Box>
            </Paper>
          </Grid>
        )}

        {/* RIGHT SECTION */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: { xs: 1.5, md: 4 } }}>
            <Typography variant="h6" fontWeight={700}>
              ORDER SUMMARY
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography>
              {slugToTitle(defaultService) || 'Digital Marketing'}: <b>{selectedPackage?.name}</b>
            </Typography>

            <Typography>
              Billing Cycle: <b>{billing}</b>
            </Typography>

            <Divider sx={{ my: 2 }} />

            {selectedPackage.addons.map(
              (addon) =>
                selectedAddons.includes(addon.id) && (
                  <Typography key={addon.id}>
                    {addon.name}: ₹{addon.price}
                  </Typography>
                ),
            )}

            <Box
              sx={{
                mt: 3,
                p: 2,
                bgcolor: '#E9D8A6',
                borderRadius: 1,
                fontWeight: 700,
              }}
            >
              Total Price: {formatIndianCurrencyShort(total)}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Bottom Section */}
      <Paper
        sx={{
          mt: 4,
          p: { xs: 2, md: 3 },
          borderRadius: 2,
        }}
      >
        {/* TOP SUMMARY ROW */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <Box>
            <Typography variant="subtitle2" fontWeight={700} color="text.secondary">
              PACKAGE & BILLING
            </Typography>

            <Typography variant="subtitle2" sx={{ mt: 0.5, fontWeight: 600 }}>
              <Typography
                component="span"
                variant="subtitle2"
                sx={{ mt: 0.5, fontWeight: 800, color: 'primary.main' }}
              >
                {formatIndianCurrencyShort(basePrice)}{' '}
              </Typography>
              ({formatIndianCurrencyShort(monthlyBase)} × {months} MONTH
              {months > 1 && 'S'})
            </Typography>
          </Box>

          <Box textAlign={{ xs: 'left', md: 'right' }}>
            <Typography variant="subtitle2" fontWeight={600} color="text.secondary">
              TOTAL
            </Typography>

            <Typography variant="h6" fontWeight={700} color="warning.main">
              {formatIndianCurrencyShort(total)}
            </Typography>
          </Box>
        </Stack>

        <Divider
          sx={{
            my: 2,
            borderBottom: '3px dashed',
            borderColor: 'primary.main',
          }}
        />

        {/* BOTTOM CTA ROW */}
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <Typography variant="body1" fontWeight={500}>
            {slugToTitle(defaultService)} Package {selectedPackage.name}
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button variant="outlined" onClick={() => setShowForm(false)} sx={{ px: 4 }}>
              Back
            </Button>

            <Button variant="contained" onClick={() => setShowForm(true)} sx={{ px: 4 }}>
              Next
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
}
