import type { Components, Theme } from '@mui/material/styles';
import { brandTokens } from './palette';

export const components: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      '*, *::before, *::after': {
        boxSizing: 'border-box',
      },
      html: {
        backgroundColor: `var(--page-background, ${brandTokens.warmIvory})`,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
      },
      body: {
        margin: 0,
        backgroundColor: `var(--page-background, ${brandTokens.warmIvory})`,
        color: brandTokens.darkWarm,
        overflowX: 'hidden',
      },
      '::selection': {
        backgroundColor: brandTokens.champagne,
        color: brandTokens.darkWarm,
      },
      'img, picture, svg, video, canvas': {
        display: 'block',
        maxWidth: '100%',
      },
      a: {
        color: 'inherit',
        textDecorationColor: brandTokens.borderStrong,
        textUnderlineOffset: '0.22em',
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: 2,
        padding: '11px 26px',
        transition:
          'background-color 220ms ease, border-color 220ms ease, color 220ms ease, transform 220ms ease',
      },
    },
    variants: [
      {
        props: { variant: 'contained', color: 'primary' },
        style: {
          backgroundColor: brandTokens.gold,
          color: brandTokens.white,
          '&:hover': {
            backgroundColor: brandTokens.goldDark,
          },
        },
      },
      {
        props: { variant: 'outlined', color: 'primary' },
        style: {
          borderColor: brandTokens.borderStrong,
          color: brandTokens.goldDark,
          '&:hover': {
            borderColor: brandTokens.gold,
            backgroundColor: 'rgba(170, 122, 50, 0.06)',
          },
        },
      },
      {
        props: { variant: 'text', color: 'primary' },
        style: {
          color: brandTokens.goldDark,
          '&:hover': {
            backgroundColor: 'rgba(170, 122, 50, 0.06)',
          },
        },
      },
    ],
  },
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
        borderRadius: 4,
      },
      outlined: {
        borderColor: brandTokens.borderSubtle,
      },
    },
  },
  MuiCard: {
    defaultProps: {
      elevation: 0,
      variant: 'outlined',
    },
    styleOverrides: {
      root: {
        backgroundColor: brandTokens.white,
        borderColor: brandTokens.borderSubtle,
        borderRadius: 4,
        boxShadow: '0 8px 28px rgba(41, 37, 31, 0.04)',
      },
    },
  },
  MuiDivider: {
    styleOverrides: {
      root: {
        borderColor: brandTokens.borderSubtle,
      },
    },
  },
  MuiTextField: {
    defaultProps: {
      variant: 'outlined',
      fullWidth: true,
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 2,
        backgroundColor: brandTokens.white,
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: brandTokens.borderSubtle,
          transition: 'border-color 200ms ease',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: brandTokens.borderStrong,
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: brandTokens.gold,
          borderWidth: 1.5,
        },
      },
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: {
        color: brandTokens.mutedWarm,
        '&.Mui-focused': {
          color: brandTokens.goldDark,
        },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: 2,
        fontWeight: 500,
        letterSpacing: '0.04em',
      },
      outlined: {
        borderColor: brandTokens.borderStrong,
      },
    },
  },
  MuiLink: {
    defaultProps: {
      underline: 'hover',
    },
    styleOverrides: {
      root: {
        color: brandTokens.goldDark,
        transition: 'color 180ms ease',
        '&:hover': {
          color: brandTokens.gold,
        },
      },
    },
  },
};
