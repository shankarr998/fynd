'use client';
import { createTheme, alpha, Theme } from '@mui/material/styles';

// iOS-inspired color palettes
const lightPalette = {
  primary: '#007AFF',
  secondary: '#5856D6',
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  background: {
    default: '#F2F2F7',
    paper: 'rgba(255, 255, 255, 0.72)',
    glass: 'rgba(255, 255, 255, 0.65)',
    glassHover: 'rgba(255, 255, 255, 0.85)',
  },
  text: {
    primary: '#1C1C1E',
    secondary: '#3C3C43',
    tertiary: '#8E8E93',
  },
  divider: 'rgba(60, 60, 67, 0.12)',
  glassStroke: 'rgba(255, 255, 255, 0.5)',
};

const darkPalette = {
  primary: '#0A84FF',
  secondary: '#5E5CE6',
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  background: {
    default: '#000000',
    paper: 'rgba(28, 28, 30, 0.72)',
    glass: 'rgba(44, 44, 46, 0.65)',
    glassHover: 'rgba(58, 58, 60, 0.85)',
  },
  text: {
    primary: '#FFFFFF',
    secondary: 'rgba(235, 235, 245, 0.6)',
    tertiary: 'rgba(235, 235, 245, 0.3)',
  },
  divider: 'rgba(84, 84, 88, 0.65)',
  glassStroke: 'rgba(255, 255, 255, 0.1)',
};

// Common glass effects
const glassEffects = {
  blur: 'blur(40px) saturate(180%)',
  borderRadius: 20,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
};

