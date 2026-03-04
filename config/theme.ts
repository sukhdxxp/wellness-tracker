export const colors = {
  teal: '#1a7a7a',
  tealMid: '#4a9e9e',
  tealDark: '#0f5555',
  tealLight: '#e8f4f4',
  orange: '#c0622a',
  orangeLight: '#fdf0e8',
  purple: '#6b4fa0',
  purpleMid: '#9b7ec8',
  purpleLight: '#f0ebf8',
  cream: '#faf9f7',
  white: '#ffffff',
  text: '#1a1a1a',
  textMid: '#555555',
  textLight: '#999999',
  border: '#e8e8e8',
  yellow: '#e6b800',
  red: '#cc3333',
  green: '#2d7a4f',
  blue: '#4a7eb5',
} as const;

export const fonts = {
  heading: 'DMSerifDisplay_400Regular',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodyBold: 'DMSans_700Bold',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
} as const;

export const cardStyle = {
  backgroundColor: '#ffffff',
  borderRadius: 12,
  marginHorizontal: 14,
  marginTop: 10,
  padding: 14,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.07,
  shadowRadius: 8,
  elevation: 3,
} as const;
