import { createTheme, THEME_ID } from "@mui/material/styles";

export const theme = {
  [THEME_ID]: createTheme({
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: '#121212',
          },
        },
      },
    },
  }),
};