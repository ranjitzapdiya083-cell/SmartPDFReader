import React from 'react';
import {StatusBar, LogBox} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {ThemeProvider, useTheme} from '../theme/ThemeContext';
import {RootNavigator} from '../navigation/RootNavigator';

LogBox.ignoreLogs(['Non-serializable values', 'ViewPropTypes', 'ColorPropType']);

const queryClient = new QueryClient();

const AppContent: React.FC = () => {
  const {colors, isDark} = useTheme();
  return (
    <>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={colors.background} />
      <RootNavigator />
    </>
  );
};

const App: React.FC = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;