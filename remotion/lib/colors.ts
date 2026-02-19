/**
 * Volterra Brand Colors
 * Design system color tokens
 */
export const colors = {
  // Primary colors
  primary: "#1a5276", // Primary blue
  accent: "#C8CD55", // Accent lime green
  highlight: "#ED5A6C", // Coral/pink accent
  dark: "#1a1a2e", // Dark navy
  light: "#fafafa", // Off-white
  body: "#4a5568", // Body text

  // Extended palette
  background: "#1a1a2e", // Dark background
  white: "#ffffff",
  black: "#000000",

  // Gradients for backgrounds
  gradientStart: "#1a1a2e",
  gradientEnd: "#2d2d4a",
} as const;

/**
 * Typography settings
 */
export const typography = {
  fontFamily: {
    display: "system-ui, sans-serif",
    body: "system-ui, sans-serif",
  },
  fontSize: {
    hero: 120,
    h1: 80,
    h2: 56,
    h3: 40,
    body: 24,
    small: 18,
  },
} as const;

/**
 * Common gradients
 */
export const gradients = {
  darkBackground: `linear-gradient(180deg, ${colors.dark} 0%, ${colors.gradientEnd} 100%)`,
  accentGlow: `linear-gradient(135deg, ${colors.accent} 0%, #a8ad3a 100%)`,
  highlightGlow: `linear-gradient(135deg, ${colors.highlight} 0%, #d44857 100%)`,
} as const;
