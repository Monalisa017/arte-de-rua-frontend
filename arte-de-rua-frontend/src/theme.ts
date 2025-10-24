import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6A1B9A", // roxo predominante
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#FDD835", // amarelo vibrante
      contrastText: "#000000",
    },
    background: {
      default: "#F8F8F8",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#212121",
      secondary: "#616161",
    },
  },
  typography: {
    fontFamily: ["Roboto", "Bebas Neue", "sans-serif"].join(","),
    h1: {
      fontFamily: "Bebas Neue",
      fontWeight: 700,
      letterSpacing: 1,
      color: "#4A148C",
    },
    h2: {
      fontFamily: "Bebas Neue",
      fontWeight: 600,
      color: "#4A148C",
    },
    body1: {
      fontFamily: "Roboto",
      fontSize: "1rem",
      lineHeight: 1.6,
    },
  },
});

export default theme;
