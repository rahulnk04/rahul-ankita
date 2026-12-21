import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import { components } from "./components";
import { brandTokens, palette } from "./palette";
import { fontFamilies, typography } from "./typography";

const baseTheme = createTheme({
  palette,
  typography,
  shape: {
    borderRadius: 4,
  },
  components,
});

export const weddingTheme = responsiveFontSizes(baseTheme);

export { brandTokens, fontFamilies };
export default weddingTheme;
