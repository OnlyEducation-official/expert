'use client';

import { Box, Button, CircularProgress, Stack, Typography, useMediaQuery } from '@mui/material';
import Image from 'next/image';
import React, { Suspense } from 'react';
import { usePathname } from 'next/navigation';
// import useHoverDropdown from '@/hook/useHoverDropdown';
import useHoverDropdown from '@/hook/useHoverDropdown';
import logo from '@/assets/images/adexpert-logo.png';
import Link from 'next/link';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import SidebarDrawer from './Drawer';

type NavItem =
  | {
      type: 'link';
      label: string;
      href: string;
    }
  | {
      type: 'dropdown';
      label: string;
      href: string;
      groups: {
        label: string;
        items: { label: string; href: string }[];
      }[];
    };
const NAV_ITEMS: NavItem[] = [
  {
    type: 'link',
    label: 'Home',
    href: '/',
  },

  /* ---------------- Digital Marketing ---------------- */
  {
    type: 'dropdown',
    label: 'Services',
    href: '/services/digital-marketing',
    groups: [
      {
        label: 'Marketing Services',
        items: [
          { label: 'Digital Marketing Agency', href: '/services/digital-marketing' },
          { label: 'SEO Services', href: '/services/seo' },
          { label: 'Campaign Marketing', href: '/services/campaign-marketing' },
          { label: 'Brand Promotion', href: '/services/brand-promotion' },
          { label: 'Influencer Marketing', href: '/services/influencer-marketing' },
          { label: 'Web Development', href: '/services/web-development' },
        ],
      },
    ],
  },
  {
    type: 'link',
    label: 'Contact Us',
    href: '/contact-us',
  },

  /* ---------------- Influencer Marketing (Separated) ---------------- */
  // {
  //   type: 'link',
  //   label: 'Influencer Marketing',
  //   href: '/services/influencer-marketing',
  // },

  /* ---------------- Technology ---------------- */
  // {
  //   type: 'link',
  //   label: 'Web Development',
  //   href: '/services/web-development',
  // },
];

