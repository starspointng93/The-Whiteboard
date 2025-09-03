// ============================================================================
// THEME CONFIGURATION
// ============================================================================

import { createTheme, responsiveFontSizes } from "@mui/material/styles";
import type { Theme } from "@mui/material/styles";

// Breakpoints for responsive design
const breakpoints = {
  values: {
    xs: 0, // Mobile
    sm: 600, // Tablet
    md: 900, // Small desktop
    lg: 1200, // Desktop (primary target)
    xl: 1536, // Large desktop
  },
};

// Base theme configuration
const baseTheme = createTheme({
  breakpoints,

  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
    },
    secondary: {
      main: "#dc004e",
      light: "#ff5983",
      dark: "#9a0036",
    },
    background: {
      default: "#fafafa",
      paper: "#ffffff",
    },
    grey: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#eeeeee",
      300: "#e0e0e0",
      400: "#bdbdbd",
      500: "#9e9e9e",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#212121",
    },
  },

  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h1: {
      fontSize: "2.5rem",
      fontWeight: 500,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "2rem",
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.75rem",
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h4: {
      fontSize: "1.5rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: "1.25rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "1.125rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.5,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
  },

  spacing: 8, // Base spacing unit (8px)

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          height: "100%",
        },
        body: {
          margin: 0,
          padding: 0,
        },
        "#root": {
          height: "100%",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          borderRadius: 12,
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 500,
          padding: "10px 24px",
        },
        contained: {
          boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          "&:hover": {
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.15)",
          },
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
          },
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: "#1976d2",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        },
      },
    },

    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: "64px !important",
          padding: "0 24px",
        },
      },
    },
  },
});

// Apply responsive font sizes
const theme: Theme = responsiveFontSizes(baseTheme);

// Custom responsive utilities
export const responsive = {
  // Container widths for different screen sizes
  container: {
    xs: "100%",
    sm: "600px",
    md: "900px",
    lg: "1200px", // Primary desktop target
    xl: "1400px",
  },

  // Common responsive spacing
  spacing: {
    xs: 1, // 8px
    sm: 2, // 16px
    md: 3, // 24px
    lg: 4, // 32px
    xl: 6, // 48px
  },

  // Auth form responsive settings
  authForm: {
    maxWidth: {
      xs: "100%",
      sm: "400px",
      md: "450px",
      lg: "500px",
    },
    padding: {
      xs: 2, // 16px
      sm: 3, // 24px
      md: 4, // 32px
      lg: 5, // 40px
    },
  },

  // Workspace responsive settings
  workspace: {
    padding: {
      xs: 1, // 8px
      sm: 2, // 16px
      md: 3, // 24px
      lg: 4, // 32px
    },
    // Full width usage for canvas and drawing area
    fullWidth: true,
  },

  // Grid responsive settings
  grid: {
    // Project cards grid breakpoints
    projectCard: {
      xs: 12, // 1 column on mobile
      sm: 6, // 2 columns on tablet
      md: 4, // 3 columns on small desktop
      lg: 3, // 4 columns on desktop
      xl: 2, // 6 columns on large desktop
    },
    // General content grid
    content: {
      xs: 12, // Full width on mobile
      sm: 6, // Half width on tablet
      md: 4, // Third width on desktop
      lg: 3, // Quarter width on large desktop
    },
  },
};

export default theme;
