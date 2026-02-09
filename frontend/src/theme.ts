import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2"
    },
    background: {
      default: "#f5f7fb"
    }
  },
  typography: {
    h5: {
      fontWeight: 600
    }
  }
});

export default theme;