export const createAppTheme = (mode: 'light' | 'dark'): Theme => {
  const colors = mode === 'light' ? lightPalette : darkPalette;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: colors.primary,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: colors.secondary,
        contrastText: '#FFFFFF',
      },
      success: {
        main: colors.success,
      },
      warning: {
        main: colors.warning,
      },
      error: {
        main: colors.error,
      },
      background: {
        default: colors.background.default,
        paper: colors.background.paper,
      },
      text: {
        primary: colors.text.primary,
        secondary: colors.text.secondary,
      },
      divider: colors.divider,
    },
    typography: {
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 700,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 700,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h4: {
        fontSize: '1.25rem',
        fontWeight: 600,
      },
      h5: {
        fontSize: '1.125rem',
        fontWeight: 600,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
      },
      body1: {
        fontSize: '0.938rem',
        lineHeight: 1.5,
        letterSpacing: '-0.01em',
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.45,
        letterSpacing: '-0.01em',
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
    },
    shape: {
      borderRadius: glassEffects.borderRadius,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundImage: mode === 'dark'
              ? 'radial-gradient(ellipse at top, #1a1a2e 0%, #000000 50%), radial-gradient(ellipse at bottom right, #16213e 0%, transparent 50%)'
              : 'radial-gradient(ellipse at top, #E8F4FD 0%, #F2F2F7 50%), radial-gradient(ellipse at bottom right, #E5E5FF 0%, transparent 50%)',
            backgroundAttachment: 'fixed',
            minHeight: '100vh',
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '&::-webkit-scrollbar-thumb': {
              background: colors.text.tertiary,
              borderRadius: '4px',
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: '10px 20px',
            fontWeight: 600,
            backdropFilter: glassEffects.blur,
            transition: glassEffects.transition,
          },
          contained: {
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${alpha(colors.primary, 0.8)} 100%)`,
            boxShadow: `0 4px 20px ${alpha(colors.primary, 0.4)}`,
            border: `1px solid ${alpha('#fff', 0.2)}`,
            '&:hover': {
              background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primary} 100%)`,
              boxShadow: `0 6px 30px ${alpha(colors.primary, 0.5)}`,
              transform: 'translateY(-1px)',
            },
          },
          outlined: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            border: `1px solid ${colors.glassStroke}`,
            '&:hover': {
              background: colors.background.glassHover,
              borderColor: colors.primary,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            border: `1px solid ${colors.glassStroke}`,
            borderRadius: glassEffects.borderRadius,
            boxShadow: mode === 'dark'
              ? '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
              : '0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)',
            transition: glassEffects.transition,
            '&:hover': {
              background: colors.background.glassHover,
              boxShadow: mode === 'dark'
                ? '0 12px 48px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
                : '0 12px 48px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            border: `1px solid ${colors.glassStroke}`,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
              background: colors.background.glass,
              backdropFilter: glassEffects.blur,
              transition: glassEffects.transition,
              '& fieldset': {
                border: `1px solid ${colors.glassStroke}`,
              },
              '&:hover': {
                background: colors.background.glassHover,
                '& fieldset': {
                  borderColor: alpha(colors.primary, 0.5),
                },
              },
              '&.Mui-focused': {
                background: colors.background.glassHover,
                '& fieldset': {
                  borderColor: colors.primary,
                  borderWidth: 2,
                },
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            fontWeight: 500,
            background: colors.background.glass,
            backdropFilter: 'blur(10px)',
            border: `1px solid ${colors.glassStroke}`,
            transition: glassEffects.transition,
            '&:hover': {
              background: colors.background.glassHover,
            },
          },
          filled: {
            background: `linear-gradient(135deg, ${alpha(colors.primary, 0.2)} 0%, ${alpha(colors.primary, 0.1)} 100%)`,
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${colors.divider}`,
          },
          head: {
            fontWeight: 600,
            background: 'transparent',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            borderRight: `1px solid ${colors.glassStroke}`,
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            borderBottom: `1px solid ${colors.glassStroke}`,
            boxShadow: 'none',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            marginBottom: 4,
            transition: glassEffects.transition,
            '&.Mui-selected': {
              background: `linear-gradient(135deg, ${alpha(colors.primary, 0.2)} 0%, ${alpha(colors.primary, 0.1)} 100%)`,
              backdropFilter: 'blur(10px)',
              '&:hover': {
                background: `linear-gradient(135deg, ${alpha(colors.primary, 0.25)} 0%, ${alpha(colors.primary, 0.15)} 100%)`,
              },
            },
            '&:hover': {
              background: colors.background.glassHover,
            },
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          root: {
            '& .MuiTabs-indicator': {
              height: 3,
              borderRadius: 3,
              background: `linear-gradient(90deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
            },
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 500,
            transition: glassEffects.transition,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            height: 6,
            borderRadius: 3,
            background: alpha(colors.text.tertiary, 0.2),
          },
          bar: {
            borderRadius: 3,
            background: `linear-gradient(90deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
          },
        },
      },
      MuiAccordion: {
        styleOverrides: {
          root: {
            background: 'transparent',
            boxShadow: 'none',
            '&:before': { display: 'none' },
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            border: `1px solid ${colors.glassStroke}`,
            color: colors.text.primary,
            fontSize: '0.8rem',
            borderRadius: 8,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            background: colors.background.glass,
            backdropFilter: glassEffects.blur,
            border: `1px solid ${colors.glassStroke}`,
            borderRadius: 14,
            boxShadow: mode === 'dark'
              ? '0 8px 32px rgba(0, 0, 0, 0.5)'
              : '0 8px 32px rgba(0, 0, 0, 0.15)',
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            margin: '2px 6px',
            transition: glassEffects.transition,
            '&:hover': {
              background: colors.background.glassHover,
            },
          },
        },
      },
    },
  });
};

// Export color utilities for components
export const getGlassStyle = (mode: 'light' | 'dark') => {
  const colors = mode === 'light' ? lightPalette : darkPalette;
  return {
    background: colors.background.glass,
    backdropFilter: glassEffects.blur,
    border: `1px solid ${colors.glassStroke}`,
    borderRadius: glassEffects.borderRadius,
  };
};

export const lightPaletteColors = lightPalette;
export const darkPaletteColors = darkPalette;

export default createAppTheme;
