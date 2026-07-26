import {TextStyle} from 'react-native';

export const fontWeights = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
};

export const fontSizes = {
  xs: 12, sm: 14, md: 16, lg: 18, xl: 20, '2xl': 24, '3xl': 30, '4xl': 36, '5xl': 48,
};

export const lineHeights = { tight: 1.25, normal: 1.5, relaxed: 1.75 };

export const typography = {
  h1: {fontSize: fontSizes['4xl'], fontWeight: fontWeights.bold, lineHeight: fontSizes['4xl'] * lineHeights.tight} as TextStyle,
  h2: {fontSize: fontSizes['3xl'], fontWeight: fontWeights.bold, lineHeight: fontSizes['3xl'] * lineHeights.tight} as TextStyle,
  h3: {fontSize: fontSizes['2xl'], fontWeight: fontWeights.semibold, lineHeight: fontSizes['2xl'] * lineHeights.normal} as TextStyle,
  h4: {fontSize: fontSizes.xl, fontWeight: fontWeights.semibold, lineHeight: fontSizes.xl * lineHeights.normal} as TextStyle,
  body: {fontSize: fontSizes.md, fontWeight: fontWeights.regular, lineHeight: fontSizes.md * lineHeights.normal} as TextStyle,
  bodySmall: {fontSize: fontSizes.sm, fontWeight: fontWeights.regular, lineHeight: fontSizes.sm * lineHeights.normal} as TextStyle,
  caption: {fontSize: fontSizes.xs, fontWeight: fontWeights.regular, lineHeight: fontSizes.xs * lineHeights.normal} as TextStyle,
  button: {fontSize: fontSizes.md, fontWeight: fontWeights.semibold, lineHeight: fontSizes.md * lineHeights.normal} as TextStyle,
};