// Design tokens matching the Scoop & Go website (D:\Websites\Scoop & Go\src\index.css)

export const colors = {
  cream: '#faf7f2',
  creamDark: '#f0ebe3',
  sage: '#7a9e7e',
  sageLight: '#a8c5ab',
  sageDark: '#5a7e5e',
  forest: '#3d5e40',
  bark: '#6b5344',
  barkLight: '#8b7364',
  earth: '#c9a96e',
  earthLight: '#dfc794',
  sky: '#87b7c7',
  skyLight: '#b5d5e0',
  warmWhite: '#fffcf7',
  charcoal: '#2d2d2d',
  charcoalLight: '#4a4a4a',
  white: '#ffffff',
  error: '#dc3545',
  success: '#28a745',
  warning: '#ffc107',
  transparent: 'transparent',
} as const;

export const fonts = {
  heading: {
    regular: 'Quicksand_400Regular',
    medium: 'Quicksand_500Medium',
    semiBold: 'Quicksand_600SemiBold',
    bold: 'Quicksand_700Bold',
  },
  body: {
    regular: 'Nunito_400Regular',
    medium: 'Nunito_500Medium',
    semiBold: 'Nunito_600SemiBold',
    bold: 'Nunito_700Bold',
  },
} as const;

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  full: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: colors.sage,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: colors.sage,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: colors.forest,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;
