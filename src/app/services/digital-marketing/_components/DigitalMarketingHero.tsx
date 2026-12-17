/* eslint-disable @next/next/no-img-element */
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { brand } from '@/theme/brand';

export default function DigitalMarketingHero({
  children,
  img,
}: {
  children: React.JSX.Element;
  img: string;
}) {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
        pt: { xs: 11, md: 15 },
        pb: { xs: 8, sm: 10, md: 0 },
        color: '#fff',
        minHeight: { xs: '100vh', md: '100vh' },
        // background: `linear-gradient(90deg, hsla(0, 0%, 9%, 1) 0%, hsla(0, 0%, 12%, 1) 53%, hsla(36, 79%, 30%, 1) 100%)`,
        display: 'flex',
        bgcolor: brand.stage,
        backgroundImage:
          'radial-gradient(ellipse 70% 70% at 78% 55%, rgba(229,154,39,0.16) 0%, rgba(22,22,22,0) 70%)',
      }}
    >
      {/* Projector beam from the logo, opening behind the illustration */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          zIndex: -1,
          top: { xs: '0%', md: '-5%' },
          bottom: { xs: '45%', md: '-5%' },
          left: { xs: '-10%', md: '46%' },
          right: 0,
          clipPath: 'polygon(0 47%, 100% 0, 100% 100%, 0 53%)',
          background:
            'linear-gradient(90deg, rgba(229,154,39,0.5) 0%, rgba(229,154,39,0.18) 40%, rgba(229,154,39,0.04) 80%, rgba(229,154,39,0) 100%)',
        }}
      />
      {/* <Image
        src="https://rankkit-strapi-db.s3.ap-south-1.amazonaws.com/seo_service_grad_1_6aad0ff0d0.webp"
        alt="Hello"
        fill
        style={{ objectFit: 'contain', zIndex: -1 }}
      /> */}
      <Container maxWidth="xl" sx={{ flex: 1 }}>
        <Grid
          container
          spacing={{ xs: 3, md: 6 }}
          alignItems={{ xs: 'center' }}
          flexDirection={{ xs: 'column-reverse', md: 'row' }}
          sx={{ minHeight: { md: '100%' } }}
        >
          <Grid size={{ xs: 12, md: 6 }}>{children}</Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ marginBlockStart: { xs: 3, md: 0 } }}>
            <Box
              sx={{
                position: 'relative',
                aspectRatio: { xs: '1 / 1', sm: '50 / 53', md: '1 / 1' },
                maxWidth: { xs: 500, md: 550 },
                marginInline: 'auto',
                width: '100%',
                borderRadius: 2,
                overflow: { xs: 'hidden', md: 'visible' },
                '& .hello': {
                  top: { xs: 0, md: '50%', lg: 8, xl: -98 },
                  left: { xs: 0, md: '50%', lg: -35, xl: -87 },
                  bottom: { xs: 0, md: -100, lg: 0, xl: 0 },
                  right: { xs: 0, md: -100, lg: 0, xl: 0 },
                  width: { xs: '100%', md: '100%', lg: '107%', xl: '125%' },
                  height: { xs: '100%', md: '100%', lg: '107%', xl: '128%' },
                  position: { md: 'absolute' },
                  transform: { md: 'translate(-50%, -50%)', lg: 'translate(0, 0)' },
                },
                // filter: 'blur(20px)',
              }}
            >
              <Box
                className="hello"
                sx={{
                  position: 'absolute',
                  // offset: 0,
                  // top: 0,
                  // left: 0,
                  // bottom: 0,
                  // right: 0,
                  zIndex: 3,
                  // width: '100%',
                  // height: '100%',
                  background: 'rgba(255, 255, 255, 0.85)',
                  borderRadius: '25px',
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                  filter: 'blur(2px)',
                  opacity: 0.1,
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.77)',
                }}
              />
              <img
                className="hello"
                // src={digiImg.src}
                src={img}
                alt="How SEO services work to improve search rankings and traffic"
                style={{
                  backgroundColor: 'transparent',
                  objectFit: 'contain',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
