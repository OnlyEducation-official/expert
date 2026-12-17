'use client';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import z from 'zod';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { MuiTelInput } from 'mui-tel-input';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
// uuid
import { v4 as uuidv4 } from 'uuid';
import Link from 'next/link';
import { isValidNumber } from 'libphonenumber-js';
import { useSnackbar } from '@/components/SnackbarContext';
import { ContactFormScehmaType } from '@/types/ContactForm';

export const contactSchema = z.object({
  name: z
    .string()
    .min(4, 'Name must be at least 4 characters long')
    .max(50, 'Name cannot exceed 50 characters'),
  email: z.email({ message: 'Invalid email address' }),
  phone: z.string().refine((value) => isValidNumber(value, 'IN'), {
    message: 'Invalid phone number',
  }),
  message: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export default function ContactSection() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const contactList = [
    {
      id: 'office',
      icon: <LocationOnOutlinedIcon />,
      title: 'Visit Our Office',
      description: 'Visit our location in real life.',
      action: 'Ambience Court, 1703, Phase 2, Sector 19E, Vashi, Navi Mumbai, Maharashtra 400703',
      href: 'https://www.google.com/maps/place/Rankkit+Media+%E2%80%93+Digital+Marketing+Agency+in+Navi+Mumbai/@19.0860399,73.0091906,19.25z/data=!4m6!3m5!1s0x3be7c117f605b2f1:0xfefff80a3a005cb2!8m2!3d19.0859073!4d73.0091185!16s%2Fg%2F11xdjw83mb?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoKLDEwMDc5MjA2N0gBUAM%3D',
    },
    {
      id: 'email',
      icon: <EmailOutlinedIcon />,
      title: 'Email Us',
      description: 'Send us your queries anytime.',
      action: 'connect@rankkit.in',
      href: 'mailto:connect@rankkit.in',
    },
    {
      id: 'call',
      icon: <CallOutlinedIcon />,
      title: 'Call Us',
      description: 'Mon–Fri from 9am to 6pm.',
      action: '+91 9090434376',
      href: 'tel:+9090434376',
    },
  ];

  const { openSnackbar } = useSnackbar();

  const onSubmit = async (data: ContactFormScehmaType) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error('Something went wrong!');
      }

      openSnackbar({
        snackMessage: 'Your message has been sent successfully!',
        snackSeverity: 'success',
      });
      reset();
    } catch (err) {
      openSnackbar({
        snackMessage: `Failed to send message. Please try again. ${err}`,
        snackSeverity: 'error',
      });
    }
  };
  return (
    <Box>
      <Box
        height="fit-content"
        sx={{
          paddingInline: { xs: 3, md: 5 },
          paddingBlockStart: 6,
          paddingBlockEnd: 3,
          marginBlockStart: 7,
        }}
      >
        {/* Heading */}
        <Stack
          direction="row"
          justifyContent="space-between"
          sx={{
            width: 1,
            paddingInlineEnd: { xs: 0, lg: 4.5 },
            flexDirection: { xs: 'column', md: 'row' },
            rowGap: 2,
          }}
        >
          <Typography
            variant="h1"
            fontWeight={600}
            lineHeight={1.25}
            sx={{
              fontSize: {
                xs: '1.75rem',
                sm: '2rem',
                md: '2.25rem',
              },
              maxWidth: '100%',
            }}
          >
            Let’s Talk About Your Project
          </Typography>
          {/* <Button
            variant="outlined"
            component={Link}
            href="/"
            sx={{ color: 'text.primary', order: { xs: -1, md: 1 }, width: 'fit-content' }}
          >
            Home
          </Button> */}
        </Stack>

        {/* Description */}
        <Typography
          // component={MotionParagraph}
          // variants={fadeUpVariants}
          variant="body1"
          sx={{
            fontSize: {
              xs: '0.95rem',
              sm: '1rem',
            },
            width: { lg: '650px' },
            paddingBlockStart: 1,
          }}
        >
          Have a project in mind or need help growing your brand? Share your requirements with
          Ad Expert, and our team will review your inquiry and get back to you within{' '}
          <Box component="span" sx={{ fontWeight: 500, color: 'text.primary' }}>
            24 hours
          </Box>
          .
        </Typography>
      </Box>
      <Grid
        container
        sx={{
          height: 1,
          minHeight: { xs: 'auto', md: 'calc(100vh - 177px)' },
          // py: { xs: 3, sm: 4, md: 10 },
          px: { xs: 2, sm: 3, md: 5 },
          flexShrink: 1,
          flexDirection: { xs: 'column-reverse', md: 'row' },
          paddingBlockEnd: 3,
          // bgcolor: '#fffbf9',
          // border: '1px solid red',
        }}
        spacing={{ xs: 4, md: 4 }}
      >
        {/* Left Content */}
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: 'auto',
            gap: { xs: 3, sm: 4, md: 5 },
            justifyContent: { xs: 'flex-start', sm: 'space-between' },
            // bgcolor: 'red',
            // border: '1px solid blue',
            flex: 1,
          }}
        >
          <Box
            // component={MotionDiv}
            // variants={leftContainerVariants}
            // initial="hidden"
            // whileInView="visible"
            // viewport={{ once: true, amount: 0.5 }}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 1.5, sm: 2.5 },
              justifyContent: { xs: 'flex-start', sm: 'center' },
              width: '100%',
              maxWidth: { xs: '100%' },
              mx: { xs: 0, sm: 'auto' },
              flex: 1,
            }}
          >
            {/* iFrame */}
            <Box
              // component={MotionDiv}
              // variants={iframeVariants}
              sx={{
                width: '100%',
                height: {
                  xs: 200,
                  sm: 280,
                  md: 400,
                  lg: 1,
                },
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: '#fafafa',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
              }}
            >
              <iframe
                title="Studio Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1885.2429343365968!2d73.00937057753454!3d19.0863295500936!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c117f605b2f1%3A0xfefff80a3a005cb2!2sRankkit%20Media%20%E2%80%93%20Digital%20Marketing%20Agency%20in%20Navi%20Mumbai!5e0!3m2!1sen!2sin!4v1768897624454!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
              />
            </Box>
          </Box>

          <Grid container size={12} sx={{ p: 0 }} spacing={3}>
            {contactList.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={uuidv4()}>
                {/* Icon */}
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    backgroundColor: '#FEF8F0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'primary.main',
                    mb: 0.5,
                  }}
                >
                  {item.icon}
                </Box>

                {/* Title */}
                <Typography
                  variant="h2"
                  fontWeight={600}
                  sx={{ mb: 0.5, lineHeight: 'normal', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}
                >
                  {item.title}
                </Typography>

                {/* Description */}
                <Typography variant="body2" color="text.secondary" mb={0.75}>
                  {item.description}
                </Typography>

                {/* Action text */}
                {item.title === 'Email Us' ? (
                  <Typography
                    component="a"
                    variant="body2"
                    href="mailto:connect@rankkit.in?subject=Media%20Services%20Inquiry"
                    sx={{
                      color: 'primary.main',
                      fontWeight: 500,
                      cursor: 'pointer',
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                      maxWidth: { xs: 1, md: 250 },
                      textDecoration: 'none',
                    }}
                  >
                    {item.action}
                  </Typography>
                ) : (
                  <Link
                    href={item.href || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <Typography
                      component="span"
                      variant="body2"
                      sx={{
                        color: 'primary.main',
                        fontWeight: 500,
                        cursor: 'pointer',
                        '&:hover': {
                          textDecoration: 'underline',
                        },
                        maxWidth: { xs: 1, md: 250 },
                      }}
                    >
                      {item.action}
                    </Typography>
                  </Link>
                )}
              </Grid>
            ))}
          </Grid>
        </Grid>

        <Grid
          size={{ xs: 12, md: 4 }}
          spacing={{ xs: 2, sm: 2.5, md: 6 }}
          sx={{
            paddingBlock: {
              xs: 3,
              sm: 4,
              md: 5,
              lg: 6,
            },

            paddingInline: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },

            borderRadius: {
              xs: 2,
              sm: 3,
              md: 4,
              lg: 5,
            },

            boxShadow: {
              xs: '0px 4px 12px rgba(0,0,0,0.06)',
              sm: '0px 6px 20px rgba(0,0,0,0.08)',
              md: '0px 10px 30px rgba(0,0,0,0.10)',
              lg: '0px 16px 40px rgba(0,0,0,0.12)',
            },
            maxWidth: { xs: 'fit-content', sm: 520 },
            // border: '1px solid green',
            mx: 'auto',
            bgcolor: '#fff',
            height: { xs: 'fit-content', md: 'auto' },
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          }}
        >
          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid
              container
              spacing={2}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 4,
              }}
            >
              <Grid size={12} sx={{ textAlign: { xs: 'center', lg: 'left' } }}>
                <Box>
                  <Typography component="h2" variant="h4" fontWeight={600} gutterBottom>
                    Contact Us
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    Fill out the form and we’ll get back to you shortly.
                  </Typography>
                </Box>
              </Grid>
              {/* Name */}
              <Grid size={12}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      fullWidth
                      label="Name"
                      error={!!errors.name}
                      variant="outlined"
                      helperText={errors.name?.message}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                      placeholder="eg: rohan sharma"
                      sx={{
                        '& input': {
                          backgroundColor: '#fff',
                        },

                        '& input:-webkit-autofill': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                          WebkitTextFillColor: '#000',
                          caretColor: '#000',
                          transition: 'background-color 9999s ease-out',
                        },

                        '& input:-webkit-autofill:focus': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                        },
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid size={12}>
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      fullWidth
                      label="Email"
                      error={!!errors.name}
                      variant="outlined"
                      helperText={errors.name?.message}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                      placeholder="eg: example@gmail.com"
                      sx={{
                        '& input': {
                          backgroundColor: '#fff',
                        },

                        '& input:-webkit-autofill': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                          WebkitTextFillColor: '#000',
                          caretColor: '#000',
                          transition: 'background-color 9999s ease-out',
                        },

                        '& input:-webkit-autofill:focus': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                        },
                      }}
                    />
                  )}
                />
              </Grid>

              {/* Phone (India) */}
              <Grid size={12}>
                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <MuiTelInput
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      defaultCountry="IN"
                      fullWidth
                      onlyCountries={['IN']}
                      label="Phone Number"
                      placeholder="eg: 9876543210"
                      disableDropdown
                      error={!!errors.phone}
                      helperText={errors.phone?.message}
                      forceCallingCode
                      sx={{
                        '& input': {
                          backgroundColor: '#fff',
                        },

                        '& input:-webkit-autofill': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                          WebkitTextFillColor: '#000',
                          caretColor: '#000',
                          transition: 'background-color 9999s ease-out',
                        },

                        '& input:-webkit-autofill:focus': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                        },
                      }}
                    />
                  )}
                />
              </Grid>

              {/* Message */}
              <Grid size={12}>
                <Controller
                  name="message"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      name={field.name}
                      value={field.value}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      fullWidth
                      label="Message"
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                      placeholder="Briefly describe your studio, videography, or photography needs."
                      multiline
                      rows={4}
                      error={!!errors.message}
                      helperText={errors.message?.message}
                      sx={{
                        '& input': {
                          backgroundColor: '#fff',
                        },

                        '& input:-webkit-autofill': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                          WebkitTextFillColor: '#000',
                          caretColor: '#000',
                          transition: 'background-color 9999s ease-out',
                        },

                        '& input:-webkit-autofill:focus': {
                          WebkitBoxShadow: '0 0 0 1000px #fff inset',
                        },
                      }}
                    />
                  )}
                />
              </Grid>

              {/* Submit */}
              <Grid size={12} textAlign="center">
                <Button type="submit" variant="contained" size="large" fullWidth>
                  Send Message
                </Button>
                {/* <StudioActionButton label="send message" onClick={() => {}} /> */}
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