function DropdownMenu({
  label,
  groups,
  active,
  getLink,
}: {
  label: string;
  groups: {
    label: string;
    // href: string;
    items: { label: string; href: string }[];
  }[];
  getLink: string;
  active: boolean;
}) {
  // console.log('getLink: ', getLink);

  const { open, visible, openMenu, closeMenu } = useHoverDropdown(300, 200);
  const pathname = usePathname();
  const isPathActive = (getPathName: string, href: string) => {
    if (href === '/') return getPathName === '/';
    return getPathName.startsWith(href);
  };
  return (
    <Box position="relative" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
      <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        component={Link}
        href={getLink}
        sx={{
          textDecoration: 'none',
          cursor: 'pointer',
        }}
      >
        <Typography
          sx={{
            fontWeight: active ? 800 : 500,
            fontSize: 'clamp(16px, 1.2vw, 18px)',
            color: active ? 'primary.main' : 'text.primary',
            position: 'relative',

            '&::after': {
              content: '""',
              position: 'absolute',
              left: 0,
              bottom: -4,
              width: '100%',
              height: 2,
              bgcolor: 'primary.main',
              transform: active ? 'scaleX(1)' : 'scaleX(0)',
              transformOrigin: 'left',
              transition: 'transform 0.25s ease',
            },

            '&:hover::after': {
              transform: 'scaleX(1)',
            },
          }}
        >
          {label}
        </Typography>

        {/* Dropdown icon */}
        <ExpandMoreIcon
          sx={{
            fontSize: 20,
            color: active ? 'primary.main' : 'text.secondary',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.25s ease',
          }}
        />
      </Stack>

      {open && (
        <Box
          onMouseEnter={openMenu}
          onMouseLeave={closeMenu}
          sx={{
            position: 'absolute',
            top: '140%',
            left: 0,
            minWidth: 340,
            bgcolor: 'grey.100',
            boxShadow: '0px 16px 40px rgba(0,0,0,0.12)',
            borderRadius: 2,
            p: 2,
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transition:
              'opacity 300ms cubic-bezier(0.16,1,0.3,1), transform 300ms cubic-bezier(0.16,1,0.3,1)',
            pointerEvents: visible ? 'auto' : 'none',
          }}
        >
          {groups.map((group: { label: string; items: { label: string; href: string }[] }) => (
            <Box key={group.label}>
              {/* mb={2} */}
              {/* <Typography fontSize={13} fontWeight={800} color="text.secondary" mb={1}>
                {group.label}
              </Typography> */}

              <Stack spacing={1}>
                {group.items.map((item) => {
                  const getActiveLink = isPathActive(pathname, item.href);

                  return (
                    <Typography
                      key={item.label}
                      component={Link}
                      href={item.href}
                      sx={{
                        position: 'relative', // 🔑 REQUIRED
                        // display: 'inline-block', // 🔑 REQUIRED for underline width
                        fontSize: 'clamp(16px, 1.2vw, 18px)',
                        fontWeight: getActiveLink ? 600 : 400,
                        textDecoration: 'none',
                        color: getActiveLink ? 'primary.main' : 'text.primary',
                        '&:hover': {
                          pl: 0.5,
                          color: 'primary.main',
                          fontWeight: getActiveLink ? 600 : 400,
                        },
                        transition: 'all 0.2s ease',
                        // '&:hover': {
                        //   color: 'primary.main',
                        //   pl: 0.5,
                        // },
                        // transition: 'all 0.2s ease',
                        // '&::after': {
                        //   content: '""',
                        //   position: 'absolute',
                        //   left: 0,
                        //   bottom: -4,
                        //   width: '100%',
                        //   height: 2,
                        //   bgcolor: 'primary.main',
                        //   transform: active ? 'scaleX(1)' : 'scaleX(0)',
                        //   transformOrigin: 'left',
                        //   transition: 'transform 0.25s ease',
                        // },

                        // '&:hover::after': {
                        //   transform: 'scaleX(1)',
                        // },
                        // '&:hover': {
                        //   color: 'primary.main',
                        // },
                      }}
                    >
                      {item.label}
                    </Typography>
                  );
                })}
              </Stack>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
export default function Header() {
  const isMobile = useMediaQuery('(max-width:899px)');
  const pathname = usePathname();
  //   const [open, setOpen] = useState(false);
  //   const [visible, setVisible] = useState(false);
  const phoneNumber = '+91-9090434376';
  const telLink = `tel:${phoneNumber.replace(/\s+/g, '')}`;

  const isPathActive = (getPathName: string, href: string) => {
    if (href === '/') return getPathName === '/';
    return getPathName.startsWith(href);
  };
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        width: 1,
        py: 3,
        px: { xs: 1, lg: 4 },
        zIndex: 1000,
        bgcolor: 'common.white',
        boxShadow: '3px 2px 7px rgba(0,0,0,0.3)',
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        {/* Logo */}
        <Box
          component={Link}
          href="/"
          sx={{ position: 'relative', width: 160, aspectRatio: '1003/200' }}
        >
          <Image src={logo} fill priority alt="Ad Expert" style={{ objectFit: 'contain' }} />
        </Box>

        <Suspense fallback={<CircularProgress size={22} />}>
          {/* <Stack
            direction="row"
            alignItems="center"
            spacing={{ md: 2, lg: 4 }}
            sx={{ display: { xs: 'none', md: 'flex' } }}
            > */}
          {isMobile && <SidebarDrawer />}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 5 }}>
            {NAV_ITEMS.map((item) => {
              if (item.type === 'link') {
                // const active = pathname === item.href;
                const active = isPathActive(pathname, item.href);
                return (
                  <Typography
                    key={item.label}
                    component={Link}
                    href={item.href}
                    sx={{
                      fontWeight: active ? 600 : 500,
                      fontSize: 'clamp(16px, 1.2vw, 18px)',
                      color: active ? 'primary.main' : 'text.primary',
                      textDecoration: 'none',
                      position: 'relative',
                      cursor: 'pointer',
                      width: 'fit-content',

                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        bottom: -4,
                        width: '100%',
                        height: 2.25,
                        bgcolor: 'primary.main',
                        transform: active ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left',
                        transition: 'transform 0.25s ease',
                      },

                      '&:hover::after': {
                        transform: 'scaleX(1)',
                      },
                    }}
                  >
                    {item.label}
                  </Typography>
                );
              }

              if (item.type === 'dropdown') {
                const active = item.groups.some((g) =>
                  g.items.some((i) => pathname.startsWith(i.href)),
                );

                return (
                  <DropdownMenu
                    getLink={item.href}
                    key={item.label}
                    label={item.label}
                    groups={item.groups}
                    active={active}
                  />
                );
              }

              return null;
            })}
          </Box>

          {/* </Stack> */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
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

          {/* </Stack> */}
        </Suspense>
      </Stack>
    </Box>
  );
}
