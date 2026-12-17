import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';

import MenuIcon from '@mui/icons-material/Menu';
import { Button, Divider, IconButton, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import logo from '@/assets/images/adexpert-logo.png';
import CloseIcon from '@mui/icons-material/Close';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import CallRoundedIcon from '@mui/icons-material/CallRounded';

// const sideBarData = [
//   { text: 'Home', href: '/' },
//   { text: 'Studio', href: '/studio' },
//   { text: 'Services', href: '/services' },
//   { text: 'Web development', href: '/services/web-development' },
//   { text: 'Branding & Multimedia', href: '/services/branding-and-multimedia' },
//   { text: 'CreatorsNest', href: '/services/creator-nest' },
//   { text: 'Media Production', href: '/services/media-production' },
//   { text: 'SEO Services', href: '/services/seo-services' },
//   { text: 'Digital Marketing', href: '/services/digital-marketing' },
//   { text: 'Social Media Management', href: '/services/social-media-management' },
// ];

export default function SidebarDrawer() {
  const [open, setOpen] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const pathname = usePathname();
  // console.log('pathname: ', pathname);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Digital Marketing Agency', href: '/services/digital-marketing' },
    { label: 'SEO Services', href: '/services/seo' },
    { label: 'Brand Promotion', href: '/services/brand-promotion' },
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Contact Us', href: '/contact-us' },
  ];
  const phoneNumber = '+91-9090434376';
  const telLink = `tel:${phoneNumber.replace(/\s+/g, '')}`;
  // const getTargetPath = (href: string) => (href === '/' ? '/' : `/services/${href}`);
  const list = (navLinkss: { label: string; href: string }[]) => (
    <Box sx={{ width: 250 }}>
      <Stack
        direction="row"
        sx={{
          paddingBlock: 2,
          paddingInline: 2,
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Image src={logo} alt="Ad Expert" width={160} style={{ height: 'auto' }} />
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </Stack>
      <Divider />

      <Divider />

      {/* Navigation Tabs */}
      <Stack component="nav" spacing={1} px={2} py={2}>
        {navLinkss.map((item) => {
          // console.log('item.href: ', item.href);
          // const targetPath = getTargetPath(item.href);
          // const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(targetPath);
          const isActive = item.href === pathname;

          return (
            <Typography
              key={item.label}
              component={Link}
              href={item.href}
              onClick={handleClose}
              sx={{
                px: 2,
                py: 1.2,
                borderRadius: 1,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? 'primary.main' : 'text.primary',
                textDecoration: 'none',
                borderLeft: '3px solid',
                borderLeftColor: isActive ? 'primary.main' : 'transparent',
                bgcolor: isActive ? 'rgba(229,154,39,0.08)' : 'transparent',
                lineHeight: 1,
                transition: 'all 0.2s ease',

                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              {item.label}
            </Typography>
          );
        })}
      </Stack>

      <Divider sx={{ my: 2 }} />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, justifyContent: 'center' }}>
        {/* Call Button */}
        <Button
          variant="outlined"
          href={telLink}
          startIcon={<CallRoundedIcon />}
          sx={{
            textTransform: 'none',
            fontWeight: 800,
            borderRadius: 2,
            px: 3,
            fontSize: 'clamp(14px,1.1vw,15px)',
          }}
        >
          {phoneNumber}
        </Button>
      </Box>
      {/* Contact */}
      {/* <Box sx={{ paddingInline: 2 }}>
        <Typography fontWeight="bold">Contact</Typography>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            listStyleType: 'none',
            gap: { xs: '10px', md: '20' },
            marginTop: { xs: '5px', md: '10' },
          }}
        >
          <li>
            {' '}
            Ambience Court, 1702-1703, Phase 2, Sector 19E, Vashi, Navi Mumbai, Maharashtra 400703
          </li>
          <li>+91 - 9090434376</li>
          <li>info@rankkit.com</li>
        </Box>
      </Box> */}
    </Box>
  );

  return (
    <div>
      <IconButton onClick={handleOpen}>
        <MenuIcon />
      </IconButton>
      <Drawer open={open} anchor="right" onClose={handleClose}>
        {list(navLinks)}
      </Drawer>
    </div>
  );
}
