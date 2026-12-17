'use client';

import { createTheme } from '@mui/material/styles';
import { brand } from './brand';

const theme = createTheme({
  cssVariables: true,
  palette: {
    // Logo ink: text, dark surfaces, primary structure.
    primary: {
      main: brand.ink,
      light: brand.inkLine,
      dark: '#000000',
      contrastText: '#FFFFFF',
    },
    // Logo orange: fills and accents. `dark` is the text-safe step on white.
    secondary: {
      main: brand.orange,
      light: brand.orangeHover,
      dark: brand.orangeText,
      contrastText: brand.ink,
    },
    text: {
      primary: brand.ink,
      secondary: brand.inkMuted,
    },
    error: {
      main: '#D32F2F',
    },
    divider: 'rgba(22,22,22,0.12)',
    grey: {
      50: '#FAF9F7',
      100: brand.sand,
      200: '#FBFAF8',
      300: '#F4F2EE',
      400: '#5D5A55',
      800: 'rgba(22,22,22,0.87)',
      900: brand.ink,
    },
    background: {
      default: '#fff',
      paper: '#fff',
    },
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: 'var(--font-inter), system-ui, sans-serif',
    h1: {
      fontSize: '44px',
      lineHeight: 1.15,
      '@media (max-width:900px)': {
        fontSize: '40px',
      },
    },
    h2: {
      fontSize: '44px',
      lineHeight: 1.2,
      '@media (max-width:1200px)': {
        fontSize: '40px',
      },
    },
    h3: {
      fontSize: '36px',
      lineHeight: 1.25,
    },
    h4: {
      fontSize: '32px',
      lineHeight: 1.3,
    },
    h5: {
      fontSize: '28px',
      lineHeight: 1.35,
    },
    h6: {
      fontSize: '24px',
      lineHeight: 1.4,
    },
    subtitle1: {
      fontSize: '20px',
      fontWeight: 400,
    },
    subtitle2: {
      fontSize: '18px',
      fontWeight: 400,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '16px',
      fontWeight: 500,
      letterSpacing: '0.9px',
      wordSpacing: '2px',
      lineHeight: 1.4,
    },
    caption: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '::selection': {
          backgroundColor: brand.orange,
          color: brand.ink,
        },
        html: {
          scrollbarColor: `${brand.orange} ${brand.sand}`,
          accentColor: brand.orange,
        },
        ':focus-visible': {
          outline: `2px solid ${brand.orange}`,
          outlineOffset: '2px',
        },
        'a:not(.MuiButtonBase-root)': {
          textUnderlineOffset: '0.2em',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 600,
          letterSpacing: '0.01em',
          transition:
            'transform 220ms cubic-bezier(0.16,1,0.3,1), box-shadow 220ms cubic-bezier(0.16,1,0.3,1), background-color 200ms ease, border-color 200ms ease, color 200ms ease',
        },
        text: {
          '&:hover': {
            color: brand.orangeText,
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
          },
        },
      },
      variants: [
        {
          props: { variant: 'contained' },
          style: {
            background: brand.orange,
            borderRadius: '10px',
            paddingInline: '28px',
            paddingBlock: '12px',
            textTransform: 'none',
            fontWeight: 700,
            fontSize: '16px',
            color: brand.ink,
            boxShadow: '0 6px 18px -6px rgba(229,154,39,0.55)',
            width: 'fit-content',
            '&:hover': {
              background: brand.orangeHover,
              transform: 'translateY(-2px)',
              boxShadow: '0 14px 30px -10px rgba(229,154,39,0.7)',
            },
            '&:active': {
              transform: 'translateY(0)',
            },
            '&.Mui-disabled': {
              background: brand.sandLine,
              color: 'rgba(22,22,22,0.45)',
              boxShadow: 'none',
            },
          },
        },
      ],
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
        },
      },
    },
    MuiFab: {
      styleOverrides: {
        primary: {
          backgroundColor: brand.ink,
          color: brand.orange,
          '&:hover': {
            backgroundColor: '#000',
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: brand.orange,
          height: 3,
        },
      },
    },
  },
});

export default theme;
