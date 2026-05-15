import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#503945" },    // Dark Plum
    secondary: { main: "#F25BA3" },  // Bright Pink
    background: {
      default: "#FBE4C8", // Light Cream
      paper: "#F598B4",   // Soft Pink
    },
    text: {
      primary: "#503945",
      secondary: "#F25BA3",
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
  },
});

export default theme;
