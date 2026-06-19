import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: "#008236", contrastText: "#f0fdf4" },
        secondary: { main: "#f4f4f5", contrastText: "#18181b" },
        error: { main: "#e7000b" },
        background: { default: "#ffffff", paper: "#ffffff" },
        text: { primary: "#0a0a0a", secondary: "#737373" },
        divider: "#e5e5e5",
      },
    },
    dark: {
      palette: {
        primary: { main: "#016630", contrastText: "#f0fdf4" },
        secondary: { main: "#27272a", contrastText: "#fafafa" },
        error: { main: "#ff6467" },
        background: { default: "#0a0a0a", paper: "#171717" },
        text: { primary: "#fafafa", secondary: "#a1a1a1" },
        divider: "rgba(255,255,255,0.1)",
      },
    },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
  },
});

export default theme;
