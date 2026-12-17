import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Instagram, LinkedIn } from '@mui/icons-material';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Image from 'next/image';
import Link from 'next/link';
import logoLight from '@/assets/images/adexpert-logo-light.png';
import { brand } from '@/theme/brand';

const serviceLinks = [
  { label: 'Digital Marketing', href: '/services/digital-marketing' },
  { label: 'SEO Services', href: '/services/seo' },
  { label: 'Campaign Marketing', href: '/services/campaign-marketing' },
  { label: 'Brand Promotion', href: '/services/brand-promotion' },
  { label: 'Influencer Marketing', href: '/services/influencer-marketing' },
  { label: 'Web Development', href: '/services/web-development' },
];

const linkSx = {
  color: 'rgba(255,255,255,0.78)',
  textDecoration: 'none',
  fontSize: 15,
  fontWeight: 500,
  letterSpacing: '0.01em',
  width: 'fit-content',
  transition: 'color 200ms ease',
  '&:hover, &:focus-visible': { color: brand.orange },
} as const;

const headingSx = {
  fontWeight: 700,
  fontSize: 16,
  color: '#fff',
  mb: 2.5,
} as const;

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: brand.stage,
        color: 'rgba(255,255,255,0.78)',
        backgroundImage: brand.beamSoft,
        backgroundRepeat: 'no-repeat',
        pt: { xs: 7, md: 10 },
        pb: 3,
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 4 }}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 6, lg: 3.5 }}>
            <Stack spacing={2.5} sx={{ maxWidth: 340 }}>
              <Box
                component={Link}
                href="/"
                aria-label="Ad Expert home"
                sx={{ width: 'fit-content' }}
              >
                <Image
                  src={logoLight}
                  alt="Ad Expert — Visual Ad Agency"
                  width={220}
                  style={{ height: 'auto', display: 'block' }}
                />
              </Box>

              {/* Tagline set the way the logo sets it: tracked caps between orange rules */}
              <Stack direction="row" alignItems="center" spacing={1.5} aria-hidden>
                <Box sx={{ width: 28, height: 2, bgcolor: brand.orange }} />
                <Typography
                  component="span"
                  sx={{ color: '#fff', fontSize: 12, fontWeight: 600, letterSpacing: '0.42em' }}
                >
                  VISUAL AD AGENCY
                </Typography>
                <Box sx={{ width: 28, height: 2, bgcolor: brand.orange }} />
              </Stack>

              <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: 15, lineHeight: 1.7 }}>
                Cinematic content meets digital strategy. We combine storytelling and data-driven
                marketing to elevate your brand.
              </Typography>

              <Stack direction="row" spacing={1}>
                <IconButton
                  LinkComponent={Link}
                  href="https://www.instagram.com/the_adexpert/"
                  aria-label="Ad Expert on Instagram"
                  title="Visit Ad Expert on Instagram"
                  sx={{
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.18)',
                    '&:hover': {
                      color: brand.ink,
                      bgcolor: brand.orange,
                      borderColor: brand.orange,
                    },
                  }}
                >
                  <Instagram fontSize="small" />
                </IconButton>
                <IconButton
                  LinkComponent={Link}
                  href="https://in.linkedin.com/company/theadexpert"
                  aria-label="Ad Expert on LinkedIn"
                  title="Visit Ad Expert on LinkedIn"
                  sx={{
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.18)',
                    '&:hover': {
                      color: brand.ink,
                      bgcolor: brand.orange,
                      borderColor: brand.orange,
                    },
                  }}
                >
                  <LinkedIn fontSize="small" />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>

          {/* Services */}
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 2.5 }}>
            <Typography component="h2" sx={headingSx}>
              Services
            </Typography>
            <Stack component="ul" spacing={1.4} sx={{ listStyle: 'none', p: 0, m: 0 }}>
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Typography component={Link} href={item.href} sx={linkSx}>
                    {item.label}
                  </Typography>
                </li>
              ))}
            </Stack>
          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 3 }}>
            <Typography component="h2" sx={headingSx}>
              Contact
            </Typography>
            <Stack component="ul" spacing={2} sx={{ listStyle: 'none', p: 0, m: 0 }}>
              <Stack component="li" direction="row" spacing={1.5}>
                <PlaceOutlinedIcon sx={{ color: brand.orange, fontSize: 20, mt: '2px' }} />
                <Typography sx={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.78)' }}>
                  Ambience Court, 1703, Phase 2, Sector 19E, Vashi, Navi Mumbai, Maharashtra 400703
                </Typography>
              </Stack>
              <Stack component="li" direction="row" spacing={1.5} alignItems="center">
                <CallOutlinedIcon sx={{ color: brand.orange, fontSize: 20 }} />
                <Typography component="a" href="tel:+919090434376" sx={linkSx}>
                  +91 90904 34376
                </Typography>
              </Stack>
              <Stack component="li" direction="row" spacing={1.5} alignItems="center">
                <MailOutlineRoundedIcon sx={{ color: brand.orange, fontSize: 20 }} />
                <Typography
                  component="a"
                  href="mailto:rankkitmedia@gmail.com?subject=Inquiry&body=I would like to know your services"
                  sx={{ ...linkSx, wordBreak: 'break-all' }}
                >
                  rankkitmedia@gmail.com
                </Typography>
              </Stack>
            </Stack>
          </Grid>

          {/* Location */}
          <Grid size={{ xs: 12, md: 6, lg: 3 }}>
            <Typography component="h2" sx={headingSx}>
              Location
            </Typography>
            <Box
              sx={{
                width: '100%',
                height: { xs: 200, sm: 240 },
                borderRadius: 2,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.14)',
                bgcolor: brand.inkRaised,
              }}
            >
              <iframe
                title="Ad Expert location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.9620906307714!2d73.00901708025302!3d19.08557443920412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c117f605b2f1%3A0xfefff80a3a005cb2!2sRankKit%20Media!5e1!3m2!1sen!2sin!4v1767955646052!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
              />
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: '1px solid rgba(255,255,255,0.12)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1,
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography sx={{ fontSize: 14, color: 'rgba(255,255,255,0.65)' }}>
            © {currentYear} Ad Expert. All rights reserved.
          </Typography>
          <Typography
            component={Link}
            href="/contact-us"
            sx={{
              ...linkSx,
              fontSize: 14,
              color: brand.orange,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              '&:hover': { color: '#fff' },
            }}
          >
            Start a project
            <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
