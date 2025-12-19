// Cloud 9 Design System
// Monochromatic softness: shades and tints of blue-grey / navy

export const Cloud9Theme = {
  colors: {
    // Primary blue-grey palette
    primary: {
      50: '#CED6DB', // Very light grey-blue
      100: '#CED6DB',
      200: '#91A3B6', // Light blue-grey
      300: '#91A3B6',
      400: '#5F6F92', // Medium blue-grey
      500: '#5F6F92', // Main primary
      600: '#37406E', // Dark navy blue
      700: '#37406E',
      800: '#1A1A4A', // Very dark navy blue
      900: '#0C0726', // Extremely dark blue
    },
    // Secondary navy palette
    navy: {
      50: '#CED6DB',
      100: '#91A3B6',
      200: '#5F6F92',
      300: '#37406E',
      400: '#1A1A4A',
      500: '#1A1A4A', // Main navy
      600: '#0C0726',
      700: '#0C0726',
      800: '#000001', // Pure black
      900: '#000001',
    },
    // Text colors (using the palette) - darker for better visibility
    charcoal: {
      50: '#CED6DB',
      100: '#CED6DB',
      200: '#91A3B6',
      300: '#5F6F92',
      400: '#37406E',
      500: '#1A1A4A',
      600: '#1A1A4A',
      700: '#0C0726', // Main text - darker for visibility
      800: '#0C0726',
      900: '#000001', // Darkest text
    },
    // Glassmorphism backgrounds (adjusted for blue theme)
    glass: {
      light: 'rgba(206, 214, 219, 0.2)',
      medium: 'rgba(206, 214, 219, 0.3)',
      dark: 'rgba(206, 214, 219, 0.15)',
      border: 'rgba(206, 214, 219, 0.4)',
    },
    // Background gradients
    background: {
      primary: 'linear-gradient(135deg, #CED6DB 0%, #91A3B6 50%, #5F6F92 100%)',
      secondary: 'linear-gradient(135deg, #CED6DB 0%, #91A3B6 50%, #5F6F92 100%)',
      accent: 'linear-gradient(135deg, #5F6F92 0%, #37406E 50%, #1A1A4A 100%)',
    },
  },
  shadows: {
    soft: '0 4px 20px rgba(95, 111, 146, 0.15)',
    medium: '0 8px 30px rgba(95, 111, 146, 0.2)',
    large: '0 12px 40px rgba(55, 64, 110, 0.25)',
    glass: '0 8px 32px rgba(95, 111, 146, 0.1)',
  },
  borderRadius: {
    small: 8,
    medium: 16,
    large: 24,
    xlarge: 32,
    round: 9999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    fontFamily: {
      primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    fontSize: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 20,
      xl: 24,
      xxl: 32,
      xxxl: 48,
    },
    fontWeight: {
      light: '300',
      regular: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
  },
  blur: {
    light: 10,
    medium: 20,
    heavy: 40,
  },
};

