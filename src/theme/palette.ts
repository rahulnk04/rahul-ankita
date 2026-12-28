import type {
  PaletteOptions,
  SimplePaletteColorOptions,
} from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    champagne: {
      main: string;
      light: string;
      dark: string;
      contrastText: string;
    };
  }

  interface PaletteOptions {
    champagne?: SimplePaletteColorOptions;
  }
}

/**
 * Canonical wedding brand color tokens.
 * Gold is used as a refined accent; warm ivory and white anchor surfaces.
 */
export const brandTokens = {
  gold: "#AA7A32",
  goldLight: "#C59A55",
  goldDark: "#875E22",
  warmIvory: "#F8F5EF",
  white: "#FFFFFF",
  champagne: "#E8D9BC",
  champagneLight: "#F3EBD9",
  champagneDark: "#D2BC95",
  darkWarm: "#29251F",
  mutedWarm: "#81796E",
  borderSubtle: "rgba(170, 122, 50, 0.20)",
  borderStrong: "rgba(170, 122, 50, 0.42)",
} as const;

export const palette: PaletteOptions = {
  mode: "light",
  primary: {
    main: brandTokens.gold,
    light: brandTokens.goldLight,
    dark: brandTokens.goldDark,
    contrastText: brandTokens.white,
  },
  secondary: {
    main: brandTokens.darkWarm,
    light: "#453F36",
    dark: "#191612",
    contrastText: brandTokens.warmIvory,
  },
  champagne: {
    main: brandTokens.champagne,
    light: brandTokens.champagneLight,
    dark: brandTokens.champagneDark,
    contrastText: brandTokens.darkWarm,
  },
  background: {
    default: brandTokens.warmIvory,
    paper: brandTokens.white,
  },
  text: {
    primary: brandTokens.darkWarm,
    secondary: brandTokens.mutedWarm,
    disabled: "rgba(129, 121, 110, 0.55)",
  },
  divider: brandTokens.borderSubtle,
  success: {
    main: "#4F6F52",
    light: "#739072",
    dark: "#3A533D",
    contrastText: brandTokens.white,
  },
  warning: {
    main: "#B87D32",
    light: "#D19D56",
    dark: "#8C5C1E",
    contrastText: brandTokens.white,
  },
  error: {
    main: "#9E3E3B",
    light: "#BC5F5C",
    dark: "#782B29",
    contrastText: brandTokens.white,
  },
  action: {
    hover: "rgba(170, 122, 50, 0.06)",
    selected: "rgba(170, 122, 50, 0.12)",
    focus: "rgba(170, 122, 50, 0.16)",
  },
};
