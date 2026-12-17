import { Box, Button, Chip, Stack, Typography } from '@mui/material';
import Link from 'next/link';

export default function WebFinalize() {
  return (
    <Box sx={{ maxWidth: 760 }}>
      <Stack spacing={2.2} sx={{ padding: 2 }}>
        <Chip
          label="Web Development"
          sx={{
            alignSelf: 'flex-start',
            fontWeight: 600,
            borderRadius: 999,
            bgcolor: 'rgba(255, 255, 255, 0.10)',
            border: '1px solid',
            borderColor: 'rgba(214,204,190, 0.32)',
            color: '#fff',
          }}
        />

        <Typography
          component="h1"
          sx={{
            fontWeight: 950,
            lineHeight: 1.05,
            fontSize: { xs: '2.2rem', sm: '2.9rem', md: '3.3rem' },
          }}
        >
          High-Performance Websites
          <br />
          Built to Convert &amp; Scale
        </Typography>

        <Typography
          sx={{
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.85,
            fontSize: { xs: 15, md: 16 },
            maxWidth: 640,
          }}
        >
          We build fast, SEO-ready, mobile-first websites that look premium, load instantly, and
          turn visitors into leads. Clean code, modern UI, and a structure built for growth.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.6} sx={{ pt: 1 }}>
          <Button
            variant="contained"
            size="large"
            // href="#contact"
            LinkComponent={Link}
            href="/contact-us"
            sx={{
              px: 3.6,
              py: 1.25,
              borderRadius: 2,
              fontWeight: 900,
              textTransform: 'none',
            }}
          >
            Build My Website
          </Button>

          <Button
            variant="outlined"
            size="large"
            // href="#website-process"
            href="/services/web-development?to=website-development-process-agile"
            component={Link}
            sx={{
              px: 3.6,
              py: 1.25,
              borderRadius: 2,
              fontWeight: 900,
              textTransform: 'none',
              color: '#fff',
              borderColor: 'rgba(255,255,255,0.6)',
              '&:hover': {
                borderColor: '#fff',
                backgroundColor: 'rgba(255,255,255,0.08)',
              },
            }}
          >
            See Our Process
          </Button>
        </Stack>

        <Typography
          sx={{
            mt: 1,
            fontSize: 13,
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          Mobile-first • SEO-friendly structure • Fast load times • Scalable architecture
        </Typography>
      </Stack>
    </Box>
  );
}
