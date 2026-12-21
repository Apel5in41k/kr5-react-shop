import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: { primary: { main: "#2947a9" }, background: { default: "#f5f7fb" } },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    h1: { fontWeight: 800 },
    h2: { fontWeight: 750 },
  },
});

export default theme;
