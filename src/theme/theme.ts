import { createTheme, THEME_ID } from "@mui/material/styles";
import { uiColors } from './colors';

export const theme = {
  [THEME_ID]: createTheme({
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: uiColors.backgroundColor,
          },
        },
      },
    },
  }),
};