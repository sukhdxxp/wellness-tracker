export const colors = {
  // Primary -- deeper, richer teal with more personality
  teal: '#0d6b5e',
  tealMid: '#3d9e8f',
  tealDark: '#0a4f44',
  tealLight: '#e2f0ed',
  // Warm accent -- earthier, less generic
  orange: '#b5542d',
  orangeLight: '#faf0ea',
  orangeWarm: '#e8a87c',
  // AuDHD -- deeper, more grounded purple
  purple: '#5c3d8f',
  purpleMid: '#8b6bbf',
  purpleLight: '#ede7f6',
  // Backgrounds -- warmer, more golden
  cream: '#f5f2eb',
  white: '#fdfcfa',
  // Text -- softer than pure black, warm-tinted
  text: '#2a2521',
  textMid: '#5c534a',
  textLight: '#7a7068',
  // Structure
  border: '#e0dbd2',
  // Accents
  yellow: '#c99a2e',
  gold: '#a67c2e',
  red: '#b83232',
  green: '#2a7048',
  greenLight: '#e8f4ee',
  blue: '#3d6e99',
  warmGray: '#edeae3',
  // Celebration / delight
  amber: '#a06808',
  amberLight: '#fdf5e6',
} as const;

export const fonts = {
  heading: 'SpaceGrotesk_700Bold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_700Bold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
} as const;

// Semantic spacing for vertical rhythm -- breaks the metronomic marginTop: 10 pattern
export const sectionSpacing = {
  tight: 8,    // between closely related elements (stat boxes, sub-sections)
  normal: 12,  // default card-to-card within a section
  loose: 24,   // between distinct section groups on a screen
} as const;

// Tab bar height -- single source of truth for toast/scroll offsets
export const TAB_BAR_HEIGHT = 72;

export const cardStyle = {
  backgroundColor: colors.white,
  borderRadius: 16,
  marginHorizontal: 16,
  marginTop: 12,
  padding: 18,
  shadowColor: colors.text,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 2,
} as const;

// Lightweight container for secondary sections -- no shadow, subtle border
export const cardStyleLight = {
  marginHorizontal: 16,
  marginTop: 8,
  padding: 16,
  borderRadius: 14,
  backgroundColor: colors.white,
  borderWidth: 1,
  borderColor: colors.border,
} as const;

// Tinted card -- warm background, no shadow, used for featured/highlighted sections
export const cardStyleTinted = {
  marginHorizontal: 16,
  marginTop: 12,
  padding: 18,
  borderRadius: 16,
  backgroundColor: colors.warmGray,
} as const;

// Flush/borderless -- content sits directly on background, no container
export const cardStyleFlush = {
  marginHorizontal: 16,
  marginTop: 12,
  padding: 0,
} as const;
