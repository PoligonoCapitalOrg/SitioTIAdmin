"useclient";

import { createTheme, responsiveFontSizes } from "@mui/material";
import { DM_Sans, DM_Mono } from "next/font/google";
import { Montserrat } from 'next/font/google';

// Configure DM Sans as the main UI font
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Configure DM Mono for code, data elements, and badges
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700'], // Solo el peso Bold para el logo
  display: 'swap',
});

let MainTheme = createTheme({
  palette: {
    mode: "dark", // Enforce native MUI dark mode behaviors
    primary: {
      main: "#3b82f6", // --accent
      light: "#60a5fa", // --accent-light
    },
    secondary: {
      main: "#0d9488", // --teal
      light: "#14b8a6", // --teal-light
    },
    background: {
      default: "#0f1b2d", // --navy (Main body background)
      paper: "#162236", // --navy-mid (Cards, navigation, modals)
    },
    text: {
      primary: "#f0f4ff", // --text-primary
      secondary: "#94a3b8", // --text-secondary
      disabled: "#64748b", // --text-muted
    },
    divider: "rgba(255, 255, 255, 0.07)", // --border
  },
  typography: {
    fontFamily: dmSans.style.fontFamily,
    h1: {
      fontWeight: 600,
      fontSize: "1.5rem", // 24px matching your .page-title
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.06rem", // ~17px matching your .modal-title
    },
    body1: {
      fontSize: "0.8125rem", // 13px matching your main HTML font-size
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none", // Removes automatic uppercase strings
      fontWeight: 600,
      fontSize: "0.8125rem", // 13px
    },
  },
  components: {
    // Buttons styling matching your .btn rule definitions
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px", // --radius
          padding: "9px 20px",
          fontWeight: 600,
        },
      },
    },
    // Cards styling matching your semi-transparent glassmorphism look
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255, 255, 255, 0.04)", // --card-bg
          backgroundImage: "none", // Removes standard MUI dark mode overlay gradient
          border: "1px solid rgba(255, 255, 255, 0.07)", // --border
          borderRadius: "16px", // --radius-lg
        },
      },
    },
    // Input Fields styling matching your native form rules
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "10px", // --radius
          backgroundColor: "rgba(255, 255, 255, 0.06)", // --input-bg
          fontSize: "0.8125rem", // 13px
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255, 255, 255, 0.12)", // --border-light
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255, 255, 255, 0.25)",
          },
        },
      },
    },
  },
});

MainTheme = responsiveFontSizes(MainTheme);

// Helper reference if you need to use the monospace font directly inside sx props
export { dmMono };
export default MainTheme;