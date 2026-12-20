import type { CSSProperties } from 'react';
import type { TypographyVariantsOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    decorative: CSSProperties;
  }

  interface TypographyVariantsOptions {
    decorative?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    decorative: true;
  }
}

export const fontFamilies = {
  heading: '"Cormorant Garamond", Georgia, "Times New Roman", serif',
  body: '"Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  decorative: '"Great Vibes", "Cormorant Garamond", cursive',
} as const;

export const typography: TypographyVariantsOptions = {
  fontFamily: fontFamilies.body,
  htmlFontSize: 16,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 600,
  h1: {
    fontFamily: fontFamilies.heading,
    fontWeight: 500,
    fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
    lineHeight: 1.08,
    letterSpacing: '0.02em',
  },
  h2: {
    fontFamily: fontFamilies.heading,
    fontWeight: 500,
    fontSize: 'clamp(2rem, 4vw, 3.25rem)',
    lineHeight: 1.14,
    letterSpacing: '0.015em',
  },
  h3: {
    fontFamily: fontFamilies.heading,
    fontWeight: 500,
    fontSize: 'clamp(1.625rem, 3vw, 2.375rem)',
    lineHeight: 1.2,
    letterSpacing: '0.01em',
  },
  h4: {
    fontFamily: fontFamilies.heading,
    fontWeight: 600,
    fontSize: 'clamp(1.375rem, 2.2vw, 1.875rem)',
    lineHeight: 1.25,
    letterSpacing: '0.01em',
  },
  h5: {
    fontFamily: fontFamilies.heading,
    fontWeight: 600,
    fontSize: '1.375rem',
    lineHeight: 1.3,
    letterSpacing: '0.01em',
  },
  h6: {
    fontFamily: fontFamilies.heading,
    fontWeight: 600,
    fontSize: '1.15rem',
    lineHeight: 1.35,
    letterSpacing: '0.015em',
  },
  subtitle1: {
    fontFamily: fontFamilies.heading,
    fontStyle: 'italic',
    fontWeight: 500,
    fontSize: '1.25rem',
    lineHeight: 1.45,
    letterSpacing: '0.02em',
  },
  subtitle2: {
    fontFamily: fontFamilies.body,
    fontWeight: 500,
    fontSize: '0.9375rem',
    lineHeight: 1.5,
    letterSpacing: '0.04em',
  },
  body1: {
    fontFamily: fontFamilies.body,
    fontWeight: 400,
    fontSize: '1rem',
    lineHeight: 1.7,
    letterSpacing: '0.01em',
  },
  body2: {
    fontFamily: fontFamilies.body,
    fontWeight: 400,
    fontSize: '0.875rem',
    lineHeight: 1.65,
    letterSpacing: '0.01em',
  },
  button: {
    fontFamily: fontFamilies.body,
    fontWeight: 600,
    fontSize: '0.8125rem',
    lineHeight: 1.4,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  },
  caption: {
    fontFamily: fontFamilies.body,
    fontWeight: 400,
    fontSize: '0.75rem',
    lineHeight: 1.5,
    letterSpacing: '0.03em',
  },
  overline: {
    fontFamily: fontFamilies.body,
    fontWeight: 600,
    fontSize: '0.72rem',
    lineHeight: 1.5,
    letterSpacing: '0.18em',
    textTransform: 'uppercase',
  },
  decorative: {
    fontFamily: fontFamilies.decorative,
    fontWeight: 400,
    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
    lineHeight: 1.3,
    letterSpacing: '0.01em',
  },
};
