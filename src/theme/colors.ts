export const lightColors = {
  primary: '#6366F1', primaryLight: '#818CF8', primaryDark: '#4F46E5',
  secondary: '#10B981', accent: '#F59E0B', background: '#FFFFFF',
  surface: '#F9FAFB', surfaceVariant: '#F3F4F6', text: '#111827',
  textSecondary: '#6B7280', textTertiary: '#9CA3AF', border: '#E5E7EB',
  error: '#EF4444', success: '#10B981', warning: '#F59E0B',
  info: '#3B82F6', overlay: 'rgba(0,0,0,0.5)', card: '#FFFFFF',
  notification: '#EF4444', statusBar: 'dark-content',
};

export const darkColors = {
  primary: '#818CF8', primaryLight: '#A5B4FC', primaryDark: '#6366F1',
  secondary: '#34D399', accent: '#FBBF24', background: '#111827',
  surface: '#1F2937', surfaceVariant: '#374151', text: '#F9FAFB',
  textSecondary: '#D1D5DB', textTertiary: '#9CA3AF', border: '#374151',
  error: '#F87171', success: '#34D399', warning: '#FBBF24',
  info: '#60A5FA', overlay: 'rgba(0,0,0,0.7)', card: '#1F2937',
  notification: '#F87171', statusBar: 'light-content',
};

export type Colors = typeof lightColors;