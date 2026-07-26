import React, {createContext, useContext, useState, ReactNode} from 'react';
import {useColorScheme} from 'react-native';
import {lightColors, darkColors, Colors} from './colors';
import {storage} from '../services/storage/MMKVService';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  colors: Colors;
  isDark: boolean;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{children: ReactNode}> = ({children}) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => {
    const saved = storage.getString('themeMode');
    return (saved as ThemeMode) || 'system';
  });

  const isDark = themeMode === 'system' ? systemColorScheme === 'dark' : themeMode === 'dark';
  const colors = isDark ? darkColors : lightColors;

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    storage.set('themeMode', mode);
  };

  return <ThemeContext.Provider value={{colors, isDark, themeMode, setThemeMode}}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};