'use client';

import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { MuiTelInput } from 'mui-tel-input';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CallbackFormValues, callbackSchema } from './callbackSchema';
import { BUDGETS, SERVICES } from './HeroSection';

const inputSx = {
  width: '100%',
  '& .MuiInputBase-root': { height: 30 },
  '& .MuiInputBase-input': {
    height: 30,
    fontSize: 14,
    lineHeight: 1.2,
    padding: '4px 8px',
    boxSizing: 'border-box',
    // 🔥 Autofill fixes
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
};

const menuItemSx = {
  minHeight: 30,
  height: 30,
  fontSize: 14,
  padding: '4px 8px',
};
const menuProps = {
  PaperProps: {
    sx: {
      mt: 0.5,
      '& .MuiMenuItem-root': {
        minHeight: 30,
        height: 30,
        fontSize: 14,
        padding: '4px 8px',
      },
    },
  },
};

export default function CallbackForm() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0],
      budget: BUDGETS[0],
      robot: false,
    },
  });
  console.log('watch: ', watch());

  const onSubmit = (data: CallbackFormValues) => {
    console.log('FORM DATA', data);
  };

  return (
    <Grid size={{ xs: 12, md: 6 }} sx={{ justifyItems: 'flex-start' }}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          //   display: 'flex',
          //   flexDirection: 'column',
          //   gap: 2,
          //   maxWidth: 420,
          //   bgcolor: '#fff',
          //   padding: 2,
          //   borderRadius: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.4,
          width: '100%', // important
          maxWidth: {
            xs: '80%', // mobile
            sm: 390, // small screens
            md: 420, // tablets / small laptops
            xl: 420, // large screens
          },
          bgcolor: '#fff',
          p: 3.5,
          borderRadius: 1,
          mx: 'auto', // center horizontally
        }}
      >
        {/* Header */}
        <Box
          sx={{
            paddingInline: 1,
            paddingBlock: 1.6,
            borderBottom: '3px dashed',
            borderColor: '#C77A0E',
            color: '#161616',
            textAlign: 'center',
            bgcolor: '#E59A2729',
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{ fontWeight: 900, fontSize: 'clamp(14px, 2.5vw, 18px)' }}
          >
            GET A CALL BACK IN ONE CLICK
          </Typography>
        </Box>

        {/* Full Name */}
        <Box>
          <InputLabel
            sx={{
              fontSize: 14,
              fontWeight: 600,
              color: errors.name ? 'error.main' : 'text.primary',
            }}
          >
            Full Name
          </InputLabel>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                sx={inputSx}
                size="small"
                placeholder="Enter your full name"
                error={!!errors.name}
                helperText={errors.name?.message}
                FormHelperTextProps={{
                  sx: {
                    fontWeight: 500,
                    fontSize: 12,
                  },
                }}
              />
            )}
          />
        </Box>

        {/* Phone */}
        <Box>
          {/* Static label */}
          <Box
            sx={{
              fontSize: 14,
              mb: '4px',
              color: errors.phone ? 'error.main' : 'text.primary',
              fontWeight: 600,
            }}
          >
            Phone
          </Box>

          <FormControl fullWidth error={!!errors.phone}>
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
                  FormHelperTextProps={{
                    sx: {
                      fontWeight: 500,
                      fontSize: 12,
                    },
                  }}
                  sx={{
                    '& .MuiInputBase-root': {
                      height: 30,
                      fontSize: 14,
                      paddingLeft: 0,
                    },
                    /* 🔴 BORDER — normal */
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: errors.phone ? 'error.main' : 'rgba(0,0,0,0.23)',
                    },

                    /* 🔴 BORDER — hover */
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: errors.phone ? 'error.main' : 'text.primary',
                    },

                    /* 🔴 BORDER — focus */
                    '& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: errors.phone ? 'error.main' : 'primary.main',
                      borderWidth: 1.5,
                    },
                    '& .MuiTelInput-CallingCode': {
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: 30,
                      padding: '0 8px',
                      borderRight: '1px solid #ccc',
                      marginRight: 8,
                      fontSize: 14,
                    },

                    '& input': {
                      height: 30,
                      fontSize: 14,
                      padding: '4px 8px',
                      boxSizing: 'border-box',
                      backgroundColor: '#fff',
                    },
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

            <FormHelperText sx={{ fontWeight: 500 }}>{errors.phone?.message}</FormHelperText>
          </FormControl>
        </Box>

        {/* Website */}
        <Box>
          {/* Static label */}
          <Box
            sx={{
              fontSize: 14,
              mb: '4px',
              fontWeight: 600,
              color: errors.email ? 'error.main' : 'text.primary',
            }}
          >
            Email
          </Box>

          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <TextField
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                inputRef={field.ref}
                sx={inputSx}
                size="small"
                placeholder="Enter your email address"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
        </Box>

        {/* Service */}
        <Box>
          <Box sx={{ fontSize: 14, mb: '4px', fontWeight: 600 }}>Service</Box>

          <FormControl fullWidth error={!!errors.service} size="small">
            <Controller
              name="service"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  inputRef={field.ref}
                  sx={inputSx}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        mt: 0.5,
                        '& .MuiMenuItem-root': {
                          minHeight: 30,
                          height: 30,
                          fontSize: 14,
                          padding: '4px 8px',
                        },
                      },
                    },
                  }}
                >
                  {SERVICES.map((s) => (
                    <MenuItem key={s} value={s} sx={menuItemSx}>
                      {s}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.service?.message}</FormHelperText>
          </FormControl>
        </Box>

        {/* Budget */}
        <Box>
          <Box sx={{ fontSize: 14, mb: '4px', fontWeight: 600 }}>Service</Box>

          <FormControl fullWidth error={!!errors.service} size="small">
            <Controller
              name="budget"
              control={control}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  inputRef={field.ref}
                  sx={inputSx}
                  MenuProps={{
                    PaperProps: {
                      sx: {
                        mt: 0.5,
                        '& .MuiMenuItem-root': {
                          minHeight: 30,
                          height: 30,
                          fontSize: 14,
                          padding: '4px 8px',
                        },
                      },
                    },
                  }}
                >
                  {BUDGETS.map((s) => (
                    <MenuItem key={s} value={s} sx={menuItemSx}>
                      {s}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.budget?.message}</FormHelperText>
          </FormControl>
        </Box>

        {/* Robot Checkbox */}
        <FormControl error={!!errors.robot}>
          <Controller
            name="robot"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                sx={{
                  alignItems: 'center',
                }}
                label={<Box sx={{ fontSize: 14 }}>{`I'm not a robot`}</Box>}
                control={
                  <Checkbox
                    checked={field.value as boolean}
                    onChange={(e) => field.onChange(e.target.checked)}
                    inputRef={field.ref}
                  />
                }
              />
            )}
          />

          <FormHelperText sx={{ marginLeft: 0 }}>{errors.robot?.message}</FormHelperText>
        </FormControl>

        {/* Submit */}
        <Button
          type="submit"
          fullWidth
          sx={{
            bgcolor: '#161616',
            color: 'common.white',
            fontWeight: 700,
            height: 40,
            transition: 'background-color 250ms ease-in-out',
            // '&:hover': { bgcolor: '#161616' },
          }}
        >
          Submit
        </Button>
      </Box>
    </Grid>
  );
}
