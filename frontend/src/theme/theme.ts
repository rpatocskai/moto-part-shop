// src/theme/theme.ts
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Motoralkatrész webshophoz pl. mélykék vagy narancs/piros
    },
    secondary: {
      main: "#ed6c02",
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: "none", // Ne legyen minden gomb csupa nagybetű
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8, // Egységes lekerekítés minden kártyán és gombon
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true, // Modernebb, lapos gombok
      },
    },
  },
});
